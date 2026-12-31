import type { Lesson } from '../types'
import { cli, diagram, h, L, note, p, q, table, ul } from './kit'

export const domain3Lessons: Lesson[] = [
  L({
    id: 'routing-table', domain: 'connectivity', topics: ['3.1'], title: 'Reading a routing table', level: 'intermediate', minutes: 16,
    summary: 'Protocol codes, prefixes, masks, next hops, administrative distance, metrics, and the gateway of last resort.',
    objectives: ['Interpret show ip route output', 'Explain AD and metric', 'Identify the gateway of last resort'],
    blocks: [
      cli('R1# show ip route\nCodes: L - local, C - connected, S - static, O - OSPF\nGateway of last resort is 203.0.113.1 to network 0.0.0.0\nS*    0.0.0.0/0 [1/0] via 203.0.113.1\n      10.0.0.0/8 is variably subnetted\nC        10.1.1.0/30 is directly connected, GigabitEthernet0/0\nL        10.1.1.1/32 is directly connected, GigabitEthernet0/0\nO        10.2.2.0/24 [110/2] via 10.1.1.2, 00:12:01, GigabitEthernet0/0', 'Sample routing table'),
      table(['Field', 'Meaning'], [
        ['Code', 'How the route was learned: C, L, S, O, and others'],
        ['Prefix and mask', 'The destination network'],
        ['AD', 'Trustworthiness of the source; lower is preferred'],
        ['Metric', 'Cost inside one routing protocol'],
        ['Next hop', 'The neighbor that should receive the packet'],
        ['Outgoing interface', 'Where the router sends the frame'],
        ['Gateway of last resort', 'The next hop used when no more specific route matches'],
      ]),
      p('A local route, code L, is the /32 of the router’s own interface address. A connected route is the subnet on that interface. OSPF routes show [110/cost]. Static routes show [1/0].'),
      note('exam', 'Administrative distance chooses between sources. Metric chooses between paths from the same protocol.'),
    ],
    takeaways: ['Read code, prefix, AD, metric, and next hop.', 'S* is a candidate default.', 'Gateway of last resort is the default next hop.'],
    traps: [
      { trap: 'A lower metric always beats a lower AD.', reality: 'Longest prefix match is first. When prefixes are equal, lower AD wins, then lower metric.' },
      { trap: 'The L route is a remote network.', reality: 'L is the local interface host route.' },
    ],
    quiz: [
      q('d3-1', 'What does the O code mean?', ['Static', 'OSPF', 'Connected', 'EIGRP'], 1, 'O is OSPF.'),
      q('d3-2', 'In [110/2], what is 110?', ['Metric', 'Administrative distance', 'Prefix length', 'Hop count only'], 1, 'The first number is AD. OSPF AD is 110.'),
      q('d3-3', 'What is the gateway of last resort?', ['The root bridge', 'The next hop for the default route', 'The DHCP server', 'The native VLAN'], 1, 'It is the next hop used when no specific route matches.'),
    ],
  }),
  L({
    id: 'forwarding', domain: 'connectivity', topics: ['3.2'], title: 'How a router chooses a route', level: 'intermediate', minutes: 14,
    summary: 'Longest prefix match first, then administrative distance, then metric.',
    objectives: ['Apply longest prefix match', 'Use AD when prefixes are equal', 'Use metric when protocol and prefix are equal'],
    blocks: [
      p('A router compares the destination IP to every route. The winning route is the one with the longest prefix that matches. 10.1.1.0/24 beats 10.1.0.0/16 for destination 10.1.1.50, even if the /16 has a better AD. Only when two routes have the same prefix length does the router compare administrative distance. Only when AD is also equal does metric decide. If everything ties, the router may load-share.'),
      diagram('packet-path', 'The router selects the most specific matching route, then forwards to the next hop.'),
      table(['Source', 'Default AD'], [
        ['Connected', '0'],
        ['Static', '1'],
        ['eBGP', '20'],
        ['EIGRP internal', '90'],
        ['OSPF', '110'],
        ['RIP', '120'],
      ]),
      note('exam', 'Longest match is first. A /32 host route beats a /24 for that one address.'),
    ],
    takeaways: ['Longest prefix match wins.', 'Then lowest AD.', 'Then lowest metric.'],
    traps: [
      { trap: 'OSPF always beats a static route.', reality: 'A static route to the same prefix has AD 1 and beats OSPF AD 110.' },
      { trap: 'The router uses the first route in the table.', reality: 'It uses the longest matching prefix.' },
    ],
    quiz: [
      q('d3-4', 'Destination 10.1.1.8 matches 10.1.1.0/24 and 10.1.0.0/16. Which route is used?', ['The /16', 'The /24', 'The default route', 'Both equally'], 1, 'Longest prefix match selects /24.'),
      q('d3-5', 'Two routes to 10.2.2.0/24 exist: static AD 1 and OSPF AD 110. Which is installed?', ['OSPF', 'Static', 'Both with equal cost', 'Neither'], 1, 'Lower AD wins when prefix length is equal.'),
      q('d3-6', 'When do metrics decide the route?', ['Always first', 'When prefix length and AD are equal', 'Only for connected routes', 'Only for default routes'], 1, 'Metric is the third tiebreaker.'),
    ],
  }),
  L({
    id: 'static-routing', domain: 'connectivity', topics: ['3.3'], title: 'IPv4 and IPv6 static routing', level: 'intermediate', minutes: 18,
    summary: 'Default, network, host, and floating static routes on IPv4 and IPv6.',
    objectives: ['Configure each static route type', 'Use a higher AD for a floating backup', 'Verify with show ip route and show ipv6 route'],
    blocks: [
      cli('R1(config)# ip route 10.20.0.0 255.255.0.0 10.1.1.2\nR1(config)# ip route 10.20.30.40 255.255.255.255 10.1.1.2\nR1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1\nR1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.9 10\nR1(config)# ipv6 route 2001:db8:20::/64 2001:db8:12::2\nR1(config)# ipv6 route ::/0 2001:db8:12::2', 'Static route types'),
      ul([
        'Network route: a prefix such as 10.20.0.0/16.',
        'Host route: a /32 or IPv6 /128 for one address.',
        'Default route: 0.0.0.0/0 or ::/0, used when nothing more specific matches.',
        'Floating static: the same prefix with a higher AD, installed only if the primary route disappears.',
      ]),
      p('A next-hop address must be reachable. On point-to-point links you may also specify the exit interface. For IPv6, a link-local next hop requires the exit interface because link-local addresses are not unique across links.'),
      note('exam', 'A floating static uses a higher administrative distance than the primary route. AD 10 is a common backup for a static default.'),
    ],
    takeaways: ['Static routes are precise and do not adapt by themselves.', 'Floating statics are backups.', 'IPv6 default is ::/0.'],
    traps: [
      { trap: 'A floating static is installed at the same time as the primary route.', reality: 'It stays out of the table until the better route is gone.' },
      { trap: 'ip route 0.0.0.0 0.0.0.0 is a host route.', reality: 'It is the default route.' },
    ],
    quiz: [
      q('d3-7', 'Which command creates an IPv4 default route via 203.0.113.1?', ['ip route 0.0.0.0 0.0.0.0 203.0.113.1', 'ip default-network 203.0.113.1', 'ip route 203.0.113.1 255.255.255.255', 'default-router 203.0.113.1'], 0, 'The quad-zero route is the IPv4 default.'),
      q('d3-8', 'What makes a static route floating?', ['A lower metric', 'A higher administrative distance', 'A /32 mask', 'OSPF process 1'], 1, 'Higher AD keeps it as a backup.'),
      q('d3-9', 'Which IPv6 prefix is the default route?', ['::1/128', '::/0', 'fe80::/10', 'ff00::/8'], 1, '::/0 is the IPv6 default route.'),
    ],
    labId: 'lab-static',
  }),
  L({
    id: 'ospf', domain: 'connectivity', topics: ['3.4'], title: 'Single-area OSPFv2', level: 'advanced', minutes: 22,
    summary: 'Neighbors, router ID, point-to-point links, and DR/BDR election on broadcast networks.',
    objectives: ['Configure single-area OSPFv2', 'Explain neighbor requirements', 'Describe DR/BDR election and router ID selection'],
    blocks: [
      diagram('ospf-dr', 'On a multiaccess segment, OSPF elects a DR and BDR so routers do not form a full mesh of adjacencies.'),
      p('OSPF is a link-state IGP. Routers in the same area flood LSAs and build the same topology database. Neighbors must match area, subnet, hello and dead timers, authentication if used, and stub flags. On broadcast and point-to-point links the default hello is 10 seconds and the dead interval is 40 seconds. The process ID is local. The router ID is the highest loopback, or the highest active interface IP, unless you set router-id manually. A new RID takes effect after the process is cleared or the router reloads.'),
      p('A neighbor starts in Down, hears a hello and moves to Init, then 2-Way once both routers see each other. On a broadcast segment, DROther routers stay 2-Way with each other. The DR and BDR continue through ExStart, Exchange, and Loading, and finish in Full when the databases match.'),
      cli('R1(config)# router ospf 1\nR1(config-router)# router-id 1.1.1.1\nR1(config-router)# network 10.1.1.0 0.0.0.3 area 0\nR1(config-router)# network 192.168.10.0 0.0.0.255 area 0\nR1(config-router)# passive-interface gi0/1\nR1# show ip ospf neighbor\nR1# show ip route ospf\nR1# show ip protocols', 'Single-area OSPF'),
      h('Network types'),
      ul([
        'Point-to-point: two routers, no DR/BDR, adjacency forms directly.',
        'Broadcast: Ethernet multiaccess. Highest priority wins DR, then highest RID. Priority 0 means the router cannot be DR or BDR. Default priority is 1.',
      ]),
      p('The wildcard mask is the inverse of the subnet mask. 255.255.255.252 becomes 0.0.0.3. Passive interfaces still advertise the subnet but do not send hellos.'),
      note('exam', 'OSPF cost on Cisco is reference bandwidth divided by interface bandwidth. A faster link has a lower cost.'),
    ],
    takeaways: ['Match area, timers, and subnet to form neighbors.', 'DR/BDR appear on broadcast networks.', 'Set router-id explicitly in labs.'],
    traps: [
      { trap: 'The OSPF process ID must match on both routers.', reality: 'Process ID is locally significant. Area and hello parameters must match.' },
      { trap: 'A router with priority 0 becomes DR if it has the highest RID.', reality: 'Priority 0 cannot become DR or BDR.' },
    ],
    quiz: [
      q('d3-10', 'Which wildcard matches 255.255.255.0?', ['0.0.0.255', '255.255.255.0', '0.0.0.3', '255.0.0.0'], 0, 'Wildcard is the inverse of the mask.'),
      q('d3-11', 'On a broadcast network, who becomes DR if priorities are equal?', ['Lowest RID', 'Highest RID', 'Lowest IP on the segment only if RID is ignored', 'The first router to boot always'], 1, 'Highest priority wins; if tied, highest RID wins.'),
      q('d3-12', 'What is the default OSPF administrative distance?', ['90', '110', '120', '1'], 1, 'OSPF AD is 110.'),
    ],
    labId: 'lab-ospf',
  }),
  L({
    id: 'fhrp', domain: 'connectivity', topics: ['3.5'], title: 'First-hop redundancy: HSRP and VRRP', level: 'advanced', minutes: 14,
    summary: 'Why hosts need a virtual gateway and how HSRP and VRRP provide one.',
    objectives: ['Explain the purpose of an FHRP', 'Compare HSRP and VRRP', 'Interpret active/standby and master/backup roles'],
    blocks: [
      p('Hosts usually have one default gateway. If that router fails, the LAN is isolated even when a second router is present. An FHRP gives the hosts a virtual IP and a virtual MAC. HSRP version 1 uses virtual MAC 0000.0c07.acXX, where XX is the group number in hex. One router is active or master and answers for the virtual address. The other listens and takes over if the active router fails.'),
      cli('R1(config)# interface gi0/0\nR1(config-if)# standby 1 ip 192.168.10.1\nR1(config-if)# standby 1 priority 110\nR1(config-if)# standby 1 preempt\nR1# show standby brief\nInterface   Grp  Pri P State    Active          Standby         Virtual IP\nGi0/0       1    110 P Active   local           192.168.10.3    192.168.10.1', 'HSRP verification'),
      table(['Feature', 'HSRP', 'VRRP'], [
        ['Standard', 'Cisco', 'Open standard'],
        ['Roles', 'Active and standby', 'Master and backup'],
        ['Virtual IP', 'Must be different from the router IPs', 'Can be the same as a real router IP'],
        ['Multicast', '224.0.0.2 or 224.0.0.102', '224.0.0.18'],
        ['Default priority', '100; higher wins', '100; higher wins'],
      ]),
      p('Configure the virtual IP on the LAN interface. Priority 110 beats the default 100. Preempt lets a recovered higher-priority router reclaim the active role. Without preempt, the current active router keeps the role. Tracking can lower priority if an uplink fails.'),
      note('exam', 'Hosts use the virtual IP as the default gateway, not the physical router address.'),
    ],
    takeaways: ['FHRP protects the default gateway.', 'HSRP uses active/standby.', 'VRRP uses master/backup and is standards-based.'],
    traps: [
      { trap: 'Hosts should point to both physical router IPs.', reality: 'Hosts point to the virtual IP.' },
      { trap: 'HSRP and VRRP are routing protocols that replace OSPF.', reality: 'They provide gateway redundancy, not a full routing protocol.' },
    ],
    quiz: [
      q('d3-13', 'What address do hosts use as the gateway in an HSRP design?', ['The active router physical IP only', 'The virtual IP', 'The standby router IP', 'The OSPF RID'], 1, 'Hosts use the virtual gateway address.'),
      q('d3-14', 'Which FHRP is an open standard?', ['HSRP', 'VRRP', 'GLBP only', 'PAgP'], 1, 'VRRP is the standards-based FHRP on the CCNA blueprint.'),
      q('d3-15', 'What does preempt do?', ['Disables the virtual IP', 'Lets a higher-priority router reclaim the active role', 'Changes the OSPF area', 'Encrypts HSRP'], 1, 'Preempt allows failback to the preferred router.'),
    ],
  }),
]
