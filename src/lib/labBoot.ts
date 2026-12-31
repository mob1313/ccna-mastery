import type { Lab } from '../types'
import { areaForInterface, createDevice, createSession, executeLine, type Session } from './cli'
import { normalizeIface } from './ip'

export function bootLabSessions(lab: Lab): Record<string, Session> {
  const sessions = Object.fromEntries(
    lab.devices.map((device) => [device.name, createSession(createDevice(device.name, device.kind, device.hostname ?? device.name))]),
  )
  for (const block of lab.initial ?? []) {
    const session = sessions[block.device]
    if (!session) continue
    for (const line of block.lines) executeLine(session, line)
    session.mode = 'user'
  }
  for (const seed of lab.seed ?? []) {
    const session = sessions[seed.device]
    if (!session) continue
    for (const name of seed.errDisabled ?? []) {
      const iface = session.device.interfaces[normalizeIface(name)]
      if (iface) iface.errDisabled = true
    }
  }
  return syncLabNeighbors(lab, sessions)
}

export function syncLabNeighbors(lab: Lab | undefined, sessions: Record<string, Session>) {
  if (!lab) return sessions
  const next = Object.fromEntries(Object.entries(sessions).map(([name, session]) => [name, {
    ...session,
    device: {
      ...session.device,
      cdpNeighbors: [] as typeof session.device.cdpNeighbors,
      ospfNeighbors: [] as typeof session.device.ospfNeighbors,
      cdpWarnings: [] as string[],
      ospfAdjLog: [] as string[],
      channelNotes: [] as string[],
    },
  }]))
  for (const link of lab.links) {
    const a = next[link.a]
    const b = next[link.b]
    if (!a || !b) continue
    a.device.cdpNeighbors.push({ localIf: link.aIf, remoteId: b.device.hostname, remoteIf: link.bIf, platform: b.device.kind })
    b.device.cdpNeighbors.push({ localIf: link.bIf, remoteId: a.device.hostname, remoteIf: link.aIf, platform: a.device.kind })
    const aIf = a.device.interfaces[normalizeIface(link.aIf)]
    const bIf = b.device.interfaces[normalizeIface(link.bIf)]
    if (aIf?.switchportMode === 'trunk' && bIf?.switchportMode === 'trunk' && aIf.nativeVlan !== bIf.nativeVlan) {
      a.device.cdpWarnings.push(`%CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered on ${aIf.name} (${aIf.nativeVlan}), with ${b.device.hostname} ${bIf.name} (${bIf.nativeVlan}).`)
      b.device.cdpWarnings.push(`%CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered on ${bIf.name} (${bIf.nativeVlan}), with ${a.device.hostname} ${aIf.name} (${aIf.nativeVlan}).`)
    }
    if (aIf?.channelGroup && bIf?.channelGroup) {
      const modes = [aIf.channelMode ?? 'active', bIf.channelMode ?? 'active']
      const lacpOk = modes.includes('active') && modes.every((mode) => mode === 'active' || mode === 'passive')
      const staticOk = modes.every((mode) => mode === 'on')
      if (!lacpOk && !staticOk) {
        const note = `Channel-group ${aIf.channelGroup} is not bundled: local mode ${aIf.channelMode ?? 'active'}, neighbor mode ${bIf.channelMode ?? 'active'}.`
        a.device.channelNotes.push(note)
        b.device.channelNotes.push(note)
      }
    }
    if (!a.device.ospf || !b.device.ospf || !aIf?.ip || !bIf?.ip || aIf.shutdown || bIf.shutdown || aIf.errDisabled || bIf.errDisabled) continue
    const reasons: string[] = []
    if (a.device.ospf.passive.includes(aIf.name) || b.device.ospf.passive.includes(bIf.name)) reasons.push('a passive interface is blocking hellos')
    const areaA = areaForInterface(a.device, aIf)
    const areaB = areaForInterface(b.device, bIf)
    if (areaA === undefined || areaB === undefined) reasons.push('the interface is not covered by an OSPF network statement')
    else if (areaA !== areaB) reasons.push(`area mismatch (${areaA} vs ${areaB})`)
    if (aIf.ospfHello !== bIf.ospfHello || aIf.ospfDead !== bIf.ospfDead) {
      reasons.push(`timer mismatch (hello ${aIf.ospfHello}/${bIf.ospfHello}, dead ${aIf.ospfDead}/${bIf.ospfDead})`)
    }
    if (reasons.length) {
      const line = `OSPF: ${aIf.name} did not form a neighbor with ${b.device.hostname}: ${reasons.join('; ')}.`
      a.device.ospfAdjLog.push(line)
      b.device.ospfAdjLog.push(line)
      continue
    }
    a.device.ospfNeighbors.push({ rid: b.device.ospf.rid ?? bIf.ip, address: bIf.ip, iface: aIf.name, state: 'FULL/  -' })
    b.device.ospfNeighbors.push({ rid: a.device.ospf.rid ?? aIf.ip, address: aIf.ip, iface: bIf.name, state: 'FULL/  -' })
    a.device.ospfAdjLog.push(`OSPF: adjacency with ${b.device.ospf.rid ?? bIf.ip} on ${aIf.name} is FULL.`)
    b.device.ospfAdjLog.push(`OSPF: adjacency with ${a.device.ospf.rid ?? aIf.ip} on ${bIf.name} is FULL.`)
  }
  return next
}
