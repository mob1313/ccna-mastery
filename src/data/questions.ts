import type { DomainId, ExamQuestion, QuestionDifficulty } from '../types'
import { lessons } from './lessons'
import { extraQuestions } from './questions-extra'
import { distractorReasons } from './distractors'

const fromLessons: ExamQuestion[] = lessons.flatMap((lesson) =>
  lesson.quiz.map((item) => ({
    id: item.id,
    domain: lesson.domain === 'bridge' ? 'automation' : lesson.domain,
    topic: lesson.topics[0] ?? lesson.id,
    kind: item.multi ? 'multi' : 'single',
    prompt: item.prompt,
    choices: item.choices,
    answer: item.answer,
    explain: item.explain,
  })),
)

const extras: ExamQuestion[] = [
  { id: 'x1', domain: 'fundamentals', topic: '1.6', kind: 'single', prompt: 'What is the network address of 172.16.35.200/27?', choices: ['172.16.35.192', '172.16.35.200', '172.16.35.224', '172.16.35.128'], answer: 0, explain: '/27 block size is 32. 200 falls in 192-223, so the network is 172.16.35.192.' },
  { id: 'x2', domain: 'fundamentals', topic: '1.6', kind: 'single', prompt: 'How many usable hosts are in 10.0.0.0/22?', choices: ['510', '1022', '1024', '2046'], answer: 1, explain: 'A /22 has 10 host bits: 1024 addresses, 1022 usable.' },
  { id: 'x3', domain: 'fundamentals', topic: '1.9', kind: 'single', prompt: 'Which address is an IPv6 unique local address?', choices: ['2001:db8::1', 'fe80::1', 'fd12:3456:789a::1', 'ff02::1'], answer: 2, explain: 'Unique local addresses use fd00::/8 in practice, inside fc00::/7.' },
  { id: 'x4', domain: 'access', topic: '2.5', kind: 'multi', prompt: 'Which two features are recommended on a host access port? Choose two.', choices: ['PortFast', 'BPDU Guard', 'Root Guard on every PC port', 'LACP passive'], answer: [0, 1], explain: 'PortFast and BPDU Guard are the standard access-edge pair.' },
  { id: 'x5', domain: 'access', topic: '2.2', kind: 'single', prompt: 'Two switches form a trunk, but CDP reports a native VLAN mismatch. What is the risk?', choices: ['OSPF will not form', 'Untagged traffic can leak between VLANs', 'PoE is disabled', 'The switches lose their hostnames'], answer: 1, explain: 'Native VLAN frames are untagged, so a mismatch can place them in the wrong VLAN.' },
  { id: 'x6', domain: 'connectivity', topic: '3.2', kind: 'single', prompt: 'A router has 10.1.1.0/24 via OSPF and 10.1.1.0/25 via a static route. Which route is used for 10.1.1.20?', choices: ['The OSPF /24', 'The static /25', 'Both equally', 'The default route'], answer: 1, explain: 'Longest prefix match selects /25 for an address inside that half of the /24.' },
  { id: 'x7', domain: 'connectivity', topic: '3.4', kind: 'single', prompt: 'Which OSPF state means the routers have exchanged LSDBs and are fully adjacent?', choices: ['Init', '2-Way', 'ExStart', 'Full'], answer: 3, explain: 'Full means the databases are synchronized.' },
  { id: 'x8', domain: 'services', topic: '4.1', kind: 'single', prompt: 'Which NAT term describes the public address that represents an inside host?', choices: ['Inside local', 'Inside global', 'Outside local', 'Outside global'], answer: 1, explain: 'Inside global is the translated public address of the inside host.' },
  { id: 'x9', domain: 'services', topic: '4.6', kind: 'single', prompt: 'A client broadcasts DHCP Discover on a remote subnet. What must the local router have?', choices: ['A standard ACL', 'ip helper-address', 'NAT overload', 'PortFast'], answer: 1, explain: 'The helper address relays the broadcast to the DHCP server.' },
  { id: 'x10', domain: 'security', topic: '5.6', kind: 'single', prompt: 'Which wildcard matches only host 10.1.1.8?', choices: ['0.0.0.0', '0.0.0.255', '255.255.255.255', '0.0.0.7'], answer: 0, explain: 'A host match uses wildcard 0.0.0.0.' },
  { id: 'x11', domain: 'security', topic: '5.7', kind: 'single', prompt: 'Which feature builds the binding table that DAI uses for dynamic hosts?', choices: ['PortFast', 'DHCP snooping', 'LLDP', 'NAT'], answer: 1, explain: 'DAI uses DHCP snooping bindings.' },
  { id: 'x12', domain: 'automation', topic: '6.7', kind: 'single', prompt: 'Which JSON snippet is valid?', choices: ["{'a': 1}", '{"a": 1,}', '{"a": 1}', '{a: 1}'], answer: 2, explain: 'JSON requires double quotes and no trailing comma.' },
  { id: 'x13', domain: 'fundamentals', topic: '1.5', kind: 'order', prompt: 'Order the TCP connection setup.', orderItems: ['SYN', 'SYN-ACK', 'ACK'], orderAnswer: [0, 1, 2], explain: 'TCP starts with SYN, then SYN-ACK, then ACK.' },
  { id: 'x14', domain: 'services', topic: '4.3', kind: 'order', prompt: 'Order the DHCP DORA process.', orderItems: ['Discover', 'Offer', 'Request', 'Acknowledge'], orderAnswer: [0, 1, 2, 3], explain: 'DHCP uses Discover, Offer, Request, Acknowledge.' },
  { id: 'x15', domain: 'fundamentals', topic: 'prep', kind: 'order', prompt: 'Order these PDUs from highest layer to lowest.', orderItems: ['Data', 'Segment', 'Packet', 'Frame'], orderAnswer: [0, 1, 2, 3], explain: 'Application data, transport segment, network packet, data-link frame.' },
  { id: 'x16', domain: 'connectivity', topic: '3.1', kind: 'match', prompt: 'Match each route code to its meaning.', matchLeft: ['C', 'S', 'O', 'L'], matchRight: ['OSPF', 'Local interface host route', 'Connected', 'Static'], matchAnswer: [2, 3, 0, 1], explain: 'C connected, S static, O OSPF, L local.' },
  { id: 'x17', domain: 'security', topic: '5.8', kind: 'match', prompt: 'Match each AAA function to its question.', matchLeft: ['Authentication', 'Authorization', 'Accounting'], matchRight: ['What did you do?', 'Who are you?', 'What may you do?'], matchAnswer: [1, 2, 0], explain: 'Authentication is identity, authorization is permission, accounting is the record.' },
  { id: 'x18', domain: 'automation', topic: '6.5', kind: 'match', prompt: 'Match each CRUD action to the HTTP verb.', matchLeft: ['Create', 'Read', 'Update', 'Delete'], matchRight: ['GET', 'DELETE', 'POST', 'PUT/PATCH'], matchAnswer: [2, 0, 3, 1], explain: 'POST create, GET read, PUT/PATCH update, DELETE delete.' },
  { id: 'x19', domain: 'access', topic: '2.1', kind: 'simlet', prompt: 'Refer to the exhibit. Which command placed Gi0/2 in the SALES VLAN?', exhibit: 'SW1# show vlan brief\nVLAN Name     Status    Ports\n1    default  active    Gi0/1\n10   SALES    active    Gi0/2, Gi0/3\n20   VOICE    active', choices: ['switchport access vlan 10', 'switchport mode trunk', 'vlan 20', 'ip address 10.0.0.1'], answer: 0, explain: 'Gi0/2 appears in VLAN 10 SALES, which is the result of switchport access vlan 10.' },
  { id: 'x20', domain: 'connectivity', topic: '3.3', kind: 'simlet', prompt: 'Refer to the exhibit. Which route is the gateway of last resort?', exhibit: 'Gateway of last resort is 203.0.113.1 to network 0.0.0.0\nS* 0.0.0.0/0 [1/0] via 203.0.113.1\nO  10.2.2.0/24 [110/2] via 10.1.1.2', choices: ['10.1.1.2', '203.0.113.1', '10.2.2.0', 'The OSPF RID'], answer: 1, explain: 'The gateway of last resort is the default-route next hop, 203.0.113.1.' },
  { id: 'x21', domain: 'fundamentals', topic: '1.4', kind: 'simlet', prompt: 'Refer to the exhibit. What is the most likely problem?', exhibit: 'GigabitEthernet0/1 is up, line protocol is up\n  Half-duplex, 100Mb/s\n  184 late collisions', choices: ['Missing default route', 'Duplex mismatch or half-duplex issue', 'Wrong OSPF area', 'DNS failure'], answer: 1, explain: 'Late collisions on a half-duplex port point to a duplex problem.' },
  { id: 'x22', domain: 'services', topic: '4.5', kind: 'single', prompt: 'Which syslog level is debugging?', choices: ['0', '3', '5', '7'], answer: 3, explain: 'Debugging is severity 7.' },
  { id: 'x23', domain: 'access', topic: '2.4', kind: 'single', prompt: 'Which LACP modes form an EtherChannel?', choices: ['passive/passive', 'on/active', 'active/passive', 'auto/desirable only'], answer: 2, explain: 'LACP active/passive forms a channel. passive/passive does not.' },
  { id: 'x25', domain: 'security', topic: '5.5', kind: 'single', prompt: 'Which VPN type is used by a remote employee laptop?', choices: ['Site-to-site', 'Remote access', 'Native VLAN', 'EtherChannel'], answer: 1, explain: 'Remote-access VPNs connect a user device to the network.' },
  { id: 'x26', domain: 'automation', topic: '6.3', kind: 'single', prompt: 'Which API direction is used by a controller to program network devices?', choices: ['Northbound', 'Southbound', 'Eastbound DNS', 'Console only'], answer: 1, explain: 'Southbound APIs face the devices.' },
  { id: 'x27', domain: 'connectivity', topic: '3.5', kind: 'single', prompt: 'Which address do hosts configure as the default gateway in an HSRP group?', choices: ['The active router physical IP', 'The virtual IP', 'The standby router IP', 'The HSRP multicast address'], answer: 1, explain: 'Hosts use the virtual IP.' },
  { id: 'x28', domain: 'services', topic: '4.8', kind: 'multi', prompt: 'Which two items are required before SSH can work? Choose two.', choices: ['A domain name', 'RSA keys', 'OSPF', 'A voice VLAN'], answer: [0, 1], explain: 'SSH needs a domain name and RSA keys, plus VTY configuration.' },
  { id: 'x30', domain: 'access', topic: '2.8', kind: 'single', prompt: 'Which management protocol sends credentials in cleartext?', choices: ['SSH', 'HTTPS', 'Telnet', 'SNMPv3'], answer: 2, explain: 'Telnet is cleartext.' },
  { id: 'x31', domain: 'fundamentals', topic: '1.6', kind: 'multi', prompt: 'Which two addresses are usable hosts in 192.168.10.64/26? Choose two.', choices: ['192.168.10.64', '192.168.10.65', '192.168.10.126', '192.168.10.127'], answer: [1, 2], explain: 'The /26 block is 64-127. .64 is the network and .127 is the broadcast.' },
  { id: 'x32', domain: 'fundamentals', topic: '1.8', kind: 'multi', prompt: 'Which two statements about IPv6 are true? Choose two.', choices: ['IPv6 uses broadcast for neighbor discovery', 'Link-local addresses use fe80::/10', 'IPv6 has no broadcast', 'Every interface must use EUI-64'], answer: [1, 2], explain: 'Link-local is fe80::/10, and IPv6 replaces broadcast with multicast.' },
  { id: 'x33', domain: 'fundamentals', topic: '1.5', kind: 'multi', prompt: 'Which two traits belong to TCP? Choose two.', choices: ['Connection-oriented', 'Best-effort delivery only', 'Ordered delivery', 'No acknowledgements'], answer: [0, 2], explain: 'TCP sets up a connection and delivers bytes in order with acknowledgements.' },
  { id: 'x34', domain: 'access', topic: '2.1', kind: 'multi', prompt: 'Which two commands are required to place an access port in VLAN 30? Choose two.', choices: ['switchport mode access', 'switchport mode trunk', 'switchport access vlan 30', 'switchport trunk native vlan 30'], answer: [0, 2], explain: 'An access port needs access mode and an access VLAN assignment.' },
  { id: 'x35', domain: 'access', topic: '2.4', kind: 'multi', prompt: 'Which two LACP mode pairs form an EtherChannel? Choose two.', choices: ['active/active', 'passive/passive', 'active/passive', 'on/passive'], answer: [0, 2], explain: 'At least one side must be active. passive/passive never negotiates.' },
  { id: 'x36', domain: 'access', topic: '2.5', kind: 'multi', prompt: 'Which two values make up a bridge ID? Choose two.', choices: ['Bridge priority', 'OSPF router ID', 'Base MAC address', 'Root path cost'], answer: [0, 2], explain: 'Bridge ID is priority plus the switch MAC address.' },
  { id: 'x37', domain: 'connectivity', topic: '3.4', kind: 'multi', prompt: 'Which two conditions must match for OSPF neighbors to form? Choose two.', choices: ['Process ID', 'Area ID', 'Hello and dead timers', 'Hostname'], answer: [1, 2], explain: 'Area and timers must match. The process ID is locally significant.' },
  { id: 'x38', domain: 'connectivity', topic: '3.3', kind: 'multi', prompt: 'Which two are valid IPv4 static route types? Choose two.', choices: ['Network route', 'Floating static', 'Native VLAN route', 'Root port route'], answer: [0, 1], explain: 'Static routes include network, host, default, and floating backups.' },
  { id: 'x39', domain: 'connectivity', topic: '3.5', kind: 'multi', prompt: 'Which two statements about HSRP are true? Choose two.', choices: ['Hosts use the virtual IP as the gateway', 'HSRP is an open standard', 'The higher priority router becomes active', 'HSRP replaces OSPF'], answer: [0, 2], explain: 'Hosts use the virtual IP, and higher priority wins the active role. VRRP is the open standard.' },
  { id: 'x40', domain: 'services', topic: '4.1', kind: 'multi', prompt: 'Which two commands are part of inside-source PAT to an outside interface? Choose two.', choices: ['ip nat inside', 'ip nat outside', 'switchport mode trunk', 'standby 1 ip'], answer: [0, 1], explain: 'PAT needs inside and outside interface roles, plus a translation rule.' },
  { id: 'x41', domain: 'services', topic: '4.8', kind: 'multi', prompt: 'Which two steps are required for SSH on a Cisco device? Choose two.', choices: ['ip domain-name', 'crypto key generate rsa', 'ip helper-address', 'spanning-tree portfast'], answer: [0, 1], explain: 'SSH needs a domain name and RSA keys before VTY lines can use it.' },
  { id: 'x42', domain: 'security', topic: '5.6', kind: 'multi', prompt: 'Which two ACL behaviors are always true on Cisco IOS? Choose two.', choices: ['Every ACL ends with an implicit deny', 'Standard ACLs match source and destination', 'Extended ACLs can match protocol and ports', 'ACLs are processed from the bottom up'], answer: [0, 2], explain: 'ACLs are top-down and end with implicit deny. Extended ACLs can match ports.' },
  { id: 'x43', domain: 'security', topic: '5.7', kind: 'multi', prompt: 'Which two features help stop a rogue DHCP server? Choose two.', choices: ['DHCP snooping', 'PortFast on every uplink', 'Trusted ports toward the real server', 'NAT overload'], answer: [0, 2], explain: 'Snooping drops server messages on untrusted ports. The real server path is trusted.' },
  { id: 'x44', domain: 'automation', topic: '6.6', kind: 'multi', prompt: 'Which two tools are configuration-management or infrastructure-as-code tools on the CCNA blueprint? Choose two.', choices: ['Ansible', 'OSPF', 'Terraform', 'HSRP'], answer: [0, 2], explain: 'Ansible and Terraform are automation tools. OSPF and HSRP are network protocols.' },
  { id: 'x45', domain: 'automation', topic: '6.3', kind: 'multi', prompt: 'Which two planes are part of a typical SDN model? Choose two.', choices: ['Control plane', 'Native VLAN plane', 'Data plane', 'Collision plane'], answer: [0, 2], explain: 'SDN separates control, data, and often management or application planes.' },
  { id: 'x46', domain: 'fundamentals', topic: '1.1', kind: 'order', prompt: 'Order these devices from the access edge toward the core in a three-tier campus.', orderItems: ['Access switch', 'Distribution switch', 'Core switch'], orderAnswer: [0, 1, 2], explain: 'Endpoints connect to access, access uplinks to distribution, and distribution uplinks to core.' },
  { id: 'x47', domain: 'access', topic: '2.5', kind: 'order', prompt: 'Order classic spanning-tree port states from first to last after a port comes up.', orderItems: ['Blocking', 'Listening', 'Learning', 'Forwarding'], orderAnswer: [0, 1, 2, 3], explain: 'A classic STP port moves Blocking, Listening, Learning, then Forwarding.' },
  { id: 'x48', domain: 'connectivity', topic: '3.4', kind: 'order', prompt: 'Order these OSPF neighbor states from earliest to fully adjacent.', orderItems: ['Init', '2-Way', 'ExStart', 'Full'], orderAnswer: [0, 1, 2, 3], explain: 'After Init and 2-Way, routers enter ExStart and eventually reach Full.' },
  { id: 'x49', domain: 'security', topic: '5.6', kind: 'order', prompt: 'Order ACL processing for a packet.', orderItems: ['Compare with the first ACE', 'Continue to the next ACE if no match', 'Apply the first matching action', 'Drop if no ACE matches'], orderAnswer: [0, 1, 2, 3], explain: 'ACLs are checked top to bottom. The first match wins, and no match means implicit deny.' },
  { id: 'x50', domain: 'services', topic: '4.8', kind: 'order', prompt: 'Order the minimum SSH setup steps.', orderItems: ['Set a hostname and domain name', 'Generate RSA keys', 'Create a local user', 'Allow SSH on the VTY lines'], orderAnswer: [0, 1, 2, 3], explain: 'Keys need a hostname and domain. Then create a user and restrict VTY transport to SSH.' },
  { id: 'x51', domain: 'fundamentals', topic: '1.13', kind: 'match', prompt: 'Match each switch action to the frame condition.', matchLeft: ['Known unicast', 'Unknown unicast', 'Broadcast'], matchRight: ['Flood within the VLAN', 'Forward out the learned port', 'Flood to all other ports in the VLAN'], matchAnswer: [1, 0, 2], explain: 'Known unicasts are forwarded. Unknown unicasts and broadcasts are flooded in the VLAN.' },
  { id: 'x52', domain: 'access', topic: '2.5', kind: 'match', prompt: 'Match each STP role to its meaning.', matchLeft: ['Root port', 'Designated port', 'Alternate port'], matchRight: ['Forwarding port on a segment', 'Backup path that does not forward', 'Best path toward the root bridge'], matchAnswer: [2, 0, 1], explain: 'Root port faces the root. Designated port forwards on a segment. Alternate is a blocked backup.' },
  { id: 'x53', domain: 'services', topic: '4.5', kind: 'match', prompt: 'Match each syslog severity to its level number.', matchLeft: ['Emergency', 'Error', 'Informational', 'Debugging'], matchRight: ['6', '0', '7', '3'], matchAnswer: [1, 3, 0, 2], explain: 'Emergency is 0, error is 3, informational is 6, and debugging is 7.' },
  { id: 'x54', domain: 'security', topic: '5.6', kind: 'match', prompt: 'Match each ACL type to its usual placement.', matchLeft: ['Standard ACL', 'Extended ACL'], matchRight: ['Close to the source', 'Close to the destination'], matchAnswer: [1, 0], explain: 'Standard ACLs go near the destination. Extended ACLs go near the source.' },
  { id: 'x55', domain: 'automation', topic: '6.7', kind: 'match', prompt: 'Match each JSON value to its notation.', matchLeft: ['Object', 'Array', 'String'], matchRight: ['Square brackets', 'Double quotes', 'Curly braces'], matchAnswer: [2, 0, 1], explain: 'Objects use braces, arrays use brackets, and strings use double quotes.' },
  { id: 'x56', domain: 'access', topic: '2.2', kind: 'simlet', prompt: 'Refer to the exhibit. Which statement is true?', exhibit: 'SW1# show interfaces trunk\nPort   Mode   Encapsulation  Status     Native vlan\nGi0/1  on     802.1q         trunking   99', choices: ['Gi0/1 is an access port in VLAN 99', 'Gi0/1 is a trunk with native VLAN 99', 'Gi0/1 is down', 'Gi0/1 uses ISL'], answer: 1, explain: 'The trunk table shows Gi0/1 trunking with 802.1Q and native VLAN 99.' },
  { id: 'x57', domain: 'connectivity', topic: '3.4', kind: 'simlet', prompt: 'Refer to the exhibit. What is the OSPF neighbor state?', exhibit: 'Neighbor ID  Pri  State      Dead Time  Address     Interface\n2.2.2.2        1  FULL/DR    00:00:35   10.1.1.2    GigabitEthernet0/0', choices: ['The neighbor is down', 'The adjacency is full and the neighbor is DR', 'The local router is DR', 'OSPF is not configured'], answer: 1, explain: 'FULL/DR means the adjacency is complete and the neighbor is the designated router.' },
  { id: 'x58', domain: 'services', topic: '4.1', kind: 'simlet', prompt: 'Refer to the exhibit. What kind of translation is this?', exhibit: 'Pro  Inside global     Inside local      Outside local     Outside global\ntcp  203.0.113.5:1025  192.168.10.10:1025 198.51.100.8:80   198.51.100.8:80\ntcp  203.0.113.5:1026  192.168.10.11:1026 198.51.100.8:80   198.51.100.8:80', choices: ['Static one-to-one NAT only', 'PAT overload sharing one inside global address', 'No translation occurred', 'A default route'], answer: 1, explain: 'Two inside hosts share 203.0.113.5 with different ports, which is PAT.' },
  { id: 'x59', domain: 'security', topic: '5.6', kind: 'simlet', prompt: 'Refer to the exhibit. What happens to traffic from 10.1.1.8 to any destination?', exhibit: 'Standard IP access list 10\n    10 permit 10.1.1.0 0.0.0.255\n    20 deny any', choices: ['It is permitted by line 10', 'It is denied by line 20', 'It is denied by the implicit deny only', 'The ACL is ignored'], answer: 0, explain: '10.1.1.8 matches 10.1.1.0/24, so line 10 permits it.' },
  { id: 'x60', domain: 'fundamentals', topic: '1.10', kind: 'simlet', prompt: 'Refer to the exhibit. What should the host use to reach a remote network?', exhibit: 'IPv4 Address. . . . . . . . . . . : 192.168.10.50\nSubnet Mask . . . . . . . . . . . : 255.255.255.0\nDefault Gateway . . . . . . . . . : 192.168.10.1', choices: ['192.168.10.50', '255.255.255.0', '192.168.10.1', 'The subnet mask only'], answer: 2, explain: 'Remote destinations are sent to the default gateway, 192.168.10.1.' },
  { id: 'x61', domain: 'access', topic: '2.4', kind: 'simlet', prompt: 'Refer to the exhibit. Is the EtherChannel usable?', exhibit: 'Group  Port-channel  Protocol  Ports\n1      Po1(SU)       LACP      Gi0/1(P) Gi0/2(P)', choices: ['No, the ports are suspended', 'Yes, Po1 is in use and both ports are bundled', 'No, LACP is disabled', 'Yes, but only Gi0/1 is active'], answer: 1, explain: 'SU means the Layer 2 port-channel is in use, and P means each port is bundled.' },
  { id: 'x62', domain: 'services', topic: '4.6', kind: 'simlet', prompt: 'Refer to the exhibit. Why can the remote client still get an address?', exhibit: 'interface GigabitEthernet0/0\n ip address 192.168.20.1 255.255.255.0\n ip helper-address 10.1.1.10', choices: ['The router is the DHCP server', 'The helper address relays DHCP to 10.1.1.10', 'NAT is translating DHCP', 'The client uses APIPA'], answer: 1, explain: 'ip helper-address forwards the client broadcast to the DHCP server at 10.1.1.10.' },
  { id: 'x63', domain: 'security', topic: '5.7', kind: 'simlet', prompt: 'Refer to the exhibit. What happens if a second MAC appears on Gi0/5?', exhibit: 'interface GigabitEthernet0/5\n switchport mode access\n switchport port-security\n switchport port-security maximum 1', choices: ['The port stays up and learns both MACs', 'The default violation action err-disables the port', 'OSPF reconverges', 'The VLAN is deleted'], answer: 1, explain: 'With maximum 1 and the default shutdown violation, a second MAC err-disables the port.' },
  { id: 'x64', domain: 'fundamentals', topic: '1.1', kind: 'multi', prompt: 'Which two devices can route between IP subnets? Choose two.', choices: ['Layer 2 switch only', 'Router', 'Layer 3 switch with ip routing', 'Hub'], answer: [1, 2], explain: 'Routers and multilayer switches forward between subnets.' },
  { id: 'x65', domain: 'fundamentals', topic: '1.9', kind: 'multi', prompt: 'Which two IPv6 address types are unicast? Choose two.', choices: ['Global unicast', 'Multicast', 'Link-local', 'Broadcast'], answer: [0, 2], explain: 'Global unicast and link-local are unicast. IPv6 has no broadcast.' },
  { id: 'x67', domain: 'access', topic: '2.2', kind: 'multi', prompt: 'Which two facts about an 802.1Q native VLAN are true? Choose two.', choices: ['Its frames are untagged', 'It must match on both trunk ends', 'It is always VLAN 10', 'It disables CDP'], answer: [0, 1], explain: 'Native VLAN frames are untagged, and a mismatch can leak traffic.' },
  { id: 'x68', domain: 'connectivity', topic: '3.1', kind: 'multi', prompt: 'Which two fields appear in [110/2] for an OSPF route? Choose two.', choices: ['Administrative distance', 'Metric', 'Prefix length', 'VLAN ID'], answer: [0, 1], explain: 'The first number is AD and the second is the OSPF metric.' },
  { id: 'x69', domain: 'services', topic: '4.1', kind: 'multi', prompt: 'Which two NAT methods are named by inside source NAT on the CCNA blueprint? Choose two.', choices: ['Static NAT', 'Dynamic pool', 'Native VLAN translation', 'PortFast overload'], answer: [0, 1], explain: 'The blueprint asks for static NAT and pools. PAT is overload using ports.' },
  { id: 'x70', domain: 'services', topic: '4.7', kind: 'multi', prompt: 'Which two QoS actions change how excess traffic is handled? Choose two.', choices: ['Policing', 'Shaping', 'CDP', 'Native VLAN'], answer: [0, 1], explain: 'Policing drops or remarks. Shaping buffers excess traffic.' },
  { id: 'x71', domain: 'security', topic: '5.4', kind: 'multi', prompt: 'Which two are password alternatives named on the blueprint? Choose two.', choices: ['Multifactor authentication', 'Certificates', 'A longer native VLAN', 'Disabling syslog'], answer: [0, 1], explain: 'MFA, certificates, and biometrics are the named alternatives.' },
  { id: 'x72', domain: 'automation', topic: '6.5', kind: 'multi', prompt: 'Which two HTTP verbs update a REST resource? Choose two.', choices: ['PUT', 'PATCH', 'GET', 'CDP'], answer: [0, 1], explain: 'PUT replaces a resource. PATCH updates part of it.' },
  { id: 'x73', domain: 'automation', topic: '6.4', kind: 'multi', prompt: 'Which two AI categories does CCNA v1.1 name? Choose two.', choices: ['Generative AI', 'Predictive AI', 'Spanning-tree AI', 'Native VLAN AI'], answer: [0, 1], explain: 'The blueprint asks for generative AI, predictive AI, and machine learning.' },
  { id: 'x74', domain: 'fundamentals', topic: '1.4', kind: 'order', prompt: 'Order these troubleshooting checks from the bottom of the stack upward.', orderItems: ['Cable and link lights', 'Interface errors and duplex', 'IP address and mask', 'Application DNS lookup'], orderAnswer: [0, 1, 2, 3], explain: 'Start at Layer 1, then interface health, then IP, then the application.' },
  { id: 'x75', domain: 'access', topic: '2.1', kind: 'order', prompt: 'Order the steps to give a PC access to a new VLAN.', orderItems: ['Create the VLAN', 'Set the port to access mode', 'Assign the access VLAN', 'Verify with show vlan brief'], orderAnswer: [0, 1, 2, 3], explain: 'Create the VLAN, configure the access port, then verify.' },
  { id: 'x76', domain: 'connectivity', topic: '3.2', kind: 'order', prompt: 'Order the default route-selection checks.', orderItems: ['Longest prefix match', 'Lowest administrative distance', 'Lowest metric'], orderAnswer: [0, 1, 2], explain: 'Prefix length is compared first, then AD, then metric.' },
  { id: 'x77', domain: 'services', topic: '4.8', kind: 'order', prompt: 'Order SSH verification after configuration.', orderItems: ['Confirm the domain name and RSA keys', 'Confirm login local on the VTY lines', 'Confirm transport input ssh', 'Test an SSH login'], orderAnswer: [0, 1, 2, 3], explain: 'Verify keys, VTY authentication, SSH-only transport, then log in.' },
  { id: 'x78', domain: 'security', topic: '5.7', kind: 'order', prompt: 'Order a basic DHCP snooping and DAI setup.', orderItems: ['Enable DHCP snooping', 'Trust the uplink toward the real server', 'Enable DAI on the VLAN', 'Verify the binding table'], orderAnswer: [0, 1, 2, 3], explain: 'DAI depends on snooping bindings, so snooping and trusted ports come first.' },
  { id: 'x79', domain: 'automation', topic: '6.3', kind: 'order', prompt: 'Order these SDN layers from applications down to devices.', orderItems: ['Applications', 'Northbound API', 'Controller', 'Southbound API', 'Network devices'], orderAnswer: [0, 1, 2, 3, 4], explain: 'Applications use the northbound API. The controller uses the southbound API toward devices.' },
  { id: 'x80', domain: 'fundamentals', topic: '1.5', kind: 'match', prompt: 'Match each service to its port.', matchLeft: ['SSH', 'DNS', 'DHCP server', 'HTTPS'], matchRight: ['UDP 67', 'TCP 443', 'TCP 22', 'UDP/TCP 53'], matchAnswer: [2, 3, 0, 1], explain: 'SSH is TCP 22, DNS is 53, DHCP servers listen on UDP 67, and HTTPS is TCP 443.' },
  { id: 'x81', domain: 'access', topic: '2.6', kind: 'match', prompt: 'Match each AP mode to its job.', matchLeft: ['Local', 'FlexConnect', 'Monitor'], matchRight: ['Branch local switching', 'Dedicated RF sensor', 'Normal client service'], matchAnswer: [2, 0, 1], explain: 'Local serves clients, FlexConnect can switch locally, and Monitor is a sensor.' },
  { id: 'x82', domain: 'connectivity', topic: '3.5', kind: 'match', prompt: 'Match each FHRP term to its meaning.', matchLeft: ['HSRP active', 'VRRP master', 'Virtual IP'], matchRight: ['Address hosts use as the gateway', 'HSRP router forwarding for the group', 'VRRP router forwarding for the group'], matchAnswer: [1, 2, 0], explain: 'Active and master forward. Hosts use the virtual IP.' },
  { id: 'x83', domain: 'services', topic: '4.4', kind: 'match', prompt: 'Match each SNMP item to its role.', matchLeft: ['Get', 'Trap', 'SNMPv3'], matchRight: ['Unsolicited alert from the agent', 'Authentication and optional encryption', 'Manager poll of an object'], matchAnswer: [2, 0, 1], explain: 'Get polls, a trap is unsolicited, and SNMPv3 adds security.' },
  { id: 'x84', domain: 'security', topic: '5.9', kind: 'match', prompt: 'Match each wireless security method to its trait.', matchLeft: ['WEP', 'WPA2', 'WPA3 personal'], matchRight: ['AES-CCMP', 'Broken and obsolete', 'SAE'], matchAnswer: [1, 0, 2], explain: 'WEP is broken, WPA2 uses AES, and WPA3 personal uses SAE.' },
  { id: 'x85', domain: 'automation', topic: '6.6', kind: 'match', prompt: 'Match each automation tool to its recognition point.', matchLeft: ['Ansible', 'Terraform', 'Puppet'], matchRight: ['Declarative infrastructure as code', 'Agent-based configuration management', 'Agentless YAML playbooks'], matchAnswer: [2, 0, 1], explain: 'Ansible is agentless, Terraform declares infrastructure, and Puppet uses agents.' },
  { id: 'x86', domain: 'fundamentals', topic: '1.13', kind: 'simlet', prompt: 'Refer to the exhibit. Where does the switch send a frame destined for aabb.ccdd.eeff?', exhibit: 'SW1# show mac address-table\nVlan  Mac Address       Type     Ports\n10    0011.2233.4455    DYNAMIC  Gi0/2\n10    aabb.ccdd.eeff    DYNAMIC  Gi0/1', choices: ['Gi0/2 only', 'Gi0/1 only', 'All ports in VLAN 10', 'The default gateway only'], answer: 1, explain: 'The destination MAC is learned on Gi0/1, so the frame is forwarded only there.' },
  { id: 'x87', domain: 'access', topic: '2.5', kind: 'simlet', prompt: 'Refer to the exhibit. Which switch is the root bridge for VLAN 10?', exhibit: 'SW1# show spanning-tree vlan 10\n  Root ID    Priority 24586\n             Address 0011.2233.4455\n  Bridge ID  Priority 32778\n             Address aabb.ccdd.eeff', choices: ['SW1, because its bridge priority is lower', 'The switch with MAC 0011.2233.4455', 'SW1, because it has the higher MAC', 'No root has been elected'], answer: 1, explain: 'The root ID address 0011.2233.4455 identifies the root bridge. SW1’s own bridge ID is different, so SW1 is not the root.' },
  { id: 'x88', domain: 'connectivity', topic: '3.5', kind: 'simlet', prompt: 'Refer to the exhibit. Which address should hosts use as the default gateway?', exhibit: 'Interface  Grp  Pri P State   Active  Standby  Virtual IP\nGi0/0      1    110 P Active  local   192.168.10.3  192.168.10.1', choices: ['192.168.10.3', '192.168.10.1', 'The standby router only', '224.0.0.2'], answer: 1, explain: 'Hosts use the HSRP virtual IP, 192.168.10.1.' },
  { id: 'x89', domain: 'services', topic: '4.2', kind: 'simlet', prompt: 'Refer to the exhibit. Is the clock synchronized?', exhibit: 'R1# show ntp status\nClock is synchronized, stratum 3, reference is 192.0.2.10', choices: ['No, stratum 3 means unsynchronized', 'Yes, and the reference is 192.0.2.10', 'Yes, but only if OSPF is running', 'No, because NTP uses VLAN 1'], answer: 1, explain: 'The status line says the clock is synchronized to 192.0.2.10.' },
  { id: 'x90', domain: 'security', topic: '5.3', kind: 'simlet', prompt: 'Refer to the exhibit. Which secret is used for privileged mode?', exhibit: 'enable secret 5 $1$mE$simulated\nenable password cisco', choices: ['enable password, because it is listed', 'enable secret', 'Both equally', 'Neither, because service password-encryption is missing'], answer: 1, explain: 'If both are configured, enable secret is used.' },
  { id: 'x91', domain: 'automation', topic: '6.7', kind: 'simlet', prompt: 'Refer to the exhibit. What is the hostname?', exhibit: '{\n  "hostname": "R1",\n  "interfaces": [ { "name": "Gi0/0", "enabled": true } ]\n}', choices: ['Gi0/0', 'R1', 'true', 'interfaces'], answer: 1, explain: 'The hostname key has the string value R1.' },
  { id: 'x92', domain: 'services', topic: '4.5', kind: 'simlet', prompt: 'Refer to the exhibit. What is the severity of this message?', exhibit: '%LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down', choices: ['LINK', '3', 'UPDOWN', 'GigabitEthernet0/1'], answer: 1, explain: 'In facility-severity-mnemonic, the severity is 3, an error.' },
  { id: 'x93', domain: 'access', topic: '2.3', kind: 'simlet', prompt: 'Refer to the exhibit. Which local port connects to R1?', exhibit: 'SW1# show cdp neighbors\nDevice ID  Local Intrfce  Holdtme  Capability  Platform  Port ID\nR1         Gig 0/1        150      R S I       ISR       Gig 0/0', choices: ['Gig 0/0', 'Gig 0/1', 'The platform ISR', 'VLAN 1'], answer: 1, explain: 'Local Intrfce is the port on SW1. R1 is reached through Gig 0/1.' },
  { id: 'x94', domain: 'fundamentals', topic: '1.7', kind: 'multi', prompt: 'Which two addresses are private? Choose two.', choices: ['10.1.1.1', '172.16.9.8', '172.32.9.8', '8.8.8.8'], answer: [0, 1], explain: '10.0.0.0/8 and 172.16.0.0/12 are private. 172.32.0.0 is public.' },
  { id: 'x95', domain: 'fundamentals', topic: '1.11', kind: 'multi', prompt: 'Which two 2.4 GHz channels are nonoverlapping with channel 6? Choose two.', choices: ['1', '4', '11', '8'], answer: [0, 2], explain: 'The nonoverlapping set is 1, 6, and 11.' },
  { id: 'x97', domain: 'connectivity', topic: '3.3', kind: 'multi', prompt: 'Which two statements describe a floating static route? Choose two.', choices: ['It uses a higher administrative distance', 'It is a backup path', 'It always has AD 1', 'It replaces OSPF hello packets'], answer: [0, 1], explain: 'A floating static is a backup with a higher AD than the primary route.' },
  { id: 'x98', domain: 'services', topic: '4.6', kind: 'multi', prompt: 'Which two facts about ip helper-address are true? Choose two.', choices: ['It is configured on the client-facing relay interface', 'It forwards DHCP broadcasts as unicasts', 'It is configured only on the DHCP server', 'It replaces the need for a DHCP pool'], answer: [0, 1], explain: 'The relay interface needs the helper, which unicasts the request to the server.' },
  { id: 'x99', domain: 'security', topic: '5.6', kind: 'multi', prompt: 'Which two ACL placement rules are correct? Choose two.', choices: ['Standard ACLs go close to the destination', 'Extended ACLs go close to the source', 'Standard ACLs go close to the source', 'Extended ACLs can match only the source'], answer: [0, 1], explain: 'Standard ACLs sit near the destination. Extended ACLs sit near the source.' },
  { id: 'x100', domain: 'automation', topic: '6.3', kind: 'multi', prompt: 'Which two statements about SDN APIs are true? Choose two.', choices: ['Northbound APIs face applications', 'Southbound APIs face devices', 'Northbound APIs program ASICs directly', 'Southbound APIs are only used by DNS'], answer: [0, 1], explain: 'Northbound faces applications. Southbound faces devices.' },
  { id: 'x101', domain: 'security', topic: '5.8', kind: 'multi', prompt: 'Which two statements about AAA are true? Choose two.', choices: ['Authentication proves identity', 'Accounting records activity', 'Authorization happens before identity is known', 'Accounting assigns VLANs'], answer: [0, 1], explain: 'Authentication is identity. Accounting is the record of what happened.' },
  { id: 'x102', domain: 'fundamentals', topic: '1.8', kind: 'order', prompt: 'Order IPv6 interface bring-up on a router.', orderItems: ['Enable ipv6 unicast-routing', 'Enter the interface', 'Configure the IPv6 address', 'Enable the interface'], orderAnswer: [0, 1, 2, 3], explain: 'Enable routing, enter the interface, address it, then bring it up.' },
  { id: 'x103', domain: 'access', topic: '2.4', kind: 'order', prompt: 'Order a basic LACP trunk bundle.', orderItems: ['Set member ports to trunk', 'Add channel-group mode active', 'Repeat the same settings on the neighbor', 'Verify with show etherchannel summary'], orderAnswer: [0, 1, 2, 3], explain: 'Match trunk and LACP settings on both sides, then verify.' },
  { id: 'x104', domain: 'connectivity', topic: '3.4', kind: 'order', prompt: 'Order OSPF neighbor formation on a point-to-point link.', orderItems: ['Down', 'Init', '2-Way', 'ExStart', 'Full'], orderAnswer: [0, 1, 2, 3, 4], explain: 'Neighbors move from Down through Init and 2-Way, then exchange databases and reach Full.' },
  { id: 'x105', domain: 'services', topic: '4.1', kind: 'order', prompt: 'Order a basic static NAT configuration.', orderItems: ['Mark the inside interface', 'Mark the outside interface', 'Create the static mapping', 'Verify translations'], orderAnswer: [0, 1, 2, 3], explain: 'Mark inside and outside, create the mapping, then verify.' },
  { id: 'x106', domain: 'security', topic: '5.3', kind: 'order', prompt: 'Order local device hardening.', orderItems: ['Set enable secret', 'Create a local user', 'Require login local on the console', 'Restrict VTY transport to SSH'], orderAnswer: [0, 1, 2, 3], explain: 'Protect privileged mode, create users, then lock console and VTY access.' },
  { id: 'x107', domain: 'automation', topic: '6.5', kind: 'order', prompt: 'Order a successful REST read.', orderItems: ['Client sends GET', 'Server authenticates the caller', 'Server returns 200 and a JSON body', 'Client parses the JSON'], orderAnswer: [0, 1, 2, 3], explain: 'The client requests, the server authenticates and responds, then the client reads the body.' },
  { id: 'x108', domain: 'fundamentals', topic: '1.10', kind: 'match', prompt: 'Match each client task to the Windows command.', matchLeft: ['Show full IP settings', 'Show the routing table', 'Trace a path', 'Look up a name'], matchRight: ['route print', 'nslookup', 'ipconfig /all', 'tracert'], matchAnswer: [2, 0, 3, 1], explain: 'ipconfig /all, route print, tracert, and nslookup are the Windows tools.' },
  { id: 'x109', domain: 'access', topic: '2.5', kind: 'match', prompt: 'Match each STP feature to its job.', matchLeft: ['PortFast', 'BPDU Guard', 'Root Guard', 'Loop Guard'], matchRight: ['Err-disable a port that receives a BPDU', 'Keep a port from becoming root', 'Move an endpoint port to forwarding quickly', 'Protect against a unidirectional link'], matchAnswer: [2, 0, 1, 3], explain: 'PortFast speeds edge ports. BPDU Guard err-disables. Root Guard protects the root role. Loop Guard watches for missing BPDUs.' },
  { id: 'x110', domain: 'connectivity', topic: '3.1', kind: 'match', prompt: 'Match each routing-table field to its meaning.', matchLeft: ['[110/2]', 'via 10.1.1.2', 'S*', 'L'], matchRight: ['Next hop', 'Local interface host route', 'AD and metric', 'Candidate default static route'], matchAnswer: [2, 0, 3, 1], explain: 'The brackets hold AD and metric. via is the next hop. S* is a candidate default. L is the local host route.' },
  { id: 'x111', domain: 'services', topic: '4.7', kind: 'match', prompt: 'Match each QoS action to its behavior.', matchLeft: ['Classification', 'Marking', 'Policing', 'Shaping'], matchRight: ['Writes DSCP or CoS', 'Drops or remarks excess traffic', 'Identifies the traffic class', 'Buffers excess traffic'], matchAnswer: [2, 0, 1, 3], explain: 'Classify, mark, police by dropping, shape by buffering.' },
  { id: 'x112', domain: 'security', topic: '5.9', kind: 'match', prompt: 'Match each wireless mode to its authentication.', matchLeft: ['WPA2 Personal', 'WPA2 Enterprise', 'WPA3 Personal'], matchRight: ['802.1X and RADIUS', 'SAE', 'Pre-shared key'], matchAnswer: [2, 0, 1], explain: 'Personal WPA2 uses a PSK. Enterprise uses 802.1X. WPA3 personal uses SAE.' },
  { id: 'x113', domain: 'automation', topic: '6.7', kind: 'match', prompt: 'Match each JSON symbol to its role.', matchLeft: ['{ }', '[ ]', '" "', 'true'], matchRight: ['String delimiter', 'Boolean value', 'Object', 'Array'], matchAnswer: [2, 3, 0, 1], explain: 'Braces wrap objects, brackets wrap arrays, quotes wrap strings, and true is a boolean.' },
  { id: 'x114', domain: 'fundamentals', topic: '1.4', kind: 'simlet', prompt: 'Refer to the exhibit. What should you check first?', exhibit: 'GigabitEthernet0/1 is up, line protocol is up\n  Full-duplex, 1000Mb/s\n  2201 input errors, 2188 CRC', choices: ['OSPF area', 'Cable or optic on that link', 'DNS server', 'Native VLAN name'], answer: 1, explain: 'Rising CRC and input errors point to Layer 1.' },
  { id: 'x115', domain: 'access', topic: '2.2', kind: 'simlet', prompt: 'Refer to the exhibit. What is the native VLAN?', exhibit: 'SW1# show interfaces trunk\nPort  Mode  Encapsulation  Status  Native vlan\nGi0/1 on    802.1q         trunking 99', choices: ['1', '10', '99', '1002'], answer: 2, explain: 'The Native vlan column shows 99.' },
  { id: 'x116', domain: 'connectivity', topic: '3.4', kind: 'simlet', prompt: 'Refer to the exhibit. What is the OSPF router ID?', exhibit: 'Routing Process "ospf 1" with ID 1.1.1.1', choices: ['1', '1.1.1.1', 'The process ID only', 'The area ID'], answer: 1, explain: 'The ID field is the router ID, 1.1.1.1.' },
  { id: 'x117', domain: 'services', topic: '4.1', kind: 'simlet', prompt: 'Refer to the exhibit. What is the inside local address?', exhibit: 'Pro Inside global      Inside local\n--- 203.0.113.10       192.168.10.10', choices: ['203.0.113.10', '192.168.10.10', 'The outside global only', 'The NAT pool name'], answer: 1, explain: 'Inside local is the original private address, 192.168.10.10.' },
  { id: 'x118', domain: 'security', topic: '5.7', kind: 'simlet', prompt: 'Refer to the exhibit. What is the violation mode?', exhibit: 'Port Security              : Enabled\nViolation Mode             : Restrict\nMaximum MAC Addresses      : 2', choices: ['shutdown', 'protect', 'restrict', 'monitor'], answer: 2, explain: 'The exhibit shows Restrict.' },
  { id: 'x119', domain: 'automation', topic: '6.5', kind: 'simlet', prompt: 'Refer to the exhibit. What happened?', exhibit: 'HTTP/1.1 401 Unauthorized\nWWW-Authenticate: Bearer', choices: ['The resource was created', 'Authentication failed or was missing', 'The JSON was parsed', 'The route was installed'], answer: 1, explain: '401 means the caller is not authenticated.' },
  { id: 'x120', domain: 'services', topic: '4.8', kind: 'simlet', prompt: 'Refer to the exhibit. Which transport is allowed on the VTY lines?', exhibit: 'line vty 0 4\n login local\n transport input ssh', choices: ['Telnet only', 'SSH only', 'HTTP only', 'All protocols'], answer: 1, explain: 'transport input ssh allows only SSH.' },
  { id: 'x121', domain: 'access', topic: '2.1', kind: 'simlet', prompt: 'Refer to the exhibit. Which VLAN is the data VLAN on Gi0/4?', exhibit: 'Name: Gi0/4\nSwitchport: Enabled\nAdministrative Mode: static access\nAccess Mode VLAN: 10 (DATA)\nVoice VLAN: 20 (VOICE)', choices: ['1', '10', '20', '99'], answer: 1, explain: 'The access mode VLAN is the data VLAN, 10.' },
]

function defaultDifficulty(question: ExamQuestion): QuestionDifficulty {
  if (question.difficulty) return question.difficulty
  if (question.kind === 'simlet' || question.kind === 'order' || question.kind === 'match') return 'hard'
  if (question.kind === 'multi') return 'medium'
  return 'medium'
}

function correctSummary(question: ExamQuestion): string {
  if (question.kind === 'order' && question.orderItems && question.orderAnswer) {
    return question.orderAnswer.map((index) => question.orderItems![index]).join(' → ')
  }
  if (question.kind === 'match' && question.matchLeft && question.matchRight && question.matchAnswer) {
    return question.matchLeft.map((left, index) => `${left} = ${question.matchRight![question.matchAnswer![index]]}`).join('; ')
  }
  if (question.kind === 'multi' && question.choices && Array.isArray(question.answer)) {
    return question.answer.map((index) => question.choices![index]).join('; ')
  }
  if (typeof question.answer === 'number' && question.choices) return question.choices[question.answer] ?? ''
  return ''
}

function enrich(question: ExamQuestion): ExamQuestion {
  const difficulty = defaultDifficulty(question)
  if (question.explain.includes('Distractors:')) return { ...question, difficulty }
  const correct = correctSummary(question)
  let explain = question.explain.startsWith('Correct:') ? question.explain : `Correct: ${correct}. ${question.explain}`
  if ((question.kind === 'single' || question.kind === 'simlet' || question.kind === 'multi') && question.choices) {
    const chosen = new Set(question.kind === 'multi' && Array.isArray(question.answer) ? question.answer : [question.answer as number])
    const wrong = question.choices.filter((_, index) => !chosen.has(index))
    const reasons = distractorReasons[question.id]
    if (!reasons || reasons.length !== wrong.length) {
      throw new Error(`${question.id} needs one distractor reason for each wrong choice`)
    }
    explain += ` Distractors: ${wrong.map((choice, index) => `"${choice}" is wrong because ${reasons[index]}`).join(' ')}`
  } else if (question.kind === 'order' && question.orderItems && question.orderAnswer) {
    const sequence = question.orderAnswer.map((index) => question.orderItems![index]).join(' → ')
    explain += ` The required order is ${sequence}. A different order skips a prerequisite or reverses a dependency.`
  } else if (question.kind === 'match') {
    explain += ` The correct pairings are ${correct}. Any other pairing gives at least one item the wrong meaning.`
  }
  return { ...question, difficulty, explain }
}

export const questionBank: ExamQuestion[] = [...fromLessons, ...extras, ...extraQuestions].map(enrich)

export function questionsForDomain(domain: DomainId): ExamQuestion[] {
  return questionBank.filter((q) => q.domain === domain)
}

function shuffle<T>(items: T[], rand: () => number): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function scrambleOrder(question: ExamQuestion, rand: () => number): ExamQuestion {
  if (question.kind !== 'order' || !question.orderItems || !question.orderAnswer) return question
  let positions = shuffle(question.orderItems.map((_, index) => index), rand)
  let orderItems = positions.map((index) => question.orderItems![index])
  let orderAnswer = question.orderAnswer.map((original) => positions.indexOf(original))
  if (orderAnswer.every((value, index) => value === index)) {
    positions = [...positions].reverse()
    orderItems = positions.map((index) => question.orderItems![index])
    orderAnswer = question.orderAnswer.map((original) => positions.indexOf(original))
  }
  return { ...question, orderItems, orderAnswer }
}

export function buildExam(count = 50, seed = Date.now()): ExamQuestion[] {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  const rand = () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
  const copy = shuffle(questionBank, rand)
  const picked: ExamQuestion[] = []
  const take = (question: ExamQuestion | undefined) => {
    if (question && !picked.includes(question) && picked.length < count) picked.push(question)
  }
  for (const kind of ['multi', 'order', 'match', 'simlet'] as const) {
    take(copy.find((question) => question.kind === kind))
    take(copy.find((question) => question.kind === kind && !picked.includes(question)))
  }
  const domains: DomainId[] = ['fundamentals', 'access', 'connectivity', 'services', 'security', 'automation']
  const weights = [0.2, 0.2, 0.25, 0.1, 0.15, 0.1]
  domains.forEach((domain, index) => {
    const target = Math.max(1, Math.round(count * weights[index]))
    const have = picked.filter((question) => question.domain === domain).length
    const need = Math.max(0, target - have)
    for (const question of copy.filter((item) => item.domain === domain && !picked.includes(item)).slice(0, need)) take(question)
  })
  for (const question of copy) take(question)
  return shuffle(picked, rand).slice(0, count).map((question) => scrambleOrder(question, rand))
}

export function filterQuestions(domain: string, difficulty: string): ExamQuestion[] {
  return questionBank.filter((question) => (domain === 'all' || question.domain === domain) && (difficulty === 'all' || question.difficulty === difficulty))
}

export function buildWeakDrill(domainScores: Record<string, number>, count = 20, seed = Date.now()): ExamQuestion[] {
  const domains: DomainId[] = ['fundamentals', 'access', 'connectivity', 'services', 'security', 'automation']
  const ranked = [...domains].sort((a, b) => (domainScores[a] ?? 0) - (domainScores[b] ?? 0) || domains.indexOf(a) - domains.indexOf(b))
  const weakest = ranked.slice(0, 3)
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  const rand = () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
  const pool = shuffle(questionBank.filter((question) => weakest.includes(question.domain)), rand)
  return pool.slice(0, count).map((question) => scrambleOrder(question, rand))
}

export function readinessVerdict(score: number, total: number, domainScores: Record<string, number>): { label: string; detail: string } {
  const pct = total ? score / total : 0
  const weak = Object.entries(domainScores).filter(([, value]) => value < 0.7).map(([domain]) => domain)
  if (pct >= 0.85 && weak.length === 0) {
    return { label: 'Ready', detail: 'The simulation is at or above 85%, and every domain is at or above 70%.' }
  }
  if (pct >= 0.75) {
    return { label: 'Nearly ready', detail: weak.length ? `The overall score is solid, but these domains are still under 70%: ${weak.join(', ')}.` : 'The overall score is close. Repeat the weak items before exam day.' }
  }
  return { label: 'Not ready yet', detail: weak.length ? `Focus the next study block on ${weak.join(', ')}.` : 'Keep drilling the missed items and the matching labs.' }
}
