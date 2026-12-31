import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createDevice, createSession, executeLine, tabComplete } from './cli.ts'
import { evaluateCheck } from './labCheck.ts'
import { eui64, networkAddress, prefixFromMask } from './ip.ts'
import { answersMatch, generateSubnetProblem, usableHosts } from './subnet.ts'

function run(lines: string[], kind: 'router' | 'switch' = 'router') {
  const session = createSession(createDevice('R1', kind, kind === 'router' ? 'Router' : 'Switch'))
  const outputs: string[] = []
  for (const line of lines) outputs.push(executeLine(session, line).output)
  return { session, outputs }
}

test('CLI enters privileged and config modes and sets hostname', () => {
  const { session } = run(['enable', 'configure terminal', 'hostname EDGE1'])
  assert.equal(session.mode, 'config')
  assert.equal(session.device.hostname, 'EDGE1')
})

test('abbreviated commands and interface addressing work', () => {
  const { session } = run(['en', 'conf t', 'int gi0/0', 'ip add 192.168.10.1 255.255.255.0', 'no shut'])
  assert.equal(session.device.interfaces['Gi0/0'].ip, '192.168.10.1')
  assert.equal(session.device.interfaces['Gi0/0'].shutdown, false)
  assert.equal(evaluateCheck(session.device, { kind: 'iface-ip', iface: 'g0/0', ip: '192.168.10.1', mask: '255.255.255.0' }), true)
  assert.equal(evaluateCheck(session.device, { kind: 'iface-up', iface: 'Gi0/0' }), true)
})

test('show ip route uses the real network address and HSRP stays quiet until configured', () => {
  const { session } = run(['enable', 'configure terminal', 'interface g0/0', 'ip address 192.168.10.70 255.255.255.192', 'no shutdown', 'end'])
  const route = executeLine(session, 'show ip route').output
  assert.match(route, /192\.168\.10\.64\/26/)
  assert.equal(executeLine(session, 'show standby brief').output.includes('show standby brief\n'), true)
  executeLine(session, 'configure terminal')
  executeLine(session, 'interface g0/0')
  executeLine(session, 'standby 1 ip 192.168.10.65')
  executeLine(session, 'standby 1 priority 110')
  executeLine(session, 'end')
  assert.match(executeLine(session, 'show standby brief').output, /192\.168\.10\.65/)
  assert.equal(evaluateCheck(session.device, { kind: 'hsrp', iface: 'Gi0/0', group: 1, ip: '192.168.10.65', priority: 110 }), true)
})

test('NAT pool and spanning-tree root commands are stored', () => {
  const { session } = run([
    'enable', 'configure terminal',
    'ip nat pool OUT 203.0.113.10 203.0.113.20 netmask 255.255.255.0',
    'ip nat inside source list 1 pool OUT',
    'spanning-tree vlan 10 root primary',
    'end',
  ], 'switch')
  assert.equal(evaluateCheck(session.device, { kind: 'nat-pool', name: 'OUT', start: '203.0.113.10', end: '203.0.113.20' }), true)
  assert.equal(evaluateCheck(session.device, { kind: 'nat-pool-use', acl: '1', pool: 'OUT' }), true)
  assert.equal(evaluateCheck(session.device, { kind: 'stp-root', vlan: 10, role: 'primary' }), true)
})

test('show ip interface brief reflects configuration', () => {
  const { session } = run(['enable', 'configure terminal', 'interface g0/1', 'ip address 10.1.1.1 255.255.255.252', 'no shutdown', 'end'])
  const out = executeLine(session, 'show ip interface brief').output
  assert.match(out, /10\.1\.1\.1/)
  assert.match(out, /Gi0\/1/)
})

test('VLAN, access port, and trunk configuration', () => {
  const { session } = run(
    [
      'enable',
      'configure terminal',
      'vlan 10',
      'name SALES',
      'exit',
      'interface gi0/2',
      'switchport mode access',
      'switchport access vlan 10',
      'exit',
      'interface gi0/1',
      'switchport mode trunk',
      'switchport trunk native vlan 99',
      'end',
    ],
    'switch',
  )
  assert.equal(evaluateCheck(session.device, { kind: 'vlan', id: 10, name: 'SALES' }), true)
  assert.equal(evaluateCheck(session.device, { kind: 'access-vlan', iface: 'Gi0/2', vlan: 10 }), true)
  assert.equal(evaluateCheck(session.device, { kind: 'trunk', iface: 'Gi0/1', native: 99 }), true)
  const brief = executeLine(session, 'show vlan brief').output
  assert.match(brief, /SALES/)
})

test('static route, OSPF, ACL, NAT, DHCP, and SSH objectives', () => {
  const { session } = run([
    'enable',
    'configure terminal',
    'ip route 0.0.0.0 0.0.0.0 203.0.113.1',
    'ip route 10.20.0.0 255.255.0.0 10.0.0.2 5',
    'router ospf 1',
    'router-id 1.1.1.1',
    'network 10.0.0.0 0.0.0.3 area 0',
    'exit',
    'ip access-list extended BLOCK-TELNET',
    'deny tcp any any eq 23',
    'permit ip any any',
    'exit',
    'interface gi0/0',
    'ip access-group BLOCK-TELNET in',
    'ip nat inside',
    'exit',
    'interface gi0/1',
    'ip nat outside',
    'exit',
    'ip nat inside source static 192.168.10.10 203.0.113.10',
    'ip nat inside source list 1 interface gi0/1 overload',
    'ip dhcp pool LAN',
    'network 192.168.10.0 255.255.255.0',
    'default-router 192.168.10.1',
    'exit',
    'ip domain-name lab.local',
    'crypto key generate rsa',
    'username admin secret cisco',
    'line vty 0 4',
    'login local',
    'transport input ssh',
    'end',
    'write memory',
  ])
  const d = session.device
  assert.equal(evaluateCheck(d, { kind: 'default-route', nextHop: '203.0.113.1' }), true)
  assert.equal(evaluateCheck(d, { kind: 'static-route', prefix: '10.20.0.0', mask: '255.255.0.0', nextHop: '10.0.0.2', ad: 5 }), true)
  assert.equal(evaluateCheck(d, { kind: 'ospf-rid', process: 1, rid: '1.1.1.1' }), true)
  assert.equal(evaluateCheck(d, { kind: 'ospf-network', process: 1, network: '10.0.0.0', wildcard: '0.0.0.3', area: 0 }), true)
  assert.equal(evaluateCheck(d, { kind: 'acl-line', acl: 'BLOCK-TELNET', includes: 'deny tcp any any eq 23' }), true)
  assert.equal(evaluateCheck(d, { kind: 'acl-applied', iface: 'Gi0/0', acl: 'BLOCK-TELNET', direction: 'in' }), true)
  assert.equal(evaluateCheck(d, { kind: 'nat-inside', iface: 'Gi0/0' }), true)
  assert.equal(evaluateCheck(d, { kind: 'nat-pat', acl: '1', iface: 'Gi0/1' }), true)
  assert.equal(evaluateCheck(d, { kind: 'dhcp-pool', name: 'LAN', network: '192.168.10.0', mask: '255.255.255.0', gateway: '192.168.10.1' }), true)
  assert.equal(evaluateCheck(d, { kind: 'ssh-ready' }), true)
  assert.equal(evaluateCheck(d, { kind: 'saved' }), true)
})

test('tab completion expands a unique command', () => {
  const session = createSession(createDevice('R1', 'router'))
  assert.equal(tabComplete(session, 'en').trim(), 'enable')
})

test('question mark lists matching commands', () => {
  const session = createSession(createDevice('R1', 'router'))
  const out = executeLine(session, 'e?').output
  assert.match(out, /enable/)
})

test('CLI echoes the prompt that was active before the command', () => {
  const session = createSession(createDevice('R1', 'router', 'Router'))
  executeLine(session, 'enable')
  executeLine(session, 'configure terminal')
  const named = executeLine(session, 'hostname R1').output
  assert.match(named, /^Router\(config\)#hostname R1/)
  const iface = executeLine(session, 'interface gi0/0').output
  assert.match(iface, /^R1\(config\)#interface gi0\/0/)
  const ended = executeLine(session, 'end').output
  assert.match(ended, /^R1\(config-if\)#end/)
})

test('show commands reflect local state instead of invented neighbors', () => {
  const { session } = run(['enable', 'configure terminal', 'hostname R1', 'interface g0/0', 'ip address 192.168.10.1 255.255.255.0', 'no shutdown', 'standby 1 ip 192.168.10.254', 'end'])
  assert.equal(executeLine(session, 'show cdp neighbors').output.includes('R1               Gig 0/1'), false)
  executeLine(session, 'configure terminal')
  executeLine(session, 'access-list 10 permit 192.168.10.0 0.0.0.255')
  executeLine(session, 'end')
  assert.match(executeLine(session, 'show access-lists').output, /Standard IP access list 10/)
  assert.match(executeLine(session, 'show standby brief').output, /Standby/)
})

test('floating static routes can share a prefix', () => {
  const { session } = run([
    'enable',
    'configure terminal',
    'ip route 0.0.0.0 0.0.0.0 203.0.113.1',
    'ip route 0.0.0.0 0.0.0.0 203.0.113.9 10',
  ])
  assert.equal(evaluateCheck(session.device, { kind: 'static-route', prefix: '0.0.0.0', mask: '0.0.0.0', nextHop: '203.0.113.1', ad: 1 }), true)
  assert.equal(evaluateCheck(session.device, { kind: 'static-route', prefix: '0.0.0.0', mask: '0.0.0.0', nextHop: '203.0.113.9', ad: 10 }), true)
})

test('subnet helpers and trainer answers', () => {
  assert.equal(prefixFromMask('255.255.255.192'), 26)
  assert.equal(networkAddress('192.168.10.70', '255.255.255.192'), '192.168.10.64')
  assert.equal(usableHosts(26), 62)
  assert.equal(eui64('0011.2233.4455', '2001:db8:1:1::'), '2001:db8:1:1:211:22ff:fe33:4455')
  const problem = generateSubnetProblem('hosts')
  assert.equal(answersMatch(problem.answer, problem.answer), true)
})
