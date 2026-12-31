import type { LabCheck } from '../types'
import type { DeviceState } from './cli'
import { vlanAllowed } from './cli'
import { normalizeIface } from './ip'

function iface(device: DeviceState, name: string) {
  return device.interfaces[normalizeIface(name)]
}

export function evaluateCheck(device: DeviceState | undefined, check: LabCheck): boolean {
  if (!device) return false
  switch (check.kind) {
    case 'hostname':
      return device.hostname === check.value
    case 'iface-ip': {
      const i = iface(device, check.iface)
      return Boolean(i && i.ip === check.ip && i.mask === check.mask)
    }
    case 'iface-up': {
      const i = iface(device, check.iface)
      return Boolean(i && !i.shutdown && !i.errDisabled)
    }
    case 'iface-ipv6': {
      const i = iface(device, check.iface)
      return Boolean(i && i.ipv6.some((a) => a.toLowerCase() === check.address.toLowerCase()))
    }
    case 'vlan': {
      const name = device.vlans[check.id]
      if (!name) return false
      return check.name ? name.toLowerCase() === check.name.toLowerCase() : true
    }
    case 'access-vlan': {
      const i = iface(device, check.iface)
      return Boolean(i && i.accessVlan === check.vlan && (i.switchportMode === 'access' || i.switchportMode === 'dynamic'))
    }
    case 'voice-vlan': {
      const i = iface(device, check.iface)
      return Boolean(i && i.voiceVlan === check.vlan)
    }
    case 'trunk': {
      const i = iface(device, check.iface)
      if (!i || i.switchportMode !== 'trunk') return false
      return check.native === undefined ? true : i.nativeVlan === check.native
    }
    case 'svi': {
      const i = iface(device, `Vlan${check.vlan}`)
      return Boolean(i && i.ip === check.ip && i.mask === check.mask && !i.shutdown)
    }
    case 'static-route':
      return device.routes.some(
        (r) => r.prefix === check.prefix && r.mask === check.mask && r.nextHop === check.nextHop && (check.ad === undefined || r.ad === check.ad),
      )
    case 'default-route':
      return device.routes.some((r) => r.prefix === '0.0.0.0' && r.nextHop === check.nextHop)
    case 'ospf-network':
      return Boolean(
        device.ospf &&
          device.ospf.process === check.process &&
          device.ospf.networks.some((n) => n.network === check.network && n.wildcard === check.wildcard && n.area === check.area),
      )
    case 'ospf-rid':
      return Boolean(device.ospf && device.ospf.process === check.process && device.ospf.rid === check.rid)
    case 'acl-line': {
      const body = device.acls[check.acl] ?? []
      return body.some((line) => line.toLowerCase().includes(check.includes.toLowerCase()))
    }
    case 'acl-applied': {
      const i = iface(device, check.iface)
      if (!i) return false
      return check.direction === 'in' ? i.aclIn === check.acl : i.aclOut === check.acl
    }
    case 'nat-inside':
      return iface(device, check.iface)?.nat === 'inside'
    case 'nat-outside':
      return iface(device, check.iface)?.nat === 'outside'
    case 'nat-static':
      return device.natStatic.some((n) => n.inside === check.inside && n.outside === check.outside)
    case 'nat-pat':
      return device.natPat.some((n) => n.acl === check.acl && n.iface === normalizeIface(check.iface) && n.overload)
    case 'dhcp-pool': {
      const pool = device.dhcpPools[check.name]
      if (!pool) return false
      if (pool.network !== check.network || pool.mask !== check.mask) return false
      return check.gateway ? pool.gateway === check.gateway : true
    }
    case 'helper':
      return iface(device, check.iface)?.helper === check.ip
    case 'dhcp-client':
      return Boolean(iface(device, check.iface)?.dhcpClient)
    case 'ssh-ready':
      return Boolean(device.domain && device.rsa && device.users.length && device.vty.loginLocal && device.vty.transport.includes('ssh'))
    case 'local-user':
      return device.users.some((u) => u.username === check.username)
    case 'enable-secret':
      return device.enableSecret
    case 'port-security': {
      const i = iface(device, check.iface)
      if (!i?.portSecurity) return false
      return check.max === undefined ? true : i.portSecurityMax === check.max
    }
    case 'dhcp-snooping':
      return device.dhcpSnooping
    case 'dai':
      return device.daiVlans.includes(check.vlan)
    case 'ntp-server':
      return device.ntpServers.includes(check.ip)
    case 'channel': {
      const i = iface(device, check.iface)
      return Boolean(i && i.channelGroup === check.group)
    }
    case 'portfast':
      return Boolean(iface(device, check.iface)?.portfast)
    case 'bpduguard':
      return Boolean(iface(device, check.iface)?.bpduguard)
    case 'banner':
      return device.banner
    case 'saved':
      return device.saved
    case 'running-includes':
      return JSON.stringify(device).toLowerCase().includes(check.text.toLowerCase())
    case 'hsrp':
      return device.hsrp.some((group) => normalizeIface(group.iface) === normalizeIface(check.iface) && group.group === check.group && group.ip === check.ip && (check.priority === undefined || group.priority === check.priority))
    case 'nat-pool':
      return device.natPools.some((pool) => pool.name === check.name && pool.start === check.start && pool.end === check.end)
    case 'nat-pool-use':
      return device.natPat.some((item) => item.acl === check.acl && item.pool === check.pool)
    case 'stp-root':
      return device.stpRoots[check.vlan] === check.role
    case 'logging-host':
      return device.loggingHost === check.ip
    case 'snmp-community':
      return device.snmpCommunity === check.name
    case 'routed-port':
      return iface(device, check.iface)?.switchportMode === 'routed'
    case 'ntp-master':
      return device.ntpMaster
    case 'trunk-allowed': {
      const i = iface(device, check.iface)
      return Boolean(i && i.switchportMode === 'trunk' && vlanAllowed(i.allowedVlans, check.vlan))
    }
    case 'channel-mode': {
      const i = iface(device, check.iface)
      return Boolean(i && (i.channelMode ?? 'active') === check.mode)
    }
    case 'ipv6-routing':
      return device.ipv6Routing
    case 'ospf-passive': {
      const name = normalizeIface(check.iface)
      const passive = Boolean(device.ospf?.passive.includes(name))
      return passive === check.passive
    }
    case 'ospf-hello': {
      const i = iface(device, check.iface)
      return Boolean(i && i.ospfHello === check.hello && i.ospfDead === check.dead)
    }
    case 'iface-usable': {
      const i = iface(device, check.iface)
      return Boolean(i && !i.shutdown && !i.errDisabled)
    }
    case 'acl-first': {
      const body = device.acls[check.acl] ?? []
      return Boolean(body[0] && body[0].toLowerCase().includes(check.includes.toLowerCase()))
    }
    case 'no-nat':
      return !iface(device, check.iface)?.nat
  }
}
