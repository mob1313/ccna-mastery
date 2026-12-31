import type { Lab, PacketTracerGuide } from '../types'
import { labs } from './labs'

function addressing(lab: Lab): PacketTracerGuide['addressing'] {
  const rows: PacketTracerGuide['addressing'] = []
  const seen = new Set<string>()
  for (const block of [...(lab.initial ?? []), ...lab.solution]) {
    let iface = ''
    for (const line of block.lines) {
      const ifaceMatch = line.match(/^interface\s+(\S+)/i)
      if (ifaceMatch) iface = ifaceMatch[1]
      const ip = line.match(/^ip address\s+(\S+)\s+(\S+)/i)
      if (ip && ip[1].toLowerCase() !== 'dhcp') {
        const key = `${block.device}-${iface}-${ip[1]}`
        if (!seen.has(key)) {
          seen.add(key)
          rows.push({ device: block.device, iface: iface || '—', address: `${ip[1]} ${ip[2]}` })
        }
      }
      const ipv6 = line.match(/^ipv6 address\s+(\S+)/i)
      if (ipv6) {
        const key = `${block.device}-${iface}-${ipv6[1]}`
        if (!seen.has(key)) {
          seen.add(key)
          rows.push({ device: block.device, iface: iface || '—', address: ipv6[1] })
        }
      }
    }
  }
  if (!rows.length) rows.push({ device: lab.devices[0]?.name ?? 'Device', iface: '—', address: 'No IP address is required for this lab', notes: lab.topologyNote })
  return rows
}

function verifyCommands(lab: Lab): string[] {
  const shows = lab.solution.flatMap((block) => block.lines.filter((line) => line.toLowerCase().startsWith('show ')).map((line) => `${block.device}# ${line}`))
  const defaults = [
    'show ip interface brief',
    'show running-config',
  ]
  if (lab.domain === 'access') defaults.push('show vlan brief', 'show interfaces trunk', 'show spanning-tree')
  if (lab.domain === 'connectivity') defaults.push('show ip route', 'show ip ospf neighbor', 'show ip ospf interface')
  if (lab.domain === 'services') defaults.push('show ip nat statistics', 'show ip dhcp binding')
  if (lab.domain === 'security') defaults.push('show access-lists', 'show port-security')
  const unique = [...shows]
  for (const command of defaults) {
    if (!unique.some((item) => item.endsWith(command))) unique.push(command)
  }
  return unique
}

function deviceHint(lab: Lab): string {
  const kinds = new Set(lab.devices.map((device) => device.kind))
  const parts = []
  if (kinds.has('router')) parts.push('a 2911 or 4331 router')
  if (kinds.has('switch') || kinds.has('l3switch')) parts.push(kinds.has('l3switch') ? 'a 3560 multilayer switch' : 'a 2960 switch')
  return parts.join(' and ') || 'the matching Packet Tracer device'
}

export function guideForLab(lab: Lab): PacketTracerGuide {
  const cables = lab.links.map((link) => `${link.a} ${link.aIf} to ${link.b} ${link.bIf}${link.label ? ` (${link.label})` : ''}`)
  const initial = (lab.initial ?? []).flatMap((block) => block.lines.filter((line) => !['enable', 'configure terminal', 'end'].includes(line)).map((line) => `${block.device}: ${line}`))
  const fixes = lab.solution.flatMap((block) => block.lines.filter((line) => !line.toLowerCase().startsWith('show ')).map((line) => `${block.device}: ${line}`))
  const packetTracer = [
    `Add ${deviceHint(lab)} for ${lab.devices.map((device) => device.name).join(', ')}.`,
    `Cable the topology: ${cables.join('; ') || lab.topologyNote}. Use copper straight-through for switch-to-router or switch-to-PC links, and a crossover or auto-MDIX link between like devices if the simulator requires it.`,
    'Open each device CLI. On PCs, set the address, mask, gateway, and DNS from the addressing table or from DHCP if the lab says so.',
    lab.kind === 'troubleshoot'
      ? `Recreate the fault before you fix it. Apply this starting configuration:\n${initial.join('\n') || 'Use the lab scenario.'}`
      : 'Start from a default configuration unless the lab scenario says a setting already exists.',
    `Work through the lab tasks:\n${lab.tasks.map((task, index) => `${index + 1}. ${task}`).join('\n')}`,
    `If you get stuck, these configuration lines are the verified solution:\n${fixes.join('\n')}`,
    'Save with copy running-config startup-config after the verification commands succeed.',
  ]
  const cml = [
    'In CML, add IOSv routers and IOSvL2 switches, then start the nodes and open the console. Packet Tracer uses a simplified IOS subset; CML runs a real image, so show output is longer and a few defaults differ.',
    'CML links come up when both nodes are started. Packet Tracer links come up when the cable is attached and the interfaces are enabled.',
    lab.mode === 'json'
      ? 'This lab is a JSON reading exercise. Packet Tracer and CML do not replace the payload; use the site lab, then compare the same keys on a real REST response if you have a controller.'
      : 'If a Packet Tracer command is rejected, check the CML console. Features such as DAI, some IPv6 details, and full OSPF debug output are more complete in CML.',
    'CML does not include the Packet Tracer PC desktop. Use a Linux node or an external connector when the lab needs a host.',
  ]
  return {
    id: `pt-${lab.id}`,
    labId: lab.id,
    title: lab.title,
    domain: lab.domain,
    topology: `${lab.topologyNote} Links: ${cables.join('; ')}.`,
    addressing: addressing(lab),
    packetTracer,
    verify: verifyCommands(lab),
    cml,
  }
}

export const guides: PacketTracerGuide[] = labs.map(guideForLab)
export const guideByLabId = Object.fromEntries(guides.map((guide) => [guide.labId, guide]))
