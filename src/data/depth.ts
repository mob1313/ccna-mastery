import type { Block, Lesson, QuizItem } from '../types'
import { cli, h, note, p, q, table, ul } from './kit'

const extra: Record<string, { blocks: Block[]; quiz?: QuizItem[] }> = {
  'private-ipv4': {
    blocks: [
      h('Special-use addresses that are not RFC 1918'),
      table(['Range', 'Purpose'], [
        ['127.0.0.0/8', 'Loopback on the local host'],
        ['169.254.0.0/16', 'IPv4 link-local, including APIPA when DHCP fails'],
        ['100.64.0.0/10', 'Shared address space, often used by providers for CGNAT'],
        ['192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24', 'Documentation prefixes used in examples'],
      ]),
      p('A packet sourced from a private address can travel inside the company, but an Internet router should not forward it. NAT at the edge rewrites the source to a public address. If NAT is missing, return traffic cannot find the private host.'),
      note('tip', 'When a host shows 169.254.x.x, check the cable, VLAN, DHCP server, and helper address before you change the host’s static settings.'),
    ],
  },
  'client-os': {
    blocks: [
      h('A practical verification order'),
      ul([
        'Confirm the NIC is up and has the expected address and mask.',
        'Ping the default gateway on the local subnet.',
        'Ping a remote IP such as 8.8.8.8 or the site’s public server.',
        'Resolve a name with nslookup or dig.',
        'If only one application fails, check that application’s port and proxy settings.',
      ]),
      cli('C:\\> ipconfig /all\nEthernet adapter Ethernet:\n   IPv4 Address. . . . . . . . . . . : 192.168.10.50\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . . : 192.168.10.1\n   DNS Servers . . . . . . . . . . . : 192.168.10.53\n\n$ ip address\n$ ip route\n$ ping -c 4 192.168.10.1', 'Windows and Linux checks'),
      p('On macOS, networksetup -getinfo Wi-Fi reports the address, mask, and router for a named service. ifconfig still works for a quick look. The exam cares that you can read the four client parameters: address, mask, gateway, and DNS.'),
    ],
  },
  cabling: {
    blocks: [
      h('Interfaces and connectors'),
      p('Copper access ports usually use RJ-45. Fiber uses LC or SC connectors and a matching optic: SX or SR for multimode short reach, LX or LR for longer single-mode runs. A speed or optic mismatch leaves the link down. Auto-MDIX lets modern ports accept either straight-through or crossover copper, but the exam still expects you to know the historical cable roles.'),
      note('exam', 'Single-mode fiber is the long-distance choice. Multimode is the shorter campus or data-center choice. Copper access links are planned to 100 meters.'),
    ],
  },
  switching: {
    blocks: [
      h('What the switch does with each frame type'),
      table(['Frame', 'Switch action'], [
        ['Known unicast', 'Forward out the learned port in that VLAN'],
        ['Unknown unicast', 'Flood out every other port in the VLAN'],
        ['Broadcast', 'Flood in the VLAN'],
        ['Multicast', 'Flood unless IGMP snooping has constrained it'],
      ]),
      p('A switch never learns from the destination MAC. If a frame arrives and the source is new, the switch adds it. If the same source later appears on another port, the switch updates the table. That is how a moved PC recovers without waiting for the full aging timer.'),
    ],
  },
  vlans: {
    blocks: [
      cli('SW1(config)# vlan 10\nSW1(config-vlan)# name SALES\nSW1(config)# vlan 20\nSW1(config-vlan)# name VOICE\nSW1(config)# interface gi0/4\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 10\nSW1(config-if)# switchport voice vlan 20\nSW1# show vlan brief\nSW1# show interfaces gi0/4 switchport', 'Data and voice on one access port'),
      p('Normal-range VLANs are 1-1005 and are stored in vlan.dat. Extended VLANs are 1006-4094. CCNA configuration focuses on the normal range. A VLAN must exist before an access port can usefully join it; many switches create it automatically when you assign the port.'),
    ],
  },
  'routing-table': {
    blocks: [
      h('How to read one line'),
      p('In O 10.2.2.0/24 [110/2] via 10.1.1.2, the code O means OSPF, 10.2.2.0/24 is the prefix, 110 is administrative distance, 2 is the OSPF cost, and 10.1.1.2 is the next hop. The outgoing interface is listed after the age on many IOS versions. A candidate default is marked with *.'),
      cli('O        10.2.2.0/24 [110/2] via 10.1.1.2, 00:12:01, GigabitEthernet0/0\nS*       0.0.0.0/0 [1/0] via 203.0.113.1', 'OSPF route and candidate default'),
    ],
  },
  forwarding: {
    blocks: [
      h('Worked forwarding example'),
      p('Destination 10.1.1.50 matches 10.1.1.0/24 via OSPF and 10.1.0.0/16 via a static route. The /24 wins because it is longer, even though the static route has a better AD. If two OSPF routes to 10.1.1.0/24 exist, the lower cost wins. If the costs are equal, the router can install both and load-share.'),
      note('exam', 'Do not compare AD until the prefix lengths are equal. Do not compare metric until AD is also equal.'),
    ],
  },
  'static-routing': {
    blocks: [
      h('Verification'),
      p('After you add a static route, show ip route should list it with code S. A floating backup with a higher AD stays hidden while the primary route is present. For IPv6, show ipv6 route should list S for static prefixes and the next hop. If the next hop is unreachable, the route does not help forwarding.'),
      note('tip', 'A fully specified static route names both the exit interface and the next hop. That form is useful on multiaccess links.'),
    ],
  },
  'mgmt-access': {
    blocks: [
      cli('R1(config)# line vty 0 4\nR1(config-line)# transport input ssh\nR1(config-line)# login local\nR1(config)# ip http secure-server\nR1(config)# no ip http server\nR1(config)# username admin privilege 15 secret Str0ngPass', 'Prefer encrypted management'),
      p('Cloud-managed switches and APs still need an IP address, DNS, and a path to the vendor cloud. If that path fails, local console or a local GUI may be the only recovery. TACACS+ is preferred when you need per-command authorization for administrators. RADIUS is preferred when the question is network admission, such as VPN or 802.1X.'),
    ],
  },
  'dhcp-relay': {
    blocks: [
      h('What the relay actually changes'),
      p('The client Discover is a broadcast, so it stops at the subnet edge. The relay writes its own address into the gateway field, called giaddr, and unicasts the packet to the helper address. The server uses giaddr to pick the pool for that subnet. If the helper points at the wrong server, or the server has no matching pool, clients stay unaddressed.'),
      note('exam', 'Verify with show ip dhcp binding on the server and by confirming the client received an address, mask, gateway, and DNS.'),
    ],
  },
  qos: {
    blocks: [
      h('Where each PHB sits'),
      p('Classification happens as traffic enters a QoS policy. Marking writes CoS on a trunk or DSCP in the IP header so later hops can trust the value. Queuing and congestion management decide which packet leaves next. Congestion avoidance, such as WRED, drops some packets before the queue is completely full. Policing enforces a rate by dropping or remarking. Shaping delays excess traffic to match a contracted rate, which is common toward a provider edge.'),
      table(['Traffic', 'Typical treatment'], [
        ['Voice', 'EF, priority queue, low delay'],
        ['Interactive video', 'AF41, assured bandwidth'],
        ['Bulk backup', 'Best effort or scavenger'],
      ]),
    ],
  },
  ssh: {
    blocks: [
      h('Verification'),
      ul([
        'show ip ssh should report SSH enabled and version 2 after ip ssh version 2.',
        'show running-config should show login local and transport input ssh under line vty.',
        'A login from a client should succeed with the local username and fail for Telnet.',
      ]),
      p('RSA keys are generated with a modulus. 2048 bits is the usual modern choice. If the hostname is still Router or Switch, set a unique hostname as well. An ACL on the VTY lines can limit SSH to the management subnet.'),
    ],
  },
  'security-program': {
    blocks: [
      h('How the pieces work together'),
      p('Awareness posters do not replace a procedure. Training should show a user how to report a suspicious message and show an administrator how to store the enable secret. Physical controls include locked IDF closets, rack locks, and visitor escort. A written policy tells people what is allowed and what happens after an incident.'),
      note('tip', 'If a question mentions tailgating, badge access, or an unlocked wiring closet, the answer is physical access control.'),
    ],
  },
  'local-passwords': {
    blocks: [
      h('What to verify'),
      cli('R1# show running-config | include enable|username|password\nenable secret 9 $9$simulated\nusername admin privilege 15 secret 9 $9$simulated\nservice password-encryption', 'Secrets should not appear in cleartext'),
      p('Type 5, 8, and 9 hashes are stronger than the old type 7 encoding from service password-encryption. Console login local stops a walk-up user from reaching privileged mode without an account. VTY login local does the same for remote sessions. Combine this with SSH so the password is not visible on the wire.'),
    ],
  },
  'password-policy': {
    blocks: [
      table(['Factor type', 'Example'], [
        ['Something you know', 'Password or PIN'],
        ['Something you have', 'Phone prompt, hardware token, smart card'],
        ['Something you are', 'Fingerprint or face biometric'],
      ]),
      p('A good policy also covers account lockout after failed attempts, unique credentials per system, and a process for emergency access. Certificates can authenticate devices without a shared password. They still need issuance, expiry, and revocation.'),
    ],
  },
  'l2-security': {
    blocks: [
      h('Order of operations'),
      p('Enable DHCP snooping before DAI, because DAI reads the snooping binding table for dynamic hosts. Trust only the uplink or the real server port. Leave user ports untrusted so a rogue DHCP server cannot answer clients. Port security belongs on access ports that face endpoints. Sticky learning records the first MAC and writes it into the running configuration.'),
      note('exam', 'Default port-security maximum is 1 and the default violation mode is shutdown, which err-disables the port.'),
    ],
  },
  aaa: {
    blocks: [
      table(['Trait', 'TACACS+', 'RADIUS'], [
        ['Transport', 'TCP 49', 'UDP 1812/1813'],
        ['Encryption', 'Entire payload', 'Password only'],
        ['Typical use', 'Device administration', 'Network access, VPN, 802.1X'],
        ['AAA split', 'Separates the three functions', 'Combines authentication and authorization'],
      ]),
      p('If the AAA server is unreachable, a well-designed device still has a local fallback account for recovery. Accounting records are what an auditor uses to see who changed a device and when.'),
    ],
  },
  'wireless-security': {
    blocks: [
      h('Personal versus enterprise'),
      p('Personal mode is a shared passphrase. It is acceptable for a small lab or a home SSID, but a departing employee still knows the key. Enterprise mode gives each user a unique login through 802.1X. WPA3 personal uses SAE, which makes offline guessing of the passphrase much harder than WPA2-PSK. Do not mix TKIP into a new WLAN.'),
      note('exam', 'WPA2-AES and WPA3 are production choices. WEP and open guest networks without encryption are not.'),
    ],
  },
  'wpa2-wlan': {
    blocks: [
      h('GUI sequence'),
      ul([
        'Create the WLAN and set the SSID.',
        'Map it to the client VLAN or interface.',
        'Enable WPA2, AES, and PSK, then set the passphrase.',
        'Enable the WLAN on the required radios.',
        'Join a client and confirm association, DHCP, and a gateway ping.',
      ]),
      p('If the client never sees the SSID, check WLAN status and radio policy. If it sees the SSID but fails to join, check the passphrase and cipher. If it joins but has no address, check VLAN mapping and DHCP.'),
    ],
  },
  'automation-impact': {
    blocks: [
      h('What changes in daily operations'),
      p('A controller or automation tool stores intent: the VLAN list, NTP servers, and AAA settings every site should have. The tool renders device configuration, applies it, and checks the result. Engineers spend more time defining the standard and reviewing exceptions. They spend less time retyping the same lines. The risk is a bad standard applied everywhere, so review and rollback stay mandatory.'),
      note('exam', 'Automation improves consistency, speed, and auditability. It does not remove the need to understand routing, switching, or security.'),
    ],
  },
  controllers: {
    blocks: [
      h('Where controllers already appear'),
      p('A wireless LAN controller is the CCNA example most people have seen: APs join the controller, and the controller pushes SSID and security policy. Campus and WAN controllers do the same job for wired policy. The southbound side talks to devices. The operator uses a GUI or a northbound API. If the controller fails, existing forwarding often continues, but new policy changes stop until management is restored.'),
    ],
  },
  'ai-ml': {
    blocks: [
      h('Safe operational use'),
      p('Predictive models are useful for capacity and failure warnings because they score telemetry against a baseline. Generative tools are useful for first drafts of explanations, checklists, and configuration comments. Neither tool should be the final authority. Compare the suggestion with show commands, the design, and change control. Never paste secrets into a public model.'),
      table(['Task', 'Better fit'], [
        ['Detect an unusual CRC spike', 'Machine learning on telemetry'],
        ['Forecast tonight’s WAN saturation', 'Predictive AI'],
        ['Draft an incident summary', 'Generative AI, then human review'],
      ]),
    ],
  },
  ospfv3: {
    blocks: [
      p('OSPFv3 neighbors still need matching hello timers, area, and a unique router ID. Authentication is handled differently from OSPFv2, but CCNA v2.0 focuses on enabling the process, setting the RID, and verifying neighbors and routes. Link-local addresses are used as OSPFv3 next hops, which is why a missing link-local breaks adjacency even when global addresses look correct.'),
      note('tip', 'show ipv6 ospf neighbor and show ipv6 route ospf are the verification pair for this topic.'),
    ],
  },
  'secure-transfer': {
    blocks: [
      cli('R1# copy running-config scp:\nR1# copy sftp: flash:', 'Secure copy examples'),
      p('SCP is convenient for a single file copy. SFTP is convenient when you need to list directories or resume a session. Both fail if SSH is disabled or the credentials are wrong. Keep a known-good image on a trusted server before an upgrade.'),
    ],
  },
  'dns-records': {
    blocks: [
      cli('$ dig example.com A\n$ dig example.com AAAA\n$ dig example.com MX\n$ nslookup 203.0.113.10', 'Client lookups'),
      p('Start with the symptom. Web by name fails but IP works: check A or AAAA. Mail fails but web works: check MX. A zone fails everywhere: check NS and whether the authoritative server is reachable. Reverse lookup failures affect logs and some mail checks, not ordinary web browsing.'),
    ],
  },
  'storm-ra': {
    blocks: [
      p('Storm control thresholds can be a percentage of bandwidth or a packet rate. The action can drop excess frames or shut the port. RA Guard is an IPv6 first-hop security feature: host ports should not send Router Advertisements. Uplinks toward a real router are trusted or left without RA Guard, depending on the design.'),
      note('exam', 'Storm control limits floods. RA Guard blocks rogue IPv6 default-gateway advertisements. Neither replaces DHCP snooping or DAI.'),
    ],
  },
  'agentic-ai': {
    blocks: [
      p('An agentic workflow might collect show ip interface brief, compare it with the intended addressing, and draft a remediation. The engineer still approves the change. A good prompt names the device role, the allowed commands, the output format, and the data classification. A weak prompt says only “fix the network.”'),
      note('tip', 'Ask for evidence: which show command proves the fault, and which command would you refuse to run without approval?'),
    ],
  },
  'mgmt-approaches': {
    blocks: [
      p('Choose the approach from the constraint. A single lab router is device-based. Fifty branch APs with no local staff fit cloud management. A campus WLAN fits a controller. A repeated VLAN change fits automation. A rebuild that must be reviewed in git fits infrastructure as code. Production networks usually combine several of these.'),
    ],
  },
}

const extraQuiz: Record<string, QuizItem[]> = {
  components: [q('d1-1b', 'Which two statements are true? Choose two.', ['A Layer 2 switch routes between VLANs', 'A router forwards packets between IP networks', 'PoE can power an access point over copper', 'A hub builds a MAC address table'], [1, 2], 'Routers forward between networks. PoE switches can power APs.', true)],
  vlans: [q('d2-1b', 'Which two items belong on a phone-and-PC access port? Choose two.', ['Access VLAN for the PC', 'Voice VLAN for the phone', 'A unique native VLAN on that access port', 'OSPF network statement'], [0, 1], 'The PC uses the access VLAN. The phone uses the voice VLAN.', true)],
  ospf: [q('d3-10b', 'Which two values must match for OSPF neighbors? Choose two.', ['Hello and dead timers', 'Area ID', 'Process ID', 'Hostname'], [0, 1], 'Timers and area must match. Process ID is local.', true)],
  acls: [q('d5-16b', 'Which two statements about ACLs are true? Choose two.', ['The first match wins', 'An implicit deny ends every ACL', 'Standard ACLs match destination ports', 'An empty ACL permits all traffic'], [0, 1], 'First match wins, and unmatched packets hit the implicit deny.', true)],
  json: [q('d6-19b', 'Which two JSON values are valid? Choose two.', ['true', '"R1"', 'undefined', 'R1 without quotes'], [0, 1], 'Booleans and quoted strings are valid. Bare words are not.', true)],
}

export function applyDepth(lessons: Lesson[]): Lesson[] {
  return lessons.map((lesson) => {
    const more = extra[lesson.id]
    const quiz = extraQuiz[lesson.id]
    if (!more && !quiz) return lesson
    return {
      ...lesson,
      minutes: more ? lesson.minutes + 4 : lesson.minutes,
      blocks: more ? [...lesson.blocks, ...more.blocks] : lesson.blocks,
      quiz: quiz ? [...lesson.quiz, ...quiz] : lesson.quiz,
    }
  })
}
