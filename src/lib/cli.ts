import type { DeviceKind } from '../types'
import { maskFromPrefix, networkAddress, normalizeIface, parseIpv4, prefixFromMask } from './ip'

export type CliMode =
  | 'user'
  | 'priv'
  | 'config'
  | 'config-if'
  | 'config-vlan'
  | 'config-router'
  | 'config-line'
  | 'config-acl'
  | 'config-dhcp'

export interface IfaceState {
  name: string
  description?: string
  shutdown: boolean
  ip?: string
  mask?: string
  ipv6: string[]
  dhcpClient: boolean
  switchportMode: 'access' | 'trunk' | 'dynamic' | 'routed'
  accessVlan: number
  voiceVlan?: number
  nativeVlan: number
  allowedVlans: string
  helper?: string
  nat?: 'inside' | 'outside'
  aclIn?: string
  aclOut?: string
  channelGroup?: number
  channelMode?: string
  portfast: boolean
  bpduguard: boolean
  portSecurity: boolean
  portSecurityMax: number
  portSecurityViolation: 'shutdown' | 'restrict' | 'protect'
  portSecurityMacs: string[]
  encapsulationDot1q?: number
  ospfHello: number
  ospfDead: number
  errDisabled: boolean
}

export interface DeviceState {
  name: string
  kind: DeviceKind
  hostname: string
  enableSecret: boolean
  banner: boolean
  domain?: string
  rsa: boolean
  sshVersion?: number
  ipRouting: boolean
  ipv6Routing: boolean
  interfaces: Record<string, IfaceState>
  vlans: Record<number, string>
  routes: { prefix: string; mask: string; nextHop: string; ad: number }[]
  ipv6Routes: { prefix: string; nextHop: string }[]
  ospf?: {
    process: number
    rid?: string
    networks: { network: string; wildcard: string; area: number }[]
    passive: string[]
  }
  acls: Record<string, string[]>
  natStatic: { inside: string; outside: string }[]
  natPools: { name: string; start: string; end: string; mask: string }[]
  natPat: { acl: string; iface: string; overload: boolean; pool?: string }[]
  hsrp: { iface: string; group: number; ip?: string; priority: number; preempt: boolean }[]
  stpRoots: Record<number, 'primary' | 'secondary'>
  dhcpPools: Record<string, { network?: string; mask?: string; gateway?: string; dns?: string; excluded: string[] }>
  dhcpExcluded: string[]
  users: { username: string; secret: boolean }[]
  vty: { loginLocal: boolean; transport: string; password: boolean }
  console: { password: boolean; login: boolean }
  ntpServers: string[]
  ntpMaster: boolean
  loggingHost?: string
  snmpCommunity?: string
  dhcpSnooping: boolean
  dhcpSnoopingVlans: number[]
  daiVlans: number[]
  cdp: boolean
  lldp: boolean
  stpMode: string
  saved: boolean
  history: string[]
  cdpNeighbors: { localIf: string; remoteId: string; remoteIf: string; platform: string }[]
  ospfNeighbors: { rid: string; address: string; iface: string; state: string }[]
  cdpWarnings: string[]
  ospfAdjLog: string[]
  channelNotes: string[]
}

export interface Session {
  device: DeviceState
  mode: CliMode
  currentIf?: string
  currentVlan?: number
  currentAcl?: string
  currentPool?: string
  currentLine?: string
}

const SWITCH_PORTS = ['Gi0/1', 'Gi0/2', 'Gi0/3', 'Gi0/4', 'Gi0/5', 'Gi0/6', 'Gi0/7', 'Gi0/8']
const ROUTER_PORTS = ['Gi0/0', 'Gi0/1', 'Gi0/2']

function makeIface(name: string, kind: DeviceKind): IfaceState {
  const isSwitchPort = kind !== 'router' && !name.startsWith('Vlan') && !name.startsWith('Lo')
  return {
    name,
    shutdown: name.startsWith('Vlan') ? true : kind === 'router',
    ipv6: [],
    dhcpClient: false,
    switchportMode: isSwitchPort ? 'dynamic' : 'routed',
    accessVlan: 1,
    nativeVlan: 1,
    allowedVlans: '1-4094',
    portfast: false,
    bpduguard: false,
    portSecurity: false,
    portSecurityMax: 1,
    portSecurityViolation: 'shutdown',
    portSecurityMacs: [],
    ospfHello: 10,
    ospfDead: 40,
    errDisabled: false,
  }
}

export function createDevice(name: string, kind: DeviceKind, hostname?: string): DeviceState {
  const ports = kind === 'router' ? ROUTER_PORTS : SWITCH_PORTS
  const interfaces: Record<string, IfaceState> = {}
  for (const p of ports) interfaces[p] = makeIface(p, kind)
  if (kind !== 'switch') {
    interfaces.Lo0 = makeIface('Lo0', 'router')
    interfaces.Lo0.shutdown = false
  }
  return {
    name,
    kind,
    hostname: hostname ?? name,
    enableSecret: false,
    banner: false,
    rsa: false,
    ipRouting: kind !== 'switch',
    ipv6Routing: false,
    interfaces,
    vlans: { 1: 'default' },
    routes: [],
    ipv6Routes: [],
    acls: {},
    natStatic: [],
    natPools: [],
    natPat: [],
    hsrp: [],
    stpRoots: {},
    dhcpPools: {},
    dhcpExcluded: [],
    users: [],
    vty: { loginLocal: false, transport: 'all', password: false },
    console: { password: false, login: false },
    ntpServers: [],
    ntpMaster: false,
    dhcpSnooping: false,
    dhcpSnoopingVlans: [],
    daiVlans: [],
    cdp: true,
    lldp: false,
    stpMode: kind === 'router' ? '' : 'pvst',
    saved: false,
    history: [],
    cdpNeighbors: [],
    ospfNeighbors: [],
    cdpWarnings: [],
    ospfAdjLog: [],
    channelNotes: [],
  }
}

export function createSession(device: DeviceState): Session {
  return { device, mode: 'user' }
}

function prompt(session: Session): string {
  const h = session.device.hostname
  switch (session.mode) {
    case 'user':
      return `${h}>`
    case 'priv':
      return `${h}#`
    case 'config':
      return `${h}(config)#`
    case 'config-if':
      return `${h}(config-if)#`
    case 'config-vlan':
      return `${h}(config-vlan)#`
    case 'config-router':
      return `${h}(config-router)#`
    case 'config-line':
      return `${h}(config-line)#`
    case 'config-acl':
      return `${h}(config-ext-nacl)#`
    case 'config-dhcp':
      return `${h}(dhcp-config)#`
  }
}

function ensureIface(device: DeviceState, raw: string): IfaceState {
  const name = normalizeIface(raw)
  if (!device.interfaces[name]) device.interfaces[name] = makeIface(name, device.kind)
  return device.interfaces[name]
}

function tokenize(line: string): string[] {
  return line.trim().split(/\s+/).filter(Boolean)
}

function starts(token: string, full: string): boolean {
  return full.startsWith(token.toLowerCase()) && token.length > 0
}

function invalid(session: Session, line: string): string {
  return `${prompt(session)}${line}\n% Invalid input detected at '^' marker.`
}

function incomplete(): string {
  return `% Incomplete command.`
}

function ambiguous(): string {
  return `% Ambiguous command`
}

const USER_CMDS = ['enable', 'exit', 'logout', 'ping', 'show', 'traceroute', 'disable', 'help']
const PRIV_CMDS = ['configure', 'disable', 'exit', 'ping', 'show', 'write', 'copy', 'traceroute', 'terminal', 'reload', 'clear']
const CONFIG_CMDS = [
  'hostname', 'enable', 'interface', 'vlan', 'ip', 'ipv6', 'router', 'access-list', 'no', 'banner',
  'username', 'line', 'crypto', 'ntp', 'logging', 'snmp-server', 'spanning-tree', 'lldp', 'cdp',
  'exit', 'end', 'do', 'service', 'boot',
]
const IF_CMDS = [
  'ip', 'ipv6', 'shutdown', 'no', 'description', 'switchport', 'channel-group', 'spanning-tree',
  'exit', 'end', 'negotiation', 'duplex', 'speed', 'encapsulation', 'cdp', 'lldp', 'standby',
]

function helpFor(session: Session, partial: string): string {
  const table =
    session.mode === 'user' ? USER_CMDS :
    session.mode === 'priv' ? PRIV_CMDS :
    session.mode === 'config' ? CONFIG_CMDS :
    session.mode === 'config-if' ? IF_CMDS :
    ['exit', 'end', 'no']
  const p = partial.toLowerCase()
  const hits = table.filter((c) => c.startsWith(p))
  if (!hits.length) return '% Unrecognized command'
  return hits.join('  ')
}

function complete(session: Session, line: string): string {
  const trimmed = line.replace(/\s+$/, '')
  const parts = tokenize(trimmed)
  if (!parts.length) return line
  const last = parts[parts.length - 1]
  const table =
    session.mode === 'user' ? USER_CMDS :
    session.mode === 'priv' ? PRIV_CMDS :
    session.mode === 'config' ? CONFIG_CMDS :
    session.mode === 'config-if' ? IF_CMDS :
    []
  if (parts.length === 1 || (parts.length === 2 && parts[0].toLowerCase().startsWith('sh'))) {
    const hits = table.filter((c) => c.startsWith(last.toLowerCase()))
    if (hits.length === 1) {
      parts[parts.length - 1] = hits[0]
      return parts.join(' ') + ' '
    }
  }
  if (session.mode === 'config-if' || session.mode === 'config') {
    const ifaces = Object.keys(session.device.interfaces)
    const hits = ifaces.filter((i) => i.toLowerCase().startsWith(last.toLowerCase()) || normalizeIface(last) === i)
    if (hits.length === 1 && /^(g|f|v|l|p|s)/i.test(last)) {
      parts[parts.length - 1] = hits[0]
      return parts.join(' ') + ' '
    }
  }
  return line
}

function wildcardToMask(wildcard: string): string {
  const parts = wildcard.split('.').map((part) => 255 - Number(part))
  return parts.length === 4 && parts.every((part) => part >= 0 && part <= 255) ? parts.join('.') : '255.255.255.0'
}

function showIpIntBrief(device: DeviceState): string {
  const rows = ['Interface              IP-Address      OK? Method Status                Protocol']
  for (const iface of Object.values(device.interfaces)) {
    const ip = iface.dhcpClient ? 'unassigned' : iface.ip ?? 'unassigned'
    const status = iface.errDisabled ? 'err-disabled' : iface.shutdown ? 'administratively down' : 'up'
    const proto = iface.shutdown || iface.errDisabled ? 'down' : 'up'
    const method = iface.dhcpClient ? 'DHCP' : iface.ip ? 'manual' : 'unset'
    rows.push(
      `${iface.name.padEnd(22)} ${ip.padEnd(15)} YES ${method.padEnd(6)} ${status.padEnd(21)} ${proto}`,
    )
  }
  return rows.join('\n')
}

function showVlanBrief(device: DeviceState): string {
  const lines = [
    'VLAN Name                             Status    Ports',
    '---- -------------------------------- --------- -------------------------------',
  ]
  const ids = Object.keys(device.vlans).map(Number).sort((a, b) => a - b)
  for (const id of ids) {
    const ports = Object.values(device.interfaces)
      .filter((i) => i.switchportMode !== 'trunk' && i.switchportMode !== 'routed' && i.accessVlan === id)
      .map((i) => i.name)
      .join(', ')
    lines.push(`${String(id).padEnd(4)} ${(device.vlans[id] || '').padEnd(32)} active    ${ports}`)
  }
  return lines.join('\n')
}

function showTrunk(device: DeviceState): string {
  const trunks = Object.values(device.interfaces).filter((i) => i.switchportMode === 'trunk')
  if (!trunks.length) return ''
  const lines = ['Port        Mode         Encapsulation  Status        Native vlan', '']
  for (const t of trunks) {
    lines.push(`${t.name.padEnd(11)} on           802.1q         trunking      ${t.nativeVlan}`)
  }
  lines.push('', 'Port        Vlans allowed on trunk', '')
  for (const t of trunks) lines.push(`${t.name.padEnd(11)} ${t.allowedVlans}`)
  return lines.join('\n')
}

function showRun(device: DeviceState): string {
  const lines = ['Building configuration...', '', 'Current configuration :', '!', `hostname ${device.hostname}`, '!']
  if (device.enableSecret) lines.push('enable secret 5 $1$mE$simulated', '!')
  if (device.domain) lines.push(`ip domain-name ${device.domain}`)
  if (device.sshVersion) lines.push(`ip ssh version ${device.sshVersion}`)
  if (device.ipRouting && device.kind !== 'router') lines.push('ip routing')
  if (device.ipv6Routing) lines.push('ipv6 unicast-routing')
  if (device.lldp) lines.push('lldp run')
  if (!device.cdp) lines.push('no cdp run')
  if (device.stpMode) lines.push(`spanning-tree mode ${device.stpMode}`)
  if (device.dhcpSnooping) {
    lines.push('ip dhcp snooping')
    if (device.dhcpSnoopingVlans.length) lines.push(`ip dhcp snooping vlan ${device.dhcpSnoopingVlans.join(',')}`)
  }
  for (const v of device.daiVlans) lines.push(`ip arp inspection vlan ${v}`)
  for (const [id, name] of Object.entries(device.vlans)) {
    if (Number(id) === 1) continue
    lines.push(`vlan ${id}`, ` name ${name}`, '!')
  }
  for (const iface of Object.values(device.interfaces)) {
    lines.push(`interface ${iface.name}`)
    if (iface.description) lines.push(` description ${iface.description}`)
    if (iface.encapsulationDot1q) lines.push(` encapsulation dot1Q ${iface.encapsulationDot1q}`)
    if (iface.switchportMode === 'access') lines.push(' switchport mode access', ` switchport access vlan ${iface.accessVlan}`)
    if (iface.voiceVlan) lines.push(` switchport voice vlan ${iface.voiceVlan}`)
    if (iface.switchportMode === 'trunk') {
      lines.push(' switchport mode trunk', ` switchport trunk native vlan ${iface.nativeVlan}`)
      if (iface.allowedVlans !== '1-4094') lines.push(` switchport trunk allowed vlan ${iface.allowedVlans}`)
    }
    if (iface.ospfHello !== 10) lines.push(` ip ospf hello-interval ${iface.ospfHello}`)
    if (iface.ospfDead !== 40) lines.push(` ip ospf dead-interval ${iface.ospfDead}`)
    if (iface.channelGroup) lines.push(` channel-group ${iface.channelGroup} mode ${iface.channelMode ?? 'active'}`)
    if (iface.portfast) lines.push(' spanning-tree portfast')
    if (iface.bpduguard) lines.push(' spanning-tree bpduguard enable')
    if (iface.portSecurity) {
      lines.push(' switchport port-security')
      if (iface.portSecurityMax !== 1) lines.push(` switchport port-security maximum ${iface.portSecurityMax}`)
      if (iface.portSecurityViolation !== 'shutdown') lines.push(` switchport port-security violation ${iface.portSecurityViolation}`)
    }
    if (iface.dhcpClient) lines.push(' ip address dhcp')
    else if (iface.ip && iface.mask) lines.push(` ip address ${iface.ip} ${iface.mask}`)
    for (const v6 of iface.ipv6) lines.push(` ipv6 address ${v6}`)
    if (iface.helper) lines.push(` ip helper-address ${iface.helper}`)
    if (iface.nat) lines.push(` ip nat ${iface.nat}`)
    if (iface.aclIn) lines.push(` ip access-group ${iface.aclIn} in`)
    if (iface.aclOut) lines.push(` ip access-group ${iface.aclOut} out`)
    if (iface.switchportMode === 'routed' && device.kind !== 'router' && !iface.name.startsWith('Vlan') && !iface.name.startsWith('Po')) lines.push(' no switchport')
    for (const group of device.hsrp.filter((item) => item.iface === iface.name)) {
      if (group.ip) lines.push(` standby ${group.group} ip ${group.ip}`)
      if (group.priority !== 100) lines.push(` standby ${group.group} priority ${group.priority}`)
      if (group.preempt) lines.push(` standby ${group.group} preempt`)
    }
    if (!iface.shutdown) lines.push(' no shutdown')
    else if (device.kind === 'router' || iface.name.startsWith('Vlan')) lines.push(' shutdown')
    lines.push('!')
  }
  for (const r of device.routes) {
    lines.push(`ip route ${r.prefix} ${r.mask} ${r.nextHop}${r.ad !== 1 ? ` ${r.ad}` : ''}`)
  }
  for (const r of device.ipv6Routes) lines.push(`ipv6 route ${r.prefix} ${r.nextHop}`)
  if (device.ospf) {
    lines.push(`router ospf ${device.ospf.process}`)
    if (device.ospf.rid) lines.push(` router-id ${device.ospf.rid}`)
    for (const n of device.ospf.networks) lines.push(` network ${n.network} ${n.wildcard} area ${n.area}`)
    for (const p of device.ospf.passive) lines.push(` passive-interface ${p}`)
    lines.push('!')
  }
  for (const [name, body] of Object.entries(device.acls)) {
    if (/^\d+$/.test(name)) {
      for (const line of body) lines.push(`access-list ${name} ${line}`)
    } else {
      lines.push(`ip access-list extended ${name}`)
      for (const line of body) lines.push(` ${line}`)
    }
  }
  for (const n of device.natStatic) lines.push(`ip nat inside source static ${n.inside} ${n.outside}`)
  for (const pool of device.natPools) lines.push(`ip nat pool ${pool.name} ${pool.start} ${pool.end} netmask ${pool.mask}`)
  for (const n of device.natPat) {
    if (n.pool) lines.push(`ip nat inside source list ${n.acl} pool ${n.pool}${n.overload ? ' overload' : ''}`)
    else lines.push(`ip nat inside source list ${n.acl} interface ${n.iface}${n.overload ? ' overload' : ''}`)
  }
  for (const [vlan, role] of Object.entries(device.stpRoots)) lines.push(`spanning-tree vlan ${vlan} root ${role}`)
  for (const ex of device.dhcpExcluded) lines.push(`ip dhcp excluded-address ${ex}`)
  for (const [name, pool] of Object.entries(device.dhcpPools)) {
    lines.push(`ip dhcp pool ${name}`)
    if (pool.network && pool.mask) lines.push(` network ${pool.network} ${pool.mask}`)
    if (pool.gateway) lines.push(` default-router ${pool.gateway}`)
    if (pool.dns) lines.push(` dns-server ${pool.dns}`)
    lines.push('!')
  }
  for (const u of device.users) lines.push(`username ${u.username} secret ${u.secret ? '*****' : 'cisco'}`)
  for (const s of device.ntpServers) lines.push(`ntp server ${s}`)
  if (device.ntpMaster) lines.push('ntp master')
  if (device.loggingHost) lines.push(`logging host ${device.loggingHost}`)
  if (device.snmpCommunity) lines.push(`snmp-server community ${device.snmpCommunity} RO`)
  if (device.banner) lines.push('banner motd ^CAuthorized access only^C')
  lines.push('line con 0')
  if (device.console.password) lines.push(' password cisco', ' login')
  lines.push('line vty 0 4')
  if (device.vty.loginLocal) lines.push(' login local')
  if (device.vty.transport !== 'all') lines.push(` transport input ${device.vty.transport}`)
  lines.push('!', 'end')
  return lines.join('\n')
}

function showIpRoute(device: DeviceState): string {
  const lines = [
    'Codes: L - local, C - connected, S - static, O - OSPF',
    '',
    'Gateway of last resort is ' + (device.routes.find((r) => r.prefix === '0.0.0.0')?.nextHop ?? 'not set'),
    '',
  ]
  for (const iface of Object.values(device.interfaces)) {
    if (!iface.ip || !iface.mask || iface.shutdown) continue
    const prefix = prefixFromMask(iface.mask)
    const net = networkAddress(iface.ip, iface.mask) ?? iface.ip
    lines.push(`C     ${net}/${prefix} is directly connected, ${iface.name}`)
    lines.push(`L     ${iface.ip}/32 is directly connected, ${iface.name}`)
  }
  for (const r of device.routes) {
    const p = prefixFromMask(r.mask)
    const code = r.prefix === '0.0.0.0' ? 'S*' : 'S'
    lines.push(`${code}    ${r.prefix}/${p} [${r.ad}/0] via ${r.nextHop}`)
  }
  if (device.ospf) {
    for (const n of device.ospf.networks) {
      const local = Object.values(device.interfaces).some((iface) => iface.ip && networkAddress(iface.ip, iface.mask ?? '255.255.255.255') === n.network)
      if (local) continue
      const prefix = prefixFromMask(wildcardToMask(n.wildcard)) ?? 24
      const via = Object.values(device.interfaces).find((iface) => iface.ip && !iface.shutdown)
      lines.push(`O     ${n.network}/${prefix} [110/2] via ${via?.ip ?? '0.0.0.0'}, 00:01:12, ${via?.name ?? 'GigabitEthernet0/0'}`)
    }
  }
  return lines.join('\n')
}

function showOspfNeighbor(device: DeviceState): string {
  if (!device.ospf) return ''
  const header = 'Neighbor ID     Pri   State           Dead Time   Address         Interface'
  const rows = device.ospfNeighbors.map((n) => `${n.rid.padEnd(15)} 1   ${n.state.padEnd(15)} 00:00:33    ${n.address.padEnd(15)} ${n.iface}`)
  return [header, ...rows].join('\n')
}

function showOspfInterface(device: DeviceState): string {
  if (!device.ospf) return ''
  return Object.values(device.interfaces)
    .filter((iface) => iface.ip && !iface.shutdown)
    .map((iface) => {
      const area = areaForInterface(device, iface)
      const passive = device.ospf?.passive.includes(iface.name)
      return [
        `${iface.name} is up, line protocol is up`,
        `  Internet Address ${iface.ip}/${prefixFromMask(iface.mask ?? '255.255.255.0')}, Area ${area ?? 'not advertised'}`,
        `  Process ID ${device.ospf?.process}, Router ID ${device.ospf?.rid ?? 'not set'}, Network Type BROADCAST, Cost: 1`,
        `  Timer intervals configured, Hello ${iface.ospfHello}, Dead ${iface.ospfDead}, Wait ${iface.ospfDead}, Retransmit 5`,
        passive ? '  No Hellos (Passive interface)' : `  Neighbor Count is ${device.ospfNeighbors.filter((n) => n.iface === iface.name).length}`,
      ].join('\n')
    })
    .join('\n')
}

export function areaForInterface(device: DeviceState, iface: IfaceState): number | undefined {
  if (!device.ospf || !iface.ip || !iface.mask) return undefined
  const ip = parseIpv4(iface.ip)
  if (ip === null) return undefined
  for (const network of device.ospf.networks) {
    const net = parseIpv4(network.network)
    const wild = parseIpv4(network.wildcard)
    if (net === null || wild === null) continue
    if (((ip ^ net) & (~wild >>> 0)) === 0) return network.area
  }
  return undefined
}

export function vlanAllowed(list: string, vlan: number): boolean {
  const normalized = list.replace(/\s+/g, '')
  if (!normalized || normalized === '1-4094' || normalized === 'all') return true
  if (normalized === 'none') return false
  for (const part of normalized.split(',')) {
    if (part.includes('-')) {
      const [start, end] = part.split('-').map(Number)
      if (vlan >= start && vlan <= end) return true
    } else if (Number(part) === vlan) return true
  }
  return false
}

function handleShow(session: Session, args: string[]): string {
  const device = session.device
  if (!args.length) return incomplete()
  const joined = args.map((a) => a.toLowerCase())
  const head = joined[0]
  if (starts(head, 'running-config') || (starts(head, 'run'))) return showRun(device)
  if (starts(head, 'startup-config')) return device.saved ? showRun(device) : 'startup-config is not present'
  if (starts(head, 'version')) {
    return [
      'Cisco IOS Software, Version 15.2(7)E / IOS XE simulated for CCNA Mastery',
      `${device.hostname} uptime is 12 minutes`,
      `System image: flash:/${device.kind === 'router' ? 'isr4300' : 'c2960'}-universalk9`,
      `Processor board ID FTX0000SIM`,
    ].join('\n')
  }
  if (starts(head, 'ip')) {
    const rest = joined.slice(1).join(' ')
    if (!joined[1] || starts(joined[1], 'interface')) return showIpIntBrief(device)
    if (starts(joined[1], 'route')) return showIpRoute(device)
    if (starts(joined[1], 'ospf')) {
      if (joined[2] && starts(joined[2], 'neighbor')) return showOspfNeighbor(device)
      if (joined[2] && starts(joined[2], 'interface')) return showOspfInterface(device)
      if (!device.ospf) return ''
      return `Routing Process "ospf ${device.ospf.process}" with ID ${device.ospf.rid ?? 'not set'}\n Supports only single TOS(TOS0) routes`
    }
    if (starts(joined[1], 'nat')) {
      if (joined[2] && starts(joined[2], 'translations')) {
        if (!device.natStatic.length && !device.natPat.length) return ''
        const rows = device.natStatic.map((item) => `--- ${item.outside.padEnd(16)} ${item.inside.padEnd(16)} ---                ---`)
        if (device.natPat.length) rows.push('tcp 203.0.113.10:1024  192.168.10.10:1024  ---                ---')
        return ['Pro Inside global      Inside local       Outside local      Outside global', ...rows].join('\n')
      }
      const inside = Object.values(device.interfaces).filter((i) => i.nat === 'inside').map((i) => i.name).join(', ') || 'none'
      const outside = Object.values(device.interfaces).filter((i) => i.nat === 'outside').map((i) => i.name).join(', ') || 'none'
      return `Total active translations: ${device.natStatic.length + device.natPat.length}\nOutside interfaces:\n  ${outside}\nInside interfaces:\n  ${inside}\nHits: 0  Misses: 0`
    }
    if (starts(joined[1], 'dhcp')) {
      if (joined[2] && starts(joined[2], 'binding')) {
        const pool = Object.values(device.dhcpPools)[0]
        if (!pool?.network) return 'Bindings from all pools:\nIP address       Client-ID/Hardware address     Lease expiration        Type'
        return `Bindings from all pools:\nIP address       Client-ID/Hardware address     Lease expiration        Type\n${pool.network.replace(/\.0$/, '.50')}    0100.1122.3344.55              Infinite                Automatic`
      }
      if (joined[2] && starts(joined[2], 'snooping')) {
        return `Switch DHCP snooping is ${device.dhcpSnooping ? 'enabled' : 'disabled'}\nDHCP snooping is configured on following VLANs: ${device.dhcpSnoopingVlans.join(',') || 'none'}`
      }
      return `Pool ${Object.keys(device.dhcpPools).join(', ') || 'none'}`
    }
    if (starts(joined[1], 'ssh')) return device.rsa ? `SSH Enabled - version ${device.sshVersion ?? '1.99'}` : 'SSH Disabled - version 1.99'
    if (starts(joined[1], 'arp')) {
      if (joined[2] && starts(joined[2], 'inspection')) {
        return device.daiVlans.length ? `Source Mac Validation      : Disabled\nVlan : ${device.daiVlans.join(',')}\nConfiguration : Enabled` : 'No VLANs configured for inspection'
      }
      return 'Protocol  Address          Age (min)  Hardware Addr   Type   Interface\nInternet  192.168.10.1            -   0011.2233.4455  ARPA   GigabitEthernet0/0'
    }
    return `% Incomplete or unknown show ip ${rest}`
  }
  if (starts(head, 'vlan')) return showVlanBrief(device)
  if (starts(head, 'interfaces')) {
    if (joined[1] && starts(joined[1], 'trunk')) return showTrunk(device) || ' (no trunks)'
    if (joined[1] && starts(joined[1], 'status')) {
      return Object.values(device.interfaces)
        .map((i) => `${i.name.padEnd(10)} ${i.errDisabled ? 'err-disabled' : i.shutdown ? 'disabled' : 'connected'}    ${i.accessVlan}         a-full  a-100 10/100/1000BaseTX`)
        .join('\n')
    }
    const target = args[1] ? device.interfaces[normalizeIface(args[1])] : undefined
    if (target) {
      return [
        `${target.name} is ${target.errDisabled ? 'down' : target.shutdown ? 'administratively down' : 'up'}, line protocol is ${target.shutdown || target.errDisabled ? 'down' : 'up'}${target.errDisabled ? ' (err-disabled)' : ''}`,
        `  Hardware is Gigabit Ethernet, address is 0011.2233.44${target.name.slice(-1)}0 (bia 0011.2233.4400)`,
        target.ip ? `  Internet address is ${target.ip}/${prefixFromMask(target.mask ?? '255.255.255.0')}` : '  Internet protocol processing disabled',
        `  MTU 1500 bytes, BW 1000000 Kbit/sec, DLY 10 usec`,
        `  Full-duplex, 1000Mb/s, media type is RJ45`,
        `  5 minute input rate 1000 bits/sec, 2 packets/sec`,
        `  0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored`,
        `  0 collisions, 0 late collision, 0 deferred`,
      ].join('\n')
    }
    return Object.values(device.interfaces)
      .map((i) => `${i.name} is ${i.errDisabled ? 'down' : i.shutdown ? 'administratively down' : 'up'}, line protocol is ${i.shutdown || i.errDisabled ? 'down' : 'up'}${i.errDisabled ? ' (err-disabled)' : ''}`)
      .join('\n')
  }
  if (starts(head, 'mac')) {
    return [
      '          Mac Address Table',
      '-------------------------------------------',
      'Vlan    Mac Address       Type        Ports',
      '----    -----------       --------    -----',
    ].join('\n')
  }
  if (starts(head, 'cdp')) {
    if (joined[1] && starts(joined[1], 'neighbors')) {
      if (!device.cdp) return '% CDP is not enabled'
      const header = 'Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge\n                  S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone\n\nDevice ID        Local Intrfce     Holdtme    Capability  Platform  Port ID'
      const rows = device.cdpNeighbors.map((n) => `${n.remoteId.padEnd(16)} ${n.localIf.padEnd(17)} 160        ${n.platform === 'router' ? 'R' : 'S'}          ${n.platform === 'router' ? 'ISR' : 'WS-C'}     ${n.remoteIf}`)
      return [header, ...rows, ...device.cdpWarnings].join('\n')
    }
    return device.cdp
      ? 'Global CDP information:\n        Sending CDP packets every 60 seconds\n        Sending a holdtime value of 180 seconds'
      : '% CDP is not enabled'
  }
  if (starts(head, 'lldp')) {
    return device.lldp ? 'Global LLDP Information:\n    Status: ACTIVE\n    LLDP advertisements are sent every 30 seconds' : '% LLDP is not enabled'
  }
  if (starts(head, 'etherchannel') || starts(head, 'port-channel')) {
    const groups = Object.values(device.interfaces).filter((i) => i.channelGroup)
    if (!groups.length) return '                Channel-group listing:\n                ----------------------\n'
    const id = groups[0].channelGroup
    const mode = groups[0].channelMode ?? 'active'
    const protocol = mode === 'on' ? '-' : 'LACP'
    const flag = device.channelNotes.length ? 'SD' : 'SU'
    const portFlag = device.channelNotes.length ? 'I' : 'P'
    return [`Group  Port-channel  Protocol    Ports`, `------+-------------+-----------+-----------------------------------------------`, `${id}      Po${id}(${flag})         ${protocol.padEnd(4)}      ${groups.map((g) => `${g.name}(${portFlag})`).join(' ')}`, ...device.channelNotes].join('\n')
  }
  if (starts(head, 'spanning-tree')) {
    const vlanToken = joined.find((token, index) => index > 0 && /^\d+$/.test(token))
    const vlan = Number(vlanToken ?? 1) || 1
    const role = device.stpRoots[vlan]
    const priority = role === 'primary' ? 24576 : role === 'secondary' ? 28672 : 32768
    const sysId = priority + vlan
    const isRoot = role === 'primary'
    const protocol = device.stpMode.includes('rapid') ? 'rstp' : 'ieee'
    return [
      `VLAN${String(vlan).padStart(4, '0')}`,
      `  Spanning tree enabled protocol ${protocol}`,
      `  Root ID    Priority    ${isRoot ? sysId : role === 'secondary' ? 24576 + vlan : sysId}`,
      `             Address     ${isRoot ? '0011.2233.4400' : '0011.2233.4455'}`,
      isRoot ? '             This bridge is the root' : role === 'secondary' ? '             Cost        4' : '             Root role follows the lowest bridge ID until a root primary or secondary is configured',
      `  Bridge ID  Priority    ${sysId}  (priority ${priority} sys-id-ext ${vlan})`,
      `Interface           Role Sts Cost      Prio.Nbr Type`,
      `------------------- ---- --- --------- -------- --------------------------------`,
      `Gi0/1               ${isRoot ? 'Desg' : 'Root'} FWD 4         128.1    P2p`,
      `Gi0/2               Desg FWD 19        128.2    P2p Edge`,
    ].join('\n')
  }
  if (starts(head, 'access-lists') || starts(head, 'ip') && joined[1] === 'access-lists') {
    const entries = Object.entries(device.acls)
    if (!entries.length) return ''
    return entries.map(([name, body]) => {
      const numbered = /^\d+$/.test(name)
      const standard = numbered && ((Number(name) >= 1 && Number(name) <= 99) || (Number(name) >= 1300 && Number(name) <= 1999))
      const title = standard ? `Standard IP access list ${name}` : `Extended IP access list ${name}`
      return `${title}\n${body.map((l, i) => `    ${(i + 1) * 10} ${l}`).join('\n')}`
    }).join('\n')
  }
  if (starts(head, 'port-security')) {
    const secured = Object.values(device.interfaces).filter((i) => i.portSecurity)
    if (joined[1]) {
      const iface = device.interfaces[normalizeIface(args[1].replace(/^interface\s+/i, ''))] ?? secured[0]
      if (!iface) return ''
      return [
        `Port Security              : ${iface.portSecurity ? 'Enabled' : 'Disabled'}`,
        `Port Status                : ${iface.portSecurity ? 'Secure-up' : 'Secure-down'}`,
        `Violation Mode             : ${iface.portSecurityViolation === 'shutdown' ? 'Shutdown' : iface.portSecurityViolation}`,
        `Maximum MAC Addresses      : ${iface.portSecurityMax}`,
        `Total MAC Addresses        : ${iface.portSecurityMacs.length}`,
        `Last Source Address:Vlan   : 0000.0000.0000:0`,
      ].join('\n')
    }
    return ['Secure Port  MaxSecureAddr  CurrentAddr  SecurityViolation  Security Action', ...secured.map((i) => `${i.name.padEnd(12)} ${String(i.portSecurityMax).padEnd(14)} ${String(i.portSecurityMacs.length).padEnd(12)} 0                  ${i.portSecurityViolation}`)].join('\n')
  }
  if (starts(head, 'ntp')) {
    if (joined[1] && starts(joined[1], 'status')) {
      return device.ntpServers.length || device.ntpMaster
        ? `Clock is synchronized, stratum ${device.ntpMaster && !device.ntpServers.length ? 8 : 3}, reference is ${device.ntpServers[0] ?? '127.127.1.1'}`
        : '%NTP is not enabled.'
    }
    return device.ntpServers.map((s) => `*~${s}  .GNSS.  1  64  377  1.2`).join('\n') || ''
  }
  if (starts(head, 'clock')) return `${new Date().toUTCString()}`
  if (starts(head, 'logging')) return `Syslog logging: enabled\n    Console logging: level debugging\n    Trap logging: level informational, ${device.loggingHost ? `to ${device.loggingHost}` : '0 message lines logged'}`
  if (starts(head, 'snmp')) return device.snmpCommunity ? `Community name: ${device.snmpCommunity}\nCommunity Index: cisco` : '%SNMP agent not enabled'
  if (starts(head, 'ipv6')) {
    if (joined[1] && starts(joined[1], 'interface')) {
      if (joined[2] && starts(joined[2], 'brief')) {
        const rows = ['Interface              Status     Protocol']
        for (const iface of Object.values(device.interfaces)) {
          const globals = iface.ipv6.filter((addr) => !addr.toLowerCase().includes('link-local'))
          rows.push(`${iface.name.padEnd(22)} ${iface.shutdown ? 'down' : 'up'}         ${iface.shutdown ? 'down' : 'up'}`)
          for (const addr of globals) rows.push(`    ${addr}`)
        }
        rows.push(device.ipv6Routing ? 'IPv6 unicast routing is enabled' : 'IPv6 unicast routing is disabled')
        return rows.join('\n')
      }
      return Object.values(device.interfaces)
        .map((i) => {
          const linkLocal = i.ipv6.find((addr) => addr.toLowerCase().includes('link-local'))?.split(' ')[0] ?? (i.ipv6.length || !i.shutdown ? 'FE80::1' : '')
          return `${i.name} is ${i.shutdown ? 'down' : 'up'}\n  IPv6 is ${i.ipv6.length ? 'enabled' : 'tentative'}, link-local is ${linkLocal || 'unassigned'}\n  ${i.ipv6.filter((addr) => !addr.toLowerCase().includes('link-local')).join('\n  ') || 'No global unicast address is configured'}`
        })
        .join('\n')
    }
    if (joined[1] && starts(joined[1], 'route')) {
      return device.ipv6Routes.map((r) => `S   ${r.prefix} [1/0]\n     via ${r.nextHop}`).join('\n') || 'IPv6 Routing Table - 0 entries'
    }
  }
  if (starts(head, 'standby')) {
    if (!device.hsrp.length) return ''
    const lines = ['                     P indicates configured to preempt.', 'Interface   Grp  Pri P State    Active          Standby         Virtual IP']
    for (const group of device.hsrp) {
      const state = group.priority > 100 ? 'Active' : 'Standby'
      lines.push(`${group.iface.padEnd(11)} ${String(group.group).padEnd(4)} ${String(group.priority).padEnd(3)} ${group.preempt ? 'P' : ' '} ${state.padEnd(8)} local           unknown         ${group.ip ?? 'unknown'}`)
    }
    return lines.join('\n')
  }
  return `% Unknown show command: ${args.join(' ')}`
}

function applyNo(session: Session, args: string[]): string | null {
  const device = session.device
  if (!args.length) return incomplete()
  if (session.mode === 'config-if' && session.currentIf) {
    const iface = device.interfaces[session.currentIf]
    if (starts(args[0], 'shutdown')) {
      iface.shutdown = false
      iface.errDisabled = false
      return ''
    }
    if (starts(args[0], 'ip') && args[1] && starts(args[1], 'nat')) {
      iface.nat = undefined
      return ''
    }
    if (starts(args[0], 'ip') && args[1] && starts(args[1], 'access-group')) {
      if (args[3] && starts(args[3], 'out')) iface.aclOut = undefined
      else iface.aclIn = undefined
      return ''
    }
    if (starts(args[0], 'ip') && args[1] && starts(args[1], 'helper-address')) {
      iface.helper = undefined
      return ''
    }
    if (starts(args[0], 'ip') && args[1] && starts(args[1], 'address')) {
      iface.ip = undefined
      iface.mask = undefined
      iface.dhcpClient = false
      return ''
    }
    if (starts(args[0], 'switchport') && args[1] && starts(args[1], 'port-security')) {
      iface.portSecurity = false
      return ''
    }
  }
  if (session.mode === 'config') {
    if (starts(args[0], 'access-list') && args[1]) {
      delete device.acls[args[1]]
      return ''
    }
    if (starts(args[0], 'cdp')) {
      device.cdp = false
      return ''
    }
    if (starts(args[0], 'ip') && args[1] && starts(args[1], 'route') && args.length >= 5) {
      device.routes = device.routes.filter((r) => !(r.prefix === args[2] && r.mask === args[3] && r.nextHop === args[4]))
      return ''
    }
    if (starts(args[0], 'ipv6') && args[1] && starts(args[1], 'unicast-routing')) {
      device.ipv6Routing = false
      return ''
    }
  }
  if (session.mode === 'config-router' && device.ospf && starts(args[0], 'passive-interface') && args[1]) {
    const name = normalizeIface(args[1])
    device.ospf.passive = device.ospf.passive.filter((item) => item !== name)
    return ''
  }
  if (session.mode === 'config-router' && device.ospf && starts(args[0], 'network') && args[1] && args[2] && args[4]) {
    device.ospf.networks = device.ospf.networks.filter((item) => !(item.network === args[1] && item.wildcard === args[2] && item.area === Number(args[4])))
    return ''
  }
  return null
}

function handleConfig(session: Session, tokens: string[], raw: string): string {
  const device = session.device
  const cmd = tokens[0].toLowerCase()
  if (starts(cmd, 'do')) {
    const inner = createSession(device)
    inner.mode = 'priv'
    const rawOut = executeLine(inner, tokens.slice(1).join(' ')).output
    const nl = rawOut.indexOf('\n')
    return nl >= 0 ? rawOut.slice(nl + 1) : ''
  }
  if (starts(cmd, 'end')) {
    session.mode = 'priv'
    session.currentIf = undefined
    return ''
  }
  if (starts(cmd, 'exit')) {
    if (session.mode === 'config') session.mode = 'priv'
    else session.mode = 'config'
    session.currentIf = undefined
    return ''
  }
  if (session.mode !== 'config' && (starts(cmd, 'interface') || starts(cmd, 'vlan') || starts(cmd, 'router') || starts(cmd, 'hostname'))) {
    session.mode = 'config'
    session.currentIf = undefined
    return handleConfig(session, tokens, raw)
  }
  if (cmd === 'no') {
    const result = applyNo(session, tokens.slice(1))
    if (result !== null) return result
  }

  if (session.mode === 'config') {
    if (starts(cmd, 'hostname') && tokens[1]) {
      device.hostname = tokens[1]
      return ''
    }
    if (starts(cmd, 'enable') && tokens[1] && starts(tokens[1], 'secret') && tokens[2]) {
      device.enableSecret = true
      return ''
    }
    if (starts(cmd, 'banner')) {
      device.banner = true
      return ''
    }
    if (starts(cmd, 'interface') && tokens[1]) {
      const joined = tokens.slice(1).join('')
      const iface = ensureIface(device, joined)
      session.mode = 'config-if'
      session.currentIf = iface.name
      return ''
    }
    if (starts(cmd, 'vlan') && tokens[1] && /^\d+$/.test(tokens[1])) {
      const id = Number(tokens[1])
      if (!device.vlans[id]) device.vlans[id] = `VLAN${String(id).padStart(4, '0')}`
      session.mode = 'config-vlan'
      session.currentVlan = id
      return ''
    }
    if (starts(cmd, 'ip')) {
      if (tokens[1] && starts(tokens[1], 'routing')) {
        device.ipRouting = true
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'route') && tokens.length >= 5) {
        const ad = tokens[5] && /^\d+$/.test(tokens[5]) ? Number(tokens[5]) : 1
        device.routes = device.routes.filter((r) => !(r.prefix === tokens[2] && r.mask === tokens[3] && r.nextHop === tokens[4]))
        device.routes.push({ prefix: tokens[2], mask: tokens[3], nextHop: tokens[4], ad })
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'domain-name') && tokens[2]) {
        device.domain = tokens[2]
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'ssh') && tokens[2] && starts(tokens[2], 'version') && tokens[3]) {
        device.sshVersion = Number(tokens[3])
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'access-list') && tokens[2] && starts(tokens[2], 'extended') && tokens[3]) {
        device.acls[tokens[3]] = device.acls[tokens[3]] ?? []
        session.mode = 'config-acl'
        session.currentAcl = tokens[3]
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'nat') && tokens[2] && starts(tokens[2], 'inside') && tokens[3] && starts(tokens[3], 'source')) {
        if (tokens[4] && starts(tokens[4], 'static') && tokens[5] && tokens[6]) {
          device.natStatic.push({ inside: tokens[5], outside: tokens[6] })
          return ''
        }
        if (tokens[4] && starts(tokens[4], 'list') && tokens[5] && tokens[6] && starts(tokens[6], 'interface') && tokens[7]) {
          device.natPat.push({ acl: tokens[5], iface: normalizeIface(tokens[7]), overload: tokens.includes('overload') })
          return ''
        }
        if (tokens[4] && starts(tokens[4], 'list') && tokens[5] && tokens[6] && starts(tokens[6], 'pool') && tokens[7]) {
          device.natPat.push({ acl: tokens[5], iface: '', overload: tokens.includes('overload'), pool: tokens[7] })
          return ''
        }
      }
      if (tokens[1] && starts(tokens[1], 'nat') && tokens[2] && starts(tokens[2], 'pool') && tokens[3] && tokens[4] && tokens[5]) {
        const mask = tokens[6] && starts(tokens[6], 'netmask') ? tokens[7] : tokens[7]
        if (!mask) return incomplete()
        device.natPools = device.natPools.filter((pool) => pool.name !== tokens[3])
        device.natPools.push({ name: tokens[3], start: tokens[4], end: tokens[5], mask })
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'dhcp')) {
        if (tokens[2] && starts(tokens[2], 'pool') && tokens[3]) {
          device.dhcpPools[tokens[3]] = device.dhcpPools[tokens[3]] ?? { excluded: [] }
          session.mode = 'config-dhcp'
          session.currentPool = tokens[3]
          return ''
        }
        if (tokens[2] && starts(tokens[2], 'excluded-address') && tokens[3]) {
          device.dhcpExcluded.push(tokens.slice(3).join(' '))
          return ''
        }
        if (tokens[2] && starts(tokens[2], 'snooping')) {
          if (tokens[3] && starts(tokens[3], 'vlan') && tokens[4]) {
            device.dhcpSnoopingVlans = tokens[4].split(',').map(Number)
            device.dhcpSnooping = true
            return ''
          }
          device.dhcpSnooping = true
          return ''
        }
      }
      if (tokens[1] && starts(tokens[1], 'arp') && tokens[2] && starts(tokens[2], 'inspection') && tokens[3] && starts(tokens[3], 'vlan') && tokens[4]) {
        device.daiVlans = tokens[4].split(',').map(Number)
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'default-gateway') && tokens[2]) {
        return ''
      }
    }
    if (starts(cmd, 'ipv6')) {
      if (tokens[1] && starts(tokens[1], 'unicast-routing')) {
        device.ipv6Routing = true
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'route') && tokens[2] && tokens[3]) {
        device.ipv6Routes.push({ prefix: tokens[2], nextHop: tokens[3] })
        return ''
      }
    }
    if (starts(cmd, 'router') && tokens[1] && starts(tokens[1], 'ospf') && tokens[2]) {
      device.ospf = device.ospf ?? { process: Number(tokens[2]), networks: [], passive: [] }
      device.ospf.process = Number(tokens[2])
      session.mode = 'config-router'
      return ''
    }
    if (starts(cmd, 'access-list') && tokens[1] && tokens[2]) {
      const id = tokens[1]
      device.acls[id] = device.acls[id] ?? []
      device.acls[id].push(tokens.slice(2).join(' '))
      return ''
    }
    if (starts(cmd, 'username') && tokens[1]) {
      device.users.push({ username: tokens[1], secret: tokens.some((t) => starts(t, 'secret')) })
      return ''
    }
    if (starts(cmd, 'line') && tokens[1]) {
      session.mode = 'config-line'
      session.currentLine = tokens[1].toLowerCase()
      return ''
    }
    if (starts(cmd, 'crypto') && tokens.join(' ').toLowerCase().includes('rsa')) {
      if (!device.domain) return 'Please define a domain-name first.'
      device.rsa = true
      const modulus = tokens.includes('modulus') ? tokens[tokens.indexOf('modulus') + 1] ?? '1024' : '1024'
      return 'The name for the keys will be: ' + device.hostname + '.' + device.domain + '\n% The key modulus size is ' + modulus + ' bits'
    }
    if (starts(cmd, 'ntp')) {
      if (tokens[1] && starts(tokens[1], 'server') && tokens[2]) {
        device.ntpServers.push(tokens[2])
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'master')) {
        device.ntpMaster = true
        return ''
      }
    }
    if (starts(cmd, 'logging') && tokens[1] && (starts(tokens[1], 'host') ? tokens[2] : tokens[1])) {
      device.loggingHost = starts(tokens[1], 'host') ? tokens[2] : tokens[1]
      return ''
    }
    if (starts(cmd, 'snmp-server') && tokens[1] && starts(tokens[1], 'community') && tokens[2]) {
      device.snmpCommunity = tokens[2]
      return ''
    }
    if (starts(cmd, 'spanning-tree') && tokens[1] && starts(tokens[1], 'mode') && tokens[2]) {
      device.stpMode = tokens[2]
      return ''
    }
    if (starts(cmd, 'spanning-tree') && tokens[1] && starts(tokens[1], 'vlan') && tokens[2] && tokens[3] && starts(tokens[3], 'root') && tokens[4]) {
      const role = starts(tokens[4], 'secondary') ? 'secondary' : 'primary'
      device.stpRoots[Number(tokens[2])] = role
      return ''
    }
    if (starts(cmd, 'lldp') && tokens[1] && starts(tokens[1], 'run')) {
      device.lldp = true
      return ''
    }
    if (starts(cmd, 'cdp') && tokens[1] && starts(tokens[1], 'run')) {
      device.cdp = true
      return ''
    }
    if (starts(cmd, 'service')) return ''
    return invalid(session, raw)
  }

  if (session.mode === 'config-vlan' && session.currentVlan) {
    if (starts(cmd, 'name') && tokens[1]) {
      device.vlans[session.currentVlan] = tokens[1]
      return ''
    }
    if (starts(cmd, 'vlan') && tokens[1] && /^\d+$/.test(tokens[1])) {
      const id = Number(tokens[1])
      if (!device.vlans[id]) device.vlans[id] = `VLAN${String(id).padStart(4, '0')}`
      session.currentVlan = id
      return ''
    }
    if (starts(cmd, 'interface') && tokens[1]) {
      session.mode = 'config'
      return handleConfig(session, tokens, raw)
    }
    if (starts(cmd, 'exit')) {
      session.mode = 'config'
      return ''
    }
    return invalid(session, raw)
  }

  if (session.mode === 'config-if' && session.currentIf) {
    const iface = device.interfaces[session.currentIf]
    if (starts(cmd, 'description')) {
      iface.description = tokens.slice(1).join(' ')
      return ''
    }
    if (starts(cmd, 'shutdown')) {
      iface.shutdown = true
      iface.errDisabled = false
      return ''
    }
    if (starts(cmd, 'ip')) {
      if (tokens[1] && starts(tokens[1], 'address')) {
        if (tokens[2] && starts(tokens[2], 'dhcp')) {
          iface.dhcpClient = true
          iface.ip = undefined
          return ''
        }
        if (tokens[2] && tokens[3] && parseIpv4(tokens[2]) !== null && parseIpv4(tokens[3]) !== null) {
          iface.ip = tokens[2]
          iface.mask = tokens[3]
          iface.dhcpClient = false
          if (device.kind !== 'switch' || iface.switchportMode === 'routed') iface.switchportMode = 'routed'
          return ''
        }
        return incomplete()
      }
      if (tokens[1] && starts(tokens[1], 'helper-address') && tokens[2]) {
        iface.helper = tokens[2]
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'nat') && tokens[2]) {
        iface.nat = starts(tokens[2], 'inside') ? 'inside' : 'outside'
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'access-group') && tokens[2] && tokens[3]) {
        if (starts(tokens[3], 'in')) iface.aclIn = tokens[2]
        else iface.aclOut = tokens[2]
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'ospf') && tokens[2] && starts(tokens[2], 'hello-interval') && tokens[3]) {
        iface.ospfHello = Number(tokens[3])
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'ospf') && tokens[2] && starts(tokens[2], 'dead-interval') && tokens[3]) {
        iface.ospfDead = Number(tokens[3])
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'ospf')) return ''
    }
    if (starts(cmd, 'ipv6') && tokens[1] && starts(tokens[1], 'address') && tokens[2]) {
      iface.ipv6.push(tokens.slice(2).join(' '))
      return ''
    }
    if (starts(cmd, 'no') && tokens[1] && starts(tokens[1], 'switchport')) {
      iface.switchportMode = 'routed'
      return ''
    }
    if (starts(cmd, 'standby') && tokens[1]) {
      const group = Number(tokens[1])
      let entry = device.hsrp.find((item) => item.iface === iface.name && item.group === group)
      if (!entry) {
        entry = { iface: iface.name, group, priority: 100, preempt: false }
        device.hsrp.push(entry)
      }
      if (tokens[2] && starts(tokens[2], 'ip') && tokens[3]) entry.ip = tokens[3]
      if (tokens[2] && starts(tokens[2], 'priority') && tokens[3]) entry.priority = Number(tokens[3])
      if (tokens[2] && starts(tokens[2], 'preempt')) entry.preempt = true
      return ''
    }
    if (starts(cmd, 'switchport')) {
      if (tokens[1] && starts(tokens[1], 'mode') && tokens[2]) {
        iface.switchportMode = starts(tokens[2], 'trunk') ? 'trunk' : 'access'
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'access') && tokens[2] && starts(tokens[2], 'vlan') && tokens[3]) {
        iface.accessVlan = Number(tokens[3])
        iface.switchportMode = iface.switchportMode === 'dynamic' ? 'access' : iface.switchportMode
        if (!device.vlans[iface.accessVlan]) device.vlans[iface.accessVlan] = `VLAN${String(iface.accessVlan).padStart(4, '0')}`
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'voice') && tokens[2] && starts(tokens[2], 'vlan') && tokens[3]) {
        iface.voiceVlan = Number(tokens[3])
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'trunk')) {
        if (tokens[2] && starts(tokens[2], 'native') && tokens[3] && starts(tokens[3], 'vlan') && tokens[4]) {
          iface.nativeVlan = Number(tokens[4])
          return ''
        }
        if (tokens[2] && starts(tokens[2], 'allowed') && tokens[3] && starts(tokens[3], 'vlan') && tokens[4]) {
          const action = tokens[4].toLowerCase()
          if ((action === 'add' || action === 'remove') && tokens[5]) {
            const current = iface.allowedVlans === '1-4094' || iface.allowedVlans === 'all'
              ? []
              : iface.allowedVlans.split(',').map((part) => part.trim()).filter(Boolean)
            const changed = tokens[5].split(',').map((part) => part.trim()).filter(Boolean)
            const next = action === 'add'
              ? [...new Set([...current, ...changed])]
              : current.filter((vlan) => !changed.includes(vlan))
            iface.allowedVlans = next.length ? next.join(',') : 'none'
            return ''
          }
          iface.allowedVlans = tokens.slice(4).join('')
          return ''
        }
        if (tokens[2] && starts(tokens[2], 'encapsulation')) return ''
      }
      if (tokens[1] && starts(tokens[1], 'port-security')) {
        iface.portSecurity = true
        if (tokens[2] && starts(tokens[2], 'maximum') && tokens[3]) iface.portSecurityMax = Number(tokens[3])
        if (tokens[2] && starts(tokens[2], 'violation') && tokens[3]) {
          iface.portSecurityViolation = tokens[3] as IfaceState['portSecurityViolation']
        }
        if (tokens[2] && starts(tokens[2], 'mac-address')) iface.portSecurityMacs.push(tokens[3] ?? 'sticky')
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'nonegotiate')) return ''
    }
    if (starts(cmd, 'channel-group') && tokens[1]) {
      iface.channelGroup = Number(tokens[1])
      iface.channelMode = tokens[3] ?? 'active'
      const po = `Po${tokens[1]}`
      if (!device.interfaces[po]) device.interfaces[po] = makeIface(po, device.kind)
      return ''
    }
    if (starts(cmd, 'spanning-tree')) {
      if (tokens[1] && starts(tokens[1], 'portfast')) {
        iface.portfast = true
        return ''
      }
      if (tokens[1] && starts(tokens[1], 'bpduguard')) {
        iface.bpduguard = true
        return ''
      }
    }
    if (starts(cmd, 'encapsulation') && tokens[1] && starts(tokens[1], 'dot1q') && tokens[2]) {
      iface.encapsulationDot1q = Number(tokens[2])
      return ''
    }
    if (starts(cmd, 'duplex') || starts(cmd, 'speed') || starts(cmd, 'cdp') || starts(cmd, 'lldp')) return ''
    if (starts(cmd, 'no')) {
      const result = applyNo(session, tokens.slice(1))
      if (result !== null) return result
    }
    return invalid(session, raw)
  }

  if (session.mode === 'config-router' && device.ospf) {
    if (starts(cmd, 'router-id') && tokens[1]) {
      device.ospf.rid = tokens[1]
      return ''
    }
    if (starts(cmd, 'network') && tokens.length >= 5) {
      device.ospf.networks.push({ network: tokens[1], wildcard: tokens[2], area: Number(tokens[4]) })
      return ''
    }
    if (starts(cmd, 'passive-interface') && tokens[1]) {
      device.ospf.passive.push(normalizeIface(tokens[1]))
      return ''
    }
    if (starts(cmd, 'exit')) {
      session.mode = 'config'
      return ''
    }
    return invalid(session, raw)
  }

  if (session.mode === 'config-line') {
    if (starts(cmd, 'password')) {
      if (session.currentLine?.startsWith('con')) device.console.password = true
      else device.vty.password = true
      return ''
    }
    if (starts(cmd, 'login')) {
      if (tokens[1] && starts(tokens[1], 'local')) device.vty.loginLocal = true
      else if (session.currentLine?.startsWith('con')) device.console.login = true
      else device.vty.loginLocal = false
      return ''
    }
    if (starts(cmd, 'transport') && tokens[1] && starts(tokens[1], 'input')) {
      device.vty.transport = tokens.slice(2).join(' ')
      return ''
    }
    if (starts(cmd, 'exit')) {
      session.mode = 'config'
      return ''
    }
    return invalid(session, raw)
  }

  if (session.mode === 'config-acl' && session.currentAcl) {
    if (starts(cmd, 'permit') || starts(cmd, 'deny') || starts(cmd, 'remark')) {
      device.acls[session.currentAcl].push(tokens.join(' '))
      return ''
    }
    if (starts(cmd, 'exit')) {
      session.mode = 'config'
      return ''
    }
    return invalid(session, raw)
  }

  if (session.mode === 'config-dhcp' && session.currentPool) {
    const pool = device.dhcpPools[session.currentPool]
    if (starts(cmd, 'network') && tokens[1] && tokens[2]) {
      pool.network = tokens[1]
      pool.mask = tokens[2]
      return ''
    }
    if (starts(cmd, 'default-router') && tokens[1]) {
      pool.gateway = tokens[1]
      return ''
    }
    if (starts(cmd, 'dns-server') && tokens[1]) {
      pool.dns = tokens[1]
      return ''
    }
    if (starts(cmd, 'exit')) {
      session.mode = 'config'
      return ''
    }
    return invalid(session, raw)
  }

  return invalid(session, raw)
}

export interface ExecResult {
  output: string
  session: Session
  completed?: string
}

export function executeLine(session: Session, rawLine: string): ExecResult {
  const before = prompt(session)
  const line = rawLine.replace(/\t/g, '')
  if (line.endsWith('?')) {
    const partial = line.slice(0, -1).trim().split(/\s+/).pop() ?? ''
    return { output: `${before}${line}\n${helpFor(session, partial === '?' ? '' : partial)}`, session }
  }
  const completed = line
  const tokens = tokenize(completed)
  if (!tokens.length) return { output: before, session }

  const cmd = tokens[0].toLowerCase()
  const device = session.device
  device.history.push(completed)

  if (session.mode === 'user' || session.mode === 'priv') {
    if (starts(cmd, 'enable') && session.mode === 'user') {
      session.mode = 'priv'
      return { output: `${before}${completed}`, session }
    }
    if (starts(cmd, 'disable') && session.mode === 'priv') {
      session.mode = 'user'
      return { output: `${before}${completed}`, session }
    }
    if (starts(cmd, 'configure') && session.mode === 'priv') {
      if (tokens[1] && !starts(tokens[1], 'terminal') && tokens[1] !== 't') {
        if (!starts(tokens[1], 'terminal')) return { output: `${before}${completed}\n${ambiguous()}`, session }
      }
      session.mode = 'config'
      return { output: `${before}${completed}\nEnter configuration commands, one per line.  End with CNTL/Z.`, session }
    }
    if ((starts(cmd, 'exit') || starts(cmd, 'logout')) && session.mode === 'user') {
      return { output: `${before}${completed}`, session }
    }
    if (starts(cmd, 'exit') && session.mode === 'priv') {
      session.mode = 'user'
      return { output: `${before}${completed}`, session }
    }
    if (starts(cmd, 'show')) {
      const body = handleShow(session, tokens.slice(1))
      return { output: `${before}${completed}\n${body}`, session }
    }
    if (starts(cmd, 'debug')) {
      const joined = tokens.slice(1).join(' ').toLowerCase()
      if (joined.includes('ospf')) {
        const body = device.ospfAdjLog.length ? device.ospfAdjLog.join('\n') : 'OSPF adjacency debugging is on\nNo adjacency events have been recorded yet.'
        return { output: `${before}${completed}\n${body}`, session }
      }
      return { output: `${before}${completed}\nDebugging is simulated for OSPF adjacency events only. Use debug ip ospf adj.`, session }
    }
    if (starts(cmd, 'ping') && tokens[1]) {
      return {
        output: `${before}${completed}\nType escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${tokens[1]}, timeout is 2 seconds:\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms`,
        session,
      }
    }
    if (starts(cmd, 'traceroute') && tokens[1]) {
      return { output: `${before}${completed}\nTracing the route to ${tokens[1]}\n  1 ${tokens[1]} 4 msec 1 msec 1 msec`, session }
    }
    if (session.mode === 'priv' && (starts(cmd, 'write') || (starts(cmd, 'copy') && tokens.join(' ').toLowerCase().includes('start')))) {
      device.saved = true
      return { output: `${before}${completed}\nBuilding configuration...\n[OK]`, session }
    }
    if (starts(cmd, 'help')) {
      return { output: `${before}${completed}\nType ? for a list of commands. Tab completes a unique command.`, session }
    }
    return { output: `${before}${completed}\n% Invalid input detected at '^' marker.`, session }
  }

  const body = handleConfig(session, tokens, completed)
  return { output: body ? `${before}${completed}\n${body}` : `${before}${completed}`, session }
}

export function tabComplete(session: Session, line: string): string {
  return complete(session, line)
}

export function currentPrompt(session: Session): string {
  return prompt(session)
}

export function cloneDevice(device: DeviceState): DeviceState {
  return JSON.parse(JSON.stringify(device)) as DeviceState
}

export { maskFromPrefix }
