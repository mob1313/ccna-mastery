import type { ExamQuestion } from '../types'

export const extraQuestions: ExamQuestion[] = [
{
    "id": "a-001",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command places a switch port in access mode?",
    "choices": [
      "channel-group 1 mode active",
      "switchport mode access",
      "switchport mode trunk",
      "ip routing"
    ],
    "answer": 1,
    "explain": "Correct: switchport mode access makes the port an access port. Distractors: \"channel-group 1 mode active\" is wrong because channel-group builds an EtherChannel \"switchport mode trunk\" is wrong because trunk mode carries tagged VLANs \"ip routing\" is wrong because ip routing enables Layer 3 forwarding"
  },
{
    "id": "a-002",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A phone and PC share one switch port. Which VLAN carries the PC traffic?",
    "choices": [
      "The access VLAN",
      "The voice VLAN",
      "The native VLAN of a different trunk only",
      "VLAN 1002 by default on every phone"
    ],
    "answer": 0,
    "explain": "Correct: The PC uses the data access VLAN. The phone uses the voice VLAN. Distractors: \"The voice VLAN\" is wrong because the voice VLAN carries phone traffic \"The native VLAN of a different trunk only\" is wrong because the native VLAN is a trunk setting \"VLAN 1002 by default on every phone\" is wrong because VLAN 1002 is not the default phone VLAN"
  },
{
    "id": "a-003",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why must the native VLAN match on both ends of an 802.1Q trunk?",
    "choices": [
      "The native VLAN sets the OSPF area",
      "The native VLAN disables CDP",
      "The native VLAN is always VLAN 10",
      "Native VLAN frames are untagged, so a mismatch can place them in the wrong VLAN"
    ],
    "answer": 3,
    "explain": "Correct: Untagged frames are assigned to the receiving switch's native VLAN. Distractors: \"The native VLAN sets the OSPF area\" is wrong because the native VLAN does not set an OSPF area \"The native VLAN disables CDP\" is wrong because CDP is independent of the native VLAN number \"The native VLAN is always VLAN 10\" is wrong because the native VLAN defaults to 1 and is not always 10"
  },
{
    "id": "a-004",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "SW1 Gi0/1 allows VLANs 10 and 20. VLAN 30 exists on both switches. What happens to VLAN 30 frames on that trunk?",
    "choices": [
      "They are routed by the Layer 2 switch",
      "They force the trunk down",
      "They are not carried across the trunk",
      "They become native VLAN frames"
    ],
    "answer": 2,
    "explain": "Correct: A trunk forwards only VLANs in the allowed list. Distractors: \"They are routed by the Layer 2 switch\" is wrong because a Layer 2 switch does not route VLAN 30 \"They force the trunk down\" is wrong because a missing allowed VLAN does not by itself shut the trunk \"They become native VLAN frames\" is wrong because allowed-list filtering does not convert frames to the native VLAN"
  },
{
    "id": "a-005",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Router-on-a-stick uses subinterfaces. What must each data subinterface have?",
    "choices": [
      "An OSPF passive interface only",
      "An 802.1Q encapsulation VLAN and an IP address",
      "A voice VLAN only",
      "A channel-group only"
    ],
    "answer": 1,
    "explain": "Correct: Each subinterface tags one VLAN and provides that VLAN's gateway. Distractors: \"An OSPF passive interface only\" is wrong because passive OSPF is optional and does not create the gateway \"A voice VLAN only\" is wrong because a voice VLAN is an access-port feature \"A channel-group only\" is wrong because a channel-group is for EtherChannel"
  },
{
    "id": "a-006",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A Layer 3 switch SVI for VLAN 10 stays down. VLAN 10 exists, but no access or trunk port in VLAN 10 is up. Why is the SVI down?",
    "choices": [
      "The SVI needs at least one active Layer 2 port in that VLAN",
      "The SVI needs a native VLAN of 99",
      "The SVI needs OSPF",
      "The SVI needs NAT"
    ],
    "answer": 0,
    "explain": "Correct: An SVI comes up when the VLAN is active with a live Layer 2 port. Distractors: \"The SVI needs a native VLAN of 99\" is wrong because native VLAN 99 is not required for an SVI \"The SVI needs OSPF\" is wrong because OSPF is not required to bring an SVI up \"The SVI needs NAT\" is wrong because NAT is unrelated to SVI line protocol"
  },
{
    "id": "a-007",
    "domain": "access",
    "topic": "2.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which protocol is Cisco-proprietary for neighbor discovery?",
    "choices": [
      "LLDP",
      "OSPF",
      "LACP",
      "CDP"
    ],
    "answer": 3,
    "explain": "Correct: CDP is Cisco Discovery Protocol. LLDP is the IEEE alternative. Distractors: \"LLDP\" is wrong because LLDP is the open standard \"OSPF\" is wrong because OSPF is a routing protocol \"LACP\" is wrong because LACP negotiates EtherChannel"
  },
{
    "id": "a-008",
    "domain": "access",
    "topic": "2.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "show cdp neighbors lists Local Intrfce Gi0/1 and Port ID Gi0/0 for device R1. Which port is on the local switch?",
    "choices": [
      "The management SVI",
      "VLAN 1",
      "Gi0/1",
      "Gi0/0"
    ],
    "answer": 2,
    "explain": "Correct: Local Intrfce is the port on the device where the command was run. Distractors: \"The management SVI\" is wrong because the SVI is not the CDP local interface in this output \"VLAN 1\" is wrong because VLAN 1 is not a physical CDP port \"Gi0/0\" is wrong because Gi0/0 is the neighbor's port ID"
  },
{
    "id": "a-009",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which LACP mode pair forms an EtherChannel?",
    "choices": [
      "auto and active",
      "active and passive",
      "passive and passive",
      "on and passive"
    ],
    "answer": 1,
    "explain": "Correct: LACP needs at least one active side. passive/passive never starts negotiation. Distractors: \"auto and active\" is wrong because auto is a PAgP mode, not LACP \"passive and passive\" is wrong because two passive sides do not send LACP to start the bundle \"on and passive\" is wrong because on is static and does not speak LACP, so it does not pair with passive"
  },
{
    "id": "a-010",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Member ports of one EtherChannel must match which settings?",
    "choices": [
      "Banner text",
      "Speed, duplex, and switchport mode or allowed VLANs",
      "Hostnames",
      "OSPF router IDs"
    ],
    "answer": 1,
    "explain": "Correct: Mismatched speed, duplex, or VLAN settings prevent a stable bundle. Distractors: \"Banner text\" is wrong because banners do not affect EtherChannel \"Hostnames\" is wrong because hostnames do not have to match \"OSPF router IDs\" is wrong because OSPF router IDs are unrelated to Layer 2 bundling"
  },
{
    "id": "a-011",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which switch becomes the STP root bridge?",
    "choices": [
      "The switch with the lowest bridge ID",
      "The switch with the highest MAC address always",
      "The switch with the most access ports",
      "The switch with the highest IP address"
    ],
    "answer": 0,
    "explain": "Correct: STP elects the lowest bridge ID, which is priority plus MAC. Distractors: \"The switch with the highest MAC address always\" is wrong because the highest MAC loses if priorities are equal \"The switch with the most access ports\" is wrong because port count does not elect the root \"The switch with the highest IP address\" is wrong because STP uses bridge ID, not an IP address"
  },
{
    "id": "a-012",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the STP role of the port with the best path toward the root bridge?",
    "choices": [
      "Designated port",
      "Alternate port",
      "Disabled port only",
      "Root port"
    ],
    "answer": 3,
    "explain": "Correct: Each non-root switch selects one root port toward the root. Distractors: \"Designated port\" is wrong because a designated port forwards for a segment \"Alternate port\" is wrong because an alternate port is a blocked backup \"Disabled port only\" is wrong because a disabled port is shut down"
  },
{
    "id": "a-013",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Rapid PVST+ moves an edge port to forwarding quickly. Which feature provides that edge behavior?",
    "choices": [
      "Loop Guard",
      "BPDU Filter used as a routing protocol",
      "PortFast",
      "Root Guard"
    ],
    "answer": 2,
    "explain": "Correct: PortFast lets an access port skip the long listening and learning delay. Distractors: \"Loop Guard\" is wrong because Loop Guard protects against missing BPDUs \"BPDU Filter used as a routing protocol\" is wrong because BPDU Filter is not a routing protocol \"Root Guard\" is wrong because Root Guard protects the root role"
  },
{
    "id": "a-014",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "BPDU Guard is enabled on an access port. The port receives a BPDU. What happens by default?",
    "choices": [
      "OSPF reconverges",
      "The port is err-disabled",
      "The port becomes the root port",
      "The switch reloads"
    ],
    "answer": 1,
    "explain": "Correct: BPDU Guard err-disables an edge port that receives a BPDU. Distractors: \"OSPF reconverges\" is wrong because OSPF is unrelated to BPDU Guard \"The port becomes the root port\" is wrong because the port does not become root because of BPDU Guard \"The switch reloads\" is wrong because the switch does not reload for one BPDU"
  },
{
    "id": "a-015",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which AP mode provides normal client service through a controller?",
    "choices": [
      "Local mode",
      "Monitor mode",
      "Sniffer mode only",
      "Rogue detector as the only client mode"
    ],
    "answer": 0,
    "explain": "Correct: Local mode is the normal client-serving AP mode. Distractors: \"Monitor mode\" is wrong because monitor mode is a sensor mode \"Sniffer mode only\" is wrong because sniffer mode captures frames for analysis \"Rogue detector as the only client mode\" is wrong because rogue detection is not the normal client mode"
  },
{
    "id": "a-016",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A branch AP switches client traffic locally and can keep working if the WAN to the controller fails. Which mode is that?",
    "choices": [
      "Local mode that always tunnels every frame",
      "Monitor mode",
      "SE-Connect only",
      "FlexConnect"
    ],
    "answer": 3,
    "explain": "Correct: FlexConnect can switch locally at the branch. Distractors: \"Local mode that always tunnels every frame\" is wrong because classic local mode tunnels client traffic to the controller \"Monitor mode\" is wrong because monitor mode does not serve clients \"SE-Connect only\" is wrong because SE-Connect is a spectrum mode"
  },
{
    "id": "a-017",
    "domain": "access",
    "topic": "2.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A lightweight AP connects to a switch. What should the AP switch port usually be?",
    "choices": [
      "An EtherChannel to every PC",
      "A port with PortFast disabled and BPDU Guard disabled always",
      "An access port in the AP management VLAN, unless the AP trunks multiple WLANs",
      "A routed port with no VLAN"
    ],
    "answer": 2,
    "explain": "Correct: The AP needs a management VLAN. Local-mode APs often use an access port. Distractors: \"An EtherChannel to every PC\" is wrong because PCs do not EtherChannel to the AP port \"A port with PortFast disabled and BPDU Guard disabled always\" is wrong because PortFast is commonly used on AP ports \"A routed port with no VLAN\" is wrong because the AP still needs Layer 2 connectivity in a VLAN"
  },
{
    "id": "a-018",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which management protocol sends usernames and passwords in cleartext?",
    "choices": [
      "SNMPv3",
      "Telnet",
      "SSH",
      "HTTPS"
    ],
    "answer": 1,
    "explain": "Correct: Telnet is cleartext. SSH encrypts the session. Distractors: \"SNMPv3\" is wrong because SNMPv3 can authenticate and encrypt \"SSH\" is wrong because SSH encrypts management traffic \"HTTPS\" is wrong because HTTPS encrypts web management"
  },
{
    "id": "a-019",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A switch needs a management IP so administrators can SSH to it. Where is that address usually configured on a Layer 2 switch?",
    "choices": [
      "On an SVI, often interface VLAN 1 or a management VLAN",
      "On every access port",
      "On the native VLAN of a PC",
      "In the OSPF process only"
    ],
    "answer": 0,
    "explain": "Correct: A Layer 2 switch uses an SVI for management. Distractors: \"On every access port\" is wrong because access ports connect endpoints and do not hold the switch management IP \"On the native VLAN of a PC\" is wrong because a PC native VLAN is not the switch management interface \"In the OSPF process only\" is wrong because OSPF is not required for a management SVI"
  },
{
    "id": "a-020",
    "domain": "access",
    "topic": "2.9",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "On a WLC, a WLAN profile binds which two identifiers that clients see or use?",
    "choices": [
      "SSID and interface or VLAN mapping",
      "OSPF area and router ID",
      "Native VLAN and EtherChannel mode only",
      "Syslog facility and NTP stratum"
    ],
    "answer": 0,
    "explain": "Correct: A WLAN has an SSID and maps clients to an interface or VLAN. Distractors: \"OSPF area and router ID\" is wrong because OSPF identifiers are routing values \"Native VLAN and EtherChannel mode only\" is wrong because native VLAN and EtherChannel are switch trunk features \"Syslog facility and NTP stratum\" is wrong because syslog and NTP are management services"
  },
{
    "id": "a-021",
    "domain": "access",
    "topic": "2.5",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two features belong on a host access port? Choose two.",
    "choices": [
      "PortFast",
      "BPDU Guard",
      "Making the PC the root bridge",
      "Disabling STP globally"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: PortFast and BPDU Guard are the standard access-edge pair. Distractors: \"Making the PC the root bridge\" is wrong because a PC should not become the root bridge \"Disabling STP globally\" is wrong because STP should stay enabled to prevent loops"
  },
{
    "id": "a-023",
    "domain": "access",
    "topic": "2.5",
    "kind": "order",
    "difficulty": "medium",
    "prompt": "Order classic STP port states after a port comes up.",
    "orderItems": [
      "Blocking",
      "Listening",
      "Learning",
      "Forwarding"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: Blocking \u2192 Listening \u2192 Learning \u2192 Forwarding. Classic STP moves Blocking, Listening, Learning, then Forwarding. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "a-027",
    "domain": "access",
    "topic": "2.2",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. What problem will CDP report?",
    "exhibit": "SW1 Gi0/1 native VLAN 99\nSW2 Gi0/1 native VLAN 10\nBoth ports are 802.1Q trunks.",
    "choices": [
      "OSPF area mismatch",
      "Native VLAN mismatch",
      "EtherChannel mode mismatch",
      "Missing default route"
    ],
    "answer": 1,
    "explain": "Correct: The trunk ends use different native VLANs, so untagged frames can leak. Distractors: \"OSPF area mismatch\" is wrong because the exhibit is about trunk native VLANs, not OSPF \"EtherChannel mode mismatch\" is wrong because EtherChannel is not shown \"Missing default route\" is wrong because routing is not the Layer 2 mismatch in this exhibit"
  },
{
    "id": "a-028",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A newly created VLAN does not appear in show vlan brief until what happens?",
    "choices": [
      "The VLAN is created and becomes active",
      "OSPF is enabled",
      "NAT is configured",
      "The hostname is changed"
    ],
    "answer": 0,
    "explain": "Correct: The VLAN must exist in the VLAN database. Distractors: \"OSPF is enabled\" is wrong because OSPF does not create VLANs \"NAT is configured\" is wrong because NAT does not create VLANs \"The hostname is changed\" is wrong because the hostname does not create VLANs"
  },
{
    "id": "a-029",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which encapsulation is the IEEE standard used on CCNA trunks?",
    "choices": [
      "ISL only",
      "PPP",
      "HDLC",
      "802.1Q"
    ],
    "answer": 3,
    "explain": "Correct: 802.1Q is the standard trunk encapsulation. Distractors: \"ISL only\" is wrong because ISL is the legacy Cisco encapsulation \"PPP\" is wrong because PPP is a WAN encapsulation \"HDLC\" is wrong because HDLC is a WAN encapsulation"
  },
{
    "id": "a-030",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "DTP is left in dynamic auto on both ends of a link. What is the usual result?",
    "choices": [
      "The link becomes a trunk immediately",
      "The link becomes an EtherChannel",
      "The link elects an OSPF DR",
      "The link stays an access link because neither side initiates a trunk"
    ],
    "answer": 3,
    "explain": "Correct: dynamic auto waits for the other side to request a trunk. Distractors: \"The link becomes a trunk immediately\" is wrong because neither side requests the trunk \"The link becomes an EtherChannel\" is wrong because DTP does not create an EtherChannel \"The link elects an OSPF DR\" is wrong because OSPF DR election is unrelated"
  },
{
    "id": "a-031",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which EtherChannel protocol is Cisco-proprietary?",
    "choices": [
      "LLDP",
      "802.1Q",
      "PAgP",
      "LACP"
    ],
    "answer": 2,
    "explain": "Correct: PAgP is Cisco Port Aggregation Protocol. LACP is IEEE 802.3ad. Distractors: \"LLDP\" is wrong because LLDP discovers neighbors \"802.1Q\" is wrong because 802.1Q tags VLANs \"LACP\" is wrong because LACP is the open standard"
  },
{
    "id": "a-032",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "RSTP replaces the classic blocking state on a backup port with which role and state?",
    "choices": [
      "Disabled role, listening state",
      "Alternate role, discarding state",
      "Root role, forwarding state",
      "Designated role, learning state"
    ],
    "answer": 1,
    "explain": "Correct: An RSTP alternate port discards while it waits as a backup. Distractors: \"Disabled role, listening state\" is wrong because listening is a classic STP state \"Root role, forwarding state\" is wrong because the root port forwards \"Designated role, learning state\" is wrong because a designated port forwards for the segment"
  },
{
    "id": "a-033",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Where should the STP root bridge be placed in a campus?",
    "choices": [
      "On the distribution switch that is the Layer 3 gateway for the VLAN",
      "On an access switch chosen at random",
      "On a PC",
      "On the ISP router"
    ],
    "answer": 0,
    "explain": "Correct: The root should sit near the Layer 3 gateway so traffic does not trombone through access. Distractors: \"On an access switch chosen at random\" is wrong because a random access root creates poor paths \"On a PC\" is wrong because a PC should not be root \"On the ISP router\" is wrong because the ISP router is not the campus STP root"
  },
{
    "id": "a-034",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a WLC do in a split-MAC design?",
    "choices": [
      "Replaces all Ethernet cabling",
      "Assigns MAC addresses to PCs",
      "Elects the STP root",
      "Handles management and control functions for lightweight APs"
    ],
    "answer": 3,
    "explain": "Correct: The controller manages lightweight APs. The AP handles real-time RF tasks. Distractors: \"Replaces all Ethernet cabling\" is wrong because cabling is still required \"Assigns MAC addresses to PCs\" is wrong because PCs keep their own MAC addresses \"Elects the STP root\" is wrong because STP is a switch function"
  },
{
    "id": "a-035",
    "domain": "access",
    "topic": "2.7",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A WLC connects to a switch with a LAG. What should the switch ports usually be?",
    "choices": [
      "Routed ports with no VLANs",
      "Ports with PortFast and no trunking",
      "A trunk that carries the controller VLANs",
      "Access ports in VLAN 1 only"
    ],
    "answer": 2,
    "explain": "Correct: Controller uplinks are typically trunks. Distractors: \"Routed ports with no VLANs\" is wrong because the controller needs Layer 2 VLANs on a typical CCNA design \"Ports with PortFast and no trunking\" is wrong because PortFast is for edge ports, not the usual controller trunk \"Access ports in VLAN 1 only\" is wrong because VLAN 1 access does not carry the required controller VLANs"
  },
{
    "id": "a-036",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "SSH is configured, but login local is missing on the VTY lines. What fails?",
    "choices": [
      "The native VLAN",
      "Local username authentication on the VTY lines",
      "The RSA key generation only",
      "The interface IP address"
    ],
    "answer": 1,
    "explain": "Correct: SSH transport still needs an authentication method such as login local. Distractors: \"The native VLAN\" is wrong because the native VLAN is separate \"The RSA key generation only\" is wrong because keys can exist without login local \"The interface IP address\" is wrong because the interface address is separate"
  },
{
    "id": "a-037",
    "domain": "access",
    "topic": "2.9",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A WLAN is mapped to the wrong interface on the WLC. What is the likely client symptom?",
    "choices": [
      "Clients join the SSID but land in the wrong VLAN or subnet",
      "The switch loses its MAC table",
      "OSPF process IDs change",
      "The native VLAN becomes 99 automatically"
    ],
    "answer": 0,
    "explain": "Correct: The WLAN-to-interface mapping decides the client VLAN. Distractors: \"The switch loses its MAC table\" is wrong because the switch MAC table is independent \"OSPF process IDs change\" is wrong because OSPF process IDs do not change \"The native VLAN becomes 99 automatically\" is wrong because the native VLAN does not change automatically"
  },
{
    "id": "a-038",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command assigns access VLAN 30?",
    "choices": [
      "switchport trunk native vlan 30",
      "vlan 30 only",
      "ip address 30.0.0.1",
      "switchport access vlan 30"
    ],
    "answer": 3,
    "explain": "Correct: switchport access vlan sets the data VLAN on an access port. Distractors: \"switchport trunk native vlan 30\" is wrong because native VLAN is a trunk setting \"vlan 30 only\" is wrong because vlan 30 creates the VLAN but does not assign the port \"ip address 30.0.0.1\" is wrong because an IP address does not assign an access VLAN"
  },
{
    "id": "a-039",
    "domain": "access",
    "topic": "2.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "LLDP is disabled by default on many Cisco switches. Which command enables it globally?",
    "choices": [
      "lldp enable-all-vlans",
      "show lldp",
      "lldp run",
      "cdp run"
    ],
    "answer": 2,
    "explain": "Correct: lldp run enables LLDP globally. Distractors: \"lldp enable-all-vlans\" is wrong because that is not the global enable command \"show lldp\" is wrong because show lldp displays status \"cdp run\" is wrong because cdp run enables CDP"
  },
{
    "id": "a-040",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Root Guard is applied on a port. The port receives a superior BPDU. What does Root Guard do?",
    "choices": [
      "It disables STP globally",
      "It changes the native VLAN",
      "It puts the port into a root-inconsistent blocking state",
      "It makes the local switch root"
    ],
    "answer": 2,
    "explain": "Correct: Root Guard prevents that port from becoming the path to a new root. Distractors: \"It disables STP globally\" is wrong because STP stays enabled \"It changes the native VLAN\" is wrong because the native VLAN is unchanged \"It makes the local switch root\" is wrong because the local switch does not become root because of Root Guard"
  },
{
    "id": "a-041",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "show etherchannel summary shows Po1(SD) and member ports flagged I. What does that mean?",
    "choices": [
      "LACP is not configured",
      "The channel is down and the ports are independent",
      "The channel is up and bundled",
      "The ports are access ports in VLAN 1 only"
    ],
    "answer": 1,
    "explain": "Correct: SD is down, and I means independent. Distractors: \"LACP is not configured\" is wrong because the protocol column would still show the configured protocol \"The channel is up and bundled\" is wrong because SU and P would mean up and bundled \"The ports are access ports in VLAN 1 only\" is wrong because the flags are EtherChannel states, not VLAN membership"
  },
{
    "id": "a-042",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An access port is assigned to VLAN 10, but VLAN 10 was never created. What is the usual result?",
    "choices": [
      "The VLAN is created automatically on many switches, or the port has no active VLAN until the VLAN exists",
      "The port becomes a router",
      "OSPF starts",
      "NAT starts"
    ],
    "answer": 0,
    "explain": "Correct: Access VLAN assignment depends on the VLAN existing and being active. Distractors: \"The port becomes a router\" is wrong because the port does not become a router \"OSPF starts\" is wrong because OSPF does not start from a VLAN assignment \"NAT starts\" is wrong because NAT does not start from a VLAN assignment"
  },
{
    "id": "a-043",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Monitor mode on an AP is used for what?",
    "choices": [
      "Routing between VLANs",
      "Assigning DHCP leases",
      "Acting as the STP root",
      "Dedicated RF monitoring rather than normal client service"
    ],
    "answer": 3,
    "explain": "Correct: Monitor mode turns the AP into a sensor. Distractors: \"Routing between VLANs\" is wrong because APs do not replace inter-VLAN routers \"Assigning DHCP leases\" is wrong because DHCP is a separate service \"Acting as the STP root\" is wrong because STP root election is a switch function"
  },
{
    "id": "a-044",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which protocol should replace Telnet for device management?",
    "choices": [
      "SNMPv1",
      "CDP",
      "SSH",
      "HTTP without TLS"
    ],
    "answer": 2,
    "explain": "Correct: SSH encrypts the management session. Distractors: \"SNMPv1\" is wrong because SNMPv1 uses cleartext communities \"CDP\" is wrong because CDP is discovery, not a login protocol \"HTTP without TLS\" is wrong because plain HTTP is not encrypted"
  },
{
    "id": "a-045",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A trunk is carrying VLAN 10 tagged. Which VLAN's frames are untagged on that trunk?",
    "choices": [
      "The voice VLAN of a PC",
      "The native VLAN",
      "Every allowed VLAN",
      "VLAN 10 only"
    ],
    "answer": 1,
    "explain": "Correct: 802.1Q leaves native VLAN frames untagged. Distractors: \"The voice VLAN of a PC\" is wrong because voice VLAN tagging is an access-port phone feature \"Every allowed VLAN\" is wrong because allowed VLANs other than the native VLAN are tagged \"VLAN 10 only\" is wrong because VLAN 10 is tagged if it is not native"
  },
{
    "id": "a-046",
    "domain": "access",
    "topic": "2.5",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Is SW1 the root for VLAN 10?",
    "exhibit": "SW1# show spanning-tree vlan 10\n  Root ID    Priority 24586\n             Address 0011.2233.4455\n  Bridge ID  Priority 32778\n             Address aabb.ccdd.eeff",
    "choices": [
      "Yes, because SW1 has the higher priority",
      "No, the root address is 0011.2233.4455",
      "Yes, because SW1 has the higher MAC",
      "No root has been elected"
    ],
    "answer": 1,
    "explain": "Correct: The root ID address differs from SW1's bridge ID, so SW1 is not the root. Distractors: \"Yes, because SW1 has the higher priority\" is wrong because SW1's priority is higher, which is worse \"Yes, because SW1 has the higher MAC\" is wrong because the higher MAC does not make SW1 root when the root address is different \"No root has been elected\" is wrong because a root ID is present, so a root was elected"
  },
{
    "id": "a-047",
    "domain": "access",
    "topic": "2.4",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two LACP pairs form an EtherChannel? Choose two.",
    "choices": [
      "active/active",
      "active/passive",
      "passive/passive",
      "on/passive"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: At least one LACP side must be active. Distractors: \"passive/passive\" is wrong because passive/passive never negotiates \"on/passive\" is wrong because on does not speak LACP"
  },
{
    "id": "a-050",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "A switch port connected to a PC should use which mode?",
    "choices": [
      "Routed mode on a Layer 2-only switch",
      "Access mode",
      "Trunk mode",
      "Dynamic desirable only"
    ],
    "answer": 1,
    "explain": "Correct: A PC sends untagged frames, so the port should be an access port. Distractors: \"Routed mode on a Layer 2-only switch\" is wrong because A Layer 2-only switch port is not a routed port. \"Trunk mode\" is wrong because Trunk mode expects tagged frames from another switch or router. \"Dynamic desirable only\" is wrong because Dynamic desirable negotiates a trunk."
  },
{
    "id": "a-051",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "VLAN 10 is named SALES. Which command sets that name?",
    "choices": [
      "name SALES in VLAN configuration mode",
      "hostname SALES",
      "switchport access vlan SALES",
      "ip name SALES"
    ],
    "answer": 0,
    "explain": "Correct: The VLAN name is set with name inside vlan 10. Distractors: \"hostname SALES\" is wrong because hostname names the device, not the VLAN. \"switchport access vlan SALES\" is wrong because The access VLAN command takes a number, not a name. \"ip name SALES\" is wrong because ip name is not a VLAN command."
  },
{
    "id": "a-052",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command sets the native VLAN to 99 on a trunk?",
    "choices": [
      "switchport access vlan 99",
      "switchport voice vlan 99",
      "vlan 99 only",
      "switchport trunk native vlan 99"
    ],
    "answer": 3,
    "explain": "Correct: The native VLAN is a trunk setting. Distractors: \"switchport access vlan 99\" is wrong because access vlan sets the data VLAN on an access port. \"switchport voice vlan 99\" is wrong because voice vlan is for a phone on an access port. \"vlan 99 only\" is wrong because vlan 99 creates the VLAN but does not set the trunk native VLAN."
  },
{
    "id": "a-053",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A trunk allowed list is 10,20. VLAN 30 is active on both switches. Can VLAN 30 hosts communicate across the trunk?",
    "choices": [
      "Yes, because the native VLAN carries every VLAN",
      "Yes, because CDP is enabled",
      "No, VLAN 30 is not in the allowed list",
      "Yes, because the VLAN exists"
    ],
    "answer": 2,
    "explain": "Correct: The allowed list limits which VLANs cross the trunk. Distractors: \"Yes, because the native VLAN carries every VLAN\" is wrong because The native VLAN carries only untagged native traffic. \"Yes, because CDP is enabled\" is wrong because CDP does not override the allowed VLAN list. \"Yes, because the VLAN exists\" is wrong because Creating the VLAN does not add it to the allowed list."
  },
{
    "id": "a-054",
    "domain": "access",
    "topic": "2.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command shows neighboring Cisco devices and the local port?",
    "choices": [
      "show ntp status",
      "show cdp neighbors",
      "show ip route",
      "show vlan brief"
    ],
    "answer": 1,
    "explain": "Correct: CDP neighbor output includes the local interface and the neighbor port. Distractors: \"show ntp status\" is wrong because show ntp status shows clock synchronization. \"show ip route\" is wrong because show ip route shows Layer 3 routes. \"show vlan brief\" is wrong because show vlan brief shows VLAN membership."
  },
{
    "id": "a-055",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Two switches use channel-group 1 mode on. Which protocol is negotiating the bundle?",
    "choices": [
      "None; on is a static EtherChannel",
      "LACP",
      "PAgP",
      "DTP"
    ],
    "answer": 0,
    "explain": "Correct: Mode on forms a static bundle and does not negotiate. Distractors: \"LACP\" is wrong because LACP uses active or passive. \"PAgP\" is wrong because PAgP uses desirable or auto. \"DTP\" is wrong because DTP negotiates trunks, not the channel protocol."
  },
{
    "id": "a-056",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the default STP bridge priority before the extended system ID is considered?",
    "choices": [
      "4096",
      "0",
      "61440",
      "32768"
    ],
    "answer": 3,
    "explain": "Correct: The default priority is 32768. Distractors: \"4096\" is wrong because 4096 is a common increment, not the default. \"0\" is wrong because 0 is the best priority, not the default. \"61440\" is wrong because 61440 is a high priority, not the default."
  },
{
    "id": "a-057",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Rapid PVST+ runs a separate spanning tree for what?",
    "choices": [
      "Each OSPF area",
      "Each syslog severity",
      "Each VLAN",
      "Each TCP port"
    ],
    "answer": 2,
    "explain": "Correct: Rapid PVST+ is per VLAN. Distractors: \"Each OSPF area\" is wrong because OSPF areas are routing boundaries. \"Each syslog severity\" is wrong because Syslog severity is a logging level. \"Each TCP port\" is wrong because TCP ports are not STP instances."
  },
{
    "id": "a-058",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "In a split-MAC architecture, which device handles real-time RF tasks such as frame acknowledgements?",
    "choices": [
      "The syslog server",
      "The lightweight AP",
      "The WLC only",
      "The DHCP server"
    ],
    "answer": 1,
    "explain": "Correct: The AP handles real-time wireless functions. Distractors: \"The syslog server\" is wrong because Syslog collects logs. \"The WLC only\" is wrong because The controller handles management functions. \"The DHCP server\" is wrong because DHCP assigns addresses."
  },
{
    "id": "a-059",
    "domain": "access",
    "topic": "2.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A lightweight AP in local mode usually connects to the switch with which port type?",
    "choices": [
      "An access port in the AP management VLAN",
      "A trunk that carries every user VLAN by default",
      "A routed port with a public IP",
      "An EtherChannel to the client PC"
    ],
    "answer": 0,
    "explain": "Correct: Local-mode APs typically use an access port for management. Distractors: \"A trunk that carries every user VLAN by default\" is wrong because User VLANs are usually tunneled to the controller. \"A routed port with a public IP\" is wrong because The AP does not need a public routed port. \"An EtherChannel to the client PC\" is wrong because A PC does not form an EtherChannel with the AP."
  },
{
    "id": "a-060",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command saves the running configuration so it survives a reload?",
    "choices": [
      "copy running-config startup-config",
      "show running-config",
      "reload",
      "erase startup-config"
    ],
    "answer": 0,
    "explain": "Correct: The startup configuration is loaded at boot. Distractors: \"show running-config\" is wrong because show displays the config and does not save it. \"reload\" is wrong because reload restarts the device. \"erase startup-config\" is wrong because erase startup-config deletes the saved config."
  },
{
    "id": "a-061",
    "domain": "access",
    "topic": "2.9",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "On a WLC, what does the WLAN SSID identify to the client?",
    "choices": [
      "The OSPF router ID",
      "The native VLAN of a distant trunk",
      "The syslog facility",
      "The wireless network name"
    ],
    "answer": 3,
    "explain": "Correct: Clients select a WLAN by SSID. Distractors: \"The OSPF router ID\" is wrong because The router ID is an OSPF value. \"The native VLAN of a distant trunk\" is wrong because The native VLAN is a trunk setting. \"The syslog facility\" is wrong because A syslog facility classifies messages."
  },
{
    "id": "a-062",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Inter-VLAN routing requires what?",
    "choices": [
      "A longer native VLAN name",
      "Disabling all SVIs",
      "A Layer 3 device with an address in each VLAN",
      "A hub between the VLANs"
    ],
    "answer": 2,
    "explain": "Correct: Hosts in different VLANs need a router or multilayer switch. Distractors: \"A longer native VLAN name\" is wrong because A VLAN name does not route. \"Disabling all SVIs\" is wrong because SVIs are one way to route between VLANs. \"A hub between the VLANs\" is wrong because A hub does not route."
  },
{
    "id": "a-063",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which classic STP state forwards frames and learns MAC addresses?",
    "choices": [
      "Disabled",
      "Forwarding",
      "Blocking",
      "Listening"
    ],
    "answer": 1,
    "explain": "Correct: Forwarding is the operational state. Distractors: \"Disabled\" is wrong because Disabled is shut down. \"Blocking\" is wrong because Blocking does not forward or learn. \"Listening\" is wrong because Listening does not learn MACs yet."
  },
{
    "id": "a-064",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Member ports in an EtherChannel use different speeds. What is the likely result?",
    "choices": [
      "The bundle does not form or becomes unstable",
      "The slower port becomes the native VLAN",
      "OSPF elects a new DR",
      "The switch deletes VLAN 1"
    ],
    "answer": 0,
    "explain": "Correct: EtherChannel members must match speed and duplex. Distractors: \"The slower port becomes the native VLAN\" is wrong because Speed does not set the native VLAN. \"OSPF elects a new DR\" is wrong because OSPF is unrelated to the Layer 2 bundle. \"The switch deletes VLAN 1\" is wrong because VLAN 1 is not deleted by a speed mismatch."
  },
{
    "id": "a-065",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Loop Guard is most useful on which ports?",
    "choices": [
      "PC access ports with PortFast",
      "The console port",
      "A routed WAN port",
      "Root and alternate ports that should keep receiving BPDUs"
    ],
    "answer": 3,
    "explain": "Correct: Loop Guard protects against a unidirectional link that stops BPDUs. Distractors: \"PC access ports with PortFast\" is wrong because PC ports use PortFast and BPDU Guard instead. \"The console port\" is wrong because The console is not an STP data port. \"A routed WAN port\" is wrong because A routed port does not run Layer 2 STP the same way."
  },
{
    "id": "a-066",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "SW1 native VLAN is 99 and SW2 native VLAN is 1. Both ports are trunks. What can happen to untagged frames?",
    "choices": [
      "They become EtherChannel frames",
      "They change the router ID",
      "They can be placed into different VLANs on each switch",
      "They are always dropped by OSPF"
    ],
    "answer": 2,
    "explain": "Correct: Each switch assigns untagged frames to its own native VLAN. Distractors: \"They become EtherChannel frames\" is wrong because Native VLAN mismatch is not an EtherChannel function. \"They change the router ID\" is wrong because The router ID is unrelated. \"They are always dropped by OSPF\" is wrong because OSPF does not decide native VLAN placement."
  },
{
    "id": "a-067",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A router subinterface uses encapsulation dot1Q 20. Which traffic does it process?",
    "choices": [
      "CDP frames only",
      "Frames tagged for VLAN 20",
      "Untagged native VLAN frames only",
      "All VLANs without tags"
    ],
    "answer": 1,
    "explain": "Correct: dot1Q 20 binds the subinterface to VLAN 20. Distractors: \"CDP frames only\" is wrong because CDP is not the purpose of the subinterface. \"Untagged native VLAN frames only\" is wrong because Native VLAN handling is a separate trunk setting. \"All VLANs without tags\" is wrong because The subinterface is tied to one VLAN tag."
  },
{
    "id": "a-068",
    "domain": "access",
    "topic": "2.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "CDP is enabled by default on Cisco routers and switches. What is one operational risk?",
    "choices": [
      "Neighbor details can be visible to an attached device",
      "CDP disables SSH",
      "CDP deletes VLANs",
      "CDP changes the native VLAN"
    ],
    "answer": 0,
    "explain": "Correct: CDP advertisements reveal device information. Distractors: \"CDP disables SSH\" is wrong because CDP does not disable SSH. \"CDP deletes VLANs\" is wrong because CDP does not delete VLANs. \"CDP changes the native VLAN\" is wrong because CDP does not change the native VLAN."
  },
{
    "id": "a-069",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A management SVI is up, but SSH fails because no RSA keys exist. What should you generate?",
    "choices": [
      "A new native VLAN",
      "An OSPF process",
      "A DHCP pool",
      "RSA keys after setting a domain name"
    ],
    "answer": 3,
    "explain": "Correct: SSH needs RSA keys. Distractors: \"A new native VLAN\" is wrong because A native VLAN does not create SSH keys. \"An OSPF process\" is wrong because OSPF is not required for SSH. \"A DHCP pool\" is wrong because A DHCP pool is not required for SSH to the switch."
  },
{
    "id": "a-070",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which switch port role forwards traffic for a LAN segment?",
    "choices": [
      "Alternate port",
      "Root port on every switch",
      "Disabled port",
      "Designated port"
    ],
    "answer": 3,
    "explain": "Correct: Each segment has one designated port that forwards. Distractors: \"Alternate port\" is wrong because An alternate port discards. \"Root port on every switch\" is wrong because Only non-root switches have a root port, and not every port is a root port. \"Disabled port\" is wrong because A disabled port does not forward."
  },
{
    "id": "a-071",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the main role of a wireless LAN controller?",
    "choices": [
      "Assign MAC addresses to clients",
      "Act as the STP root for the campus",
      "Centralize configuration and management of lightweight APs",
      "Replace the need for SSIDs"
    ],
    "answer": 2,
    "explain": "Correct: The WLC manages lightweight APs. Distractors: \"Assign MAC addresses to clients\" is wrong because Clients keep their MAC addresses. \"Act as the STP root for the campus\" is wrong because STP is a switch function. \"Replace the need for SSIDs\" is wrong because SSIDs are still required."
  },
{
    "id": "a-072",
    "domain": "access",
    "topic": "2.7",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An AP must carry both a management VLAN and multiple WLAN VLANs to the switch. Which port type fits?",
    "choices": [
      "Console port",
      "Trunk",
      "Access port in one data VLAN only",
      "Routed port with no Layer 2"
    ],
    "answer": 1,
    "explain": "Correct: Multiple VLANs require a trunk. Distractors: \"Console port\" is wrong because The console is not the data uplink. \"Access port in one data VLAN only\" is wrong because An access port carries one data VLAN. \"Routed port with no Layer 2\" is wrong because A routed port does not carry those Layer 2 VLANs."
  },
{
    "id": "a-073",
    "domain": "access",
    "topic": "2.9",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A WLC interface is bound to VLAN 20. Clients on a WLAN mapped to that interface receive addresses from which subnet?",
    "choices": [
      "The subnet associated with VLAN 20",
      "The native VLAN of the Internet",
      "The OSPF router ID subnet only",
      "VLAN 1 on every switch by force"
    ],
    "answer": 0,
    "explain": "Correct: The WLAN interface mapping selects the client VLAN and subnet. Distractors: \"The native VLAN of the Internet\" is wrong because The Internet native VLAN is unrelated. \"The OSPF router ID subnet only\" is wrong because The OSPF router ID is not the client subnet. \"VLAN 1 on every switch by force\" is wrong because Clients are not forced into VLAN 1 by the mapping."
  },
{
    "id": "a-074",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "LACP active on one switch and LACP passive on the other. Does the channel form?",
    "choices": [
      "No, both sides must be passive",
      "No, both sides must use mode on",
      "No, LACP requires matching hostnames",
      "Yes"
    ],
    "answer": 3,
    "explain": "Correct: Active/passive forms an LACP channel. Distractors: \"No, both sides must be passive\" is wrong because passive/passive does not form. \"No, both sides must use mode on\" is wrong because mode on does not pair with LACP. \"No, LACP requires matching hostnames\" is wrong because hostnames do not have to match."
  },
{
    "id": "a-075",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The root bridge for VLAN 10 should be SW1. SW2 currently has priority 24576 and SW1 has 32768. What should you change?",
    "choices": [
      "Disable STP on SW1",
      "Change the native VLAN to 10",
      "Lower SW1 priority or configure SW1 as root primary",
      "Raise SW1 priority above SW2"
    ],
    "answer": 2,
    "explain": "Correct: The lower bridge priority wins the root election. Distractors: \"Disable STP on SW1\" is wrong because Disabling STP does not elect a proper root. \"Change the native VLAN to 10\" is wrong because The native VLAN does not elect the root. \"Raise SW1 priority above SW2\" is wrong because A higher priority makes SW1 less likely to be root."
  },
{
    "id": "a-076",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command creates VLAN 20?",
    "choices": [
      "ip routing",
      "vlan 20",
      "interface vlan 20 only on a Layer 2 switch without creating the VLAN first",
      "switchport mode trunk"
    ],
    "answer": 1,
    "explain": "Correct: vlan 20 creates the VLAN in the database. Distractors: \"ip routing\" is wrong because ip routing enables Layer 3 forwarding. \"interface vlan 20 only on a Layer 2 switch without creating the VLAN first\" is wrong because An SVI is not the same as creating the Layer 2 VLAN on every platform. \"switchport mode trunk\" is wrong because Trunk mode does not create VLAN 20."
  },
{
    "id": "a-077",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does show interfaces trunk display?",
    "choices": [
      "Trunk ports, native VLAN, and allowed VLANs",
      "Only OSPF neighbors",
      "Only the MAC table",
      "Only DHCP leases"
    ],
    "answer": 0,
    "explain": "Correct: The trunk command reports trunk status and VLAN lists. Distractors: \"Only OSPF neighbors\" is wrong because OSPF neighbors are a routing display. \"Only the MAC table\" is wrong because The MAC table is a different command. \"Only DHCP leases\" is wrong because DHCP leases are a different command."
  },
{
    "id": "a-078",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why configure a default gateway on a Layer 2 switch?",
    "choices": [
      "So access ports can route",
      "So the native VLAN can be deleted",
      "So STP can be disabled",
      "So the switch can reach management stations on other subnets"
    ],
    "answer": 3,
    "explain": "Correct: The switch itself needs a gateway for off-subnet management. Distractors: \"So access ports can route\" is wrong because Access ports do not route because of the switch gateway. \"So the native VLAN can be deleted\" is wrong because The gateway does not delete the native VLAN. \"So STP can be disabled\" is wrong because STP is independent of the management gateway."
  },
{
    "id": "a-079",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "BPDU Guard and PortFast are commonly applied together on which ports?",
    "choices": [
      "The ISP routed port",
      "EtherChannel member ports between cores",
      "Access ports connected to end hosts",
      "Trunk ports between distribution switches"
    ],
    "answer": 2,
    "explain": "Correct: End-host ports should come up quickly and shut down if a switch is attached. Distractors: \"The ISP routed port\" is wrong because A routed port is not an access edge. \"EtherChannel member ports between cores\" is wrong because Core bundles are not host edge ports. \"Trunk ports between distribution switches\" is wrong because Inter-switch trunks should not use PortFast."
  },
{
    "id": "a-080",
    "domain": "access",
    "topic": "2.2",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which VLANs can cross the trunk?",
    "exhibit": "Port Vlans allowed on trunk\nGi0/1 10,20",
    "choices": [
      "10 and 20",
      "Only VLAN 1",
      "All VLANs",
      "Only VLAN 99"
    ],
    "answer": 0,
    "explain": "Correct: The allowed list is 10,20. Distractors: \"Only VLAN 1\" is wrong because VLAN 1 is not the listed allowed set. \"All VLANs\" is wrong because The list is not all VLANs. \"Only VLAN 99\" is wrong because VLAN 99 is not in the allowed list."
  },
{
    "id": "a-081",
    "domain": "access",
    "topic": "2.1",
    "kind": "simlet",
    "difficulty": "easy",
    "prompt": "Refer to the exhibit. Which ports are in VLAN 10?",
    "exhibit": "VLAN Name Status Ports\n10 SALES active Gi0/2, Gi0/3\n20 VOICE active Gi0/4",
    "choices": [
      "Gi0/2 and Gi0/3",
      "Gi0/4 only",
      "All ports",
      "No ports"
    ],
    "answer": 0,
    "explain": "Correct: VLAN 10 lists Gi0/2 and Gi0/3. Distractors: \"Gi0/4 only\" is wrong because Gi0/4 is in VLAN 20. \"All ports\" is wrong because Not every port is in VLAN 10. \"No ports\" is wrong because Two ports are listed."
  },
{
    "id": "a-082",
    "domain": "access",
    "topic": "2.5",
    "kind": "multi",
    "difficulty": "hard",
    "prompt": "Which two statements about the STP root bridge are true? Choose two.",
    "choices": [
      "It has the lowest bridge ID",
      "Every non-root switch selects a root port toward it",
      "It is always the switch with the highest MAC",
      "It blocks all of its ports"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: The lowest bridge ID wins, and other switches point a root port toward it. Distractors: \"It is always the switch with the highest MAC\" is wrong because The lowest MAC wins only when priorities tie, not the highest. \"It blocks all of its ports\" is wrong because The root forwards on its designated ports."
  },
{
    "id": "a-090",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which VLAN is the default access VLAN on a Cisco switch?",
    "choices": [
      "4094",
      "1",
      "0",
      "1002"
    ],
    "answer": 1,
    "explain": "Correct: VLAN 1 is the default. Distractors: \"4094\" is wrong because 4094 is the last usable extended VLAN, not the default \"0\" is wrong because VLAN 0 is not a usable access VLAN \"1002\" is wrong because 1002 is a legacy FDDI/Token Ring VLAN"
  },
{
    "id": "a-091",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A phone and PC share a port. Which VLAN carries the PC traffic?",
    "choices": [
      "The access VLAN",
      "The voice VLAN",
      "The native VLAN of a distant router",
      "VLAN 1002"
    ],
    "answer": 0,
    "explain": "Correct: The PC uses the data access VLAN. The phone uses the voice VLAN. Distractors: \"The voice VLAN\" is wrong because the voice VLAN is for the phone \"The native VLAN of a distant router\" is wrong because a distant native VLAN does not place the PC \"VLAN 1002\" is wrong because 1002 is not the data VLAN"
  },
{
    "id": "a-092",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "802.1Q inserts a tag into what?",
    "choices": [
      "The IP header",
      "The TCP header",
      "The OSPF hello",
      "The Ethernet frame"
    ],
    "answer": 3,
    "explain": "Correct: The VLAN tag is part of the Ethernet frame. Distractors: \"The IP header\" is wrong because IP is Layer 3 \"The TCP header\" is wrong because TCP is Layer 4 \"The OSPF hello\" is wrong because OSPF hellos are not the 802.1Q tag"
  },
{
    "id": "a-093",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which VLAN is sent untagged on an 802.1Q trunk?",
    "choices": [
      "VLAN 1 only, always",
      "The voice VLAN only",
      "The native VLAN",
      "Every allowed VLAN"
    ],
    "answer": 2,
    "explain": "Correct: The native VLAN is untagged. Distractors: \"VLAN 1 only, always\" is wrong because VLAN 1 is the default native VLAN, but the native VLAN can be changed \"The voice VLAN only\" is wrong because voice VLAN tagging is a separate access-port feature \"Every allowed VLAN\" is wrong because other allowed VLANs are tagged"
  },
{
    "id": "a-094",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A trunk allows VLANs 10 and 20. VLAN 30 is added on both switches but not on the allowed list. What is the result for VLAN 30?",
    "choices": [
      "OSPF deletes area 0",
      "VLAN 30 frames do not cross the trunk",
      "VLAN 30 becomes the native VLAN",
      "The trunk shuts down"
    ],
    "answer": 1,
    "explain": "Correct: The allowed list controls which VLANs are forwarded. Distractors: \"OSPF deletes area 0\" is wrong because OSPF is unrelated \"VLAN 30 becomes the native VLAN\" is wrong because adding a VLAN does not change the native VLAN \"The trunk shuts down\" is wrong because the trunk stays up"
  },
{
    "id": "a-095",
    "domain": "access",
    "topic": "2.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "LLDP is which kind of protocol?",
    "choices": [
      "An IEEE neighbor discovery protocol",
      "A routing protocol",
      "A VLAN tagging protocol",
      "A DHCP relay"
    ],
    "answer": 0,
    "explain": "Correct: LLDP is IEEE 802.1AB discovery. Distractors: \"A routing protocol\" is wrong because LLDP does not route \"A VLAN tagging protocol\" is wrong because LLDP does not tag VLANs \"A DHCP relay\" is wrong because LLDP does not relay DHCP"
  },
{
    "id": "a-096",
    "domain": "access",
    "topic": "2.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command disables CDP on one interface only?",
    "choices": [
      "no cdp run",
      "no lldp run",
      "shutdown",
      "no cdp enable"
    ],
    "answer": 3,
    "explain": "Correct: no cdp enable is the interface command. Distractors: \"no cdp run\" is wrong because no cdp run disables CDP globally \"no lldp run\" is wrong because no lldp run disables LLDP globally \"shutdown\" is wrong because shutdown disables the interface"
  },
{
    "id": "a-097",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which EtherChannel protocol is IEEE standard?",
    "choices": [
      "DTP",
      "VTP",
      "LACP",
      "PAgP"
    ],
    "answer": 2,
    "explain": "Correct: LACP is 802.3ad. Distractors: \"DTP\" is wrong because DTP negotiates trunks \"VTP\" is wrong because VTP shares VLAN information \"PAgP\" is wrong because PAgP is Cisco proprietary"
  },
{
    "id": "a-098",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does channel-group 1 mode desirable use?",
    "choices": [
      "DTP",
      "PAgP",
      "LACP",
      "Static on"
    ],
    "answer": 1,
    "explain": "Correct: desirable and auto are PAgP modes. Distractors: \"DTP\" is wrong because DTP is not an EtherChannel mode \"LACP\" is wrong because LACP uses active and passive \"Static on\" is wrong because on is static"
  },
{
    "id": "a-099",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "One side uses channel-group mode on and the other uses mode active. What happens?",
    "choices": [
      "The channel does not form",
      "LACP negotiates anyway",
      "PAgP negotiates anyway",
      "The ports become access ports"
    ],
    "answer": 0,
    "explain": "Correct: Static on does not negotiate with LACP. Distractors: \"LACP negotiates anyway\" is wrong because active expects LACP, not on \"PAgP negotiates anyway\" is wrong because PAgP is not in use \"The ports become access ports\" is wrong because the switchport mode stays as configured"
  },
{
    "id": "a-100",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which bridge ID wins the STP root election?",
    "choices": [
      "The switch with the most ports",
      "The lowest bridge ID",
      "The highest bridge ID",
      "The highest MAC always"
    ],
    "answer": 1,
    "explain": "Correct: STP elects the lowest bridge ID. Distractors: \"The switch with the most ports\" is wrong because port count does not elect the root \"The highest bridge ID\" is wrong because higher is worse \"The highest MAC always\" is wrong because MAC is the tiebreaker only after priority, and lower MAC wins"
  },
{
    "id": "a-101",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the RSTP replacement for the blocking role's discarding behavior on a backup port?",
    "choices": [
      "Alternate or backup discarding",
      "Listening only",
      "A new root port on every switch",
      "Forwarding immediately on every port"
    ],
    "answer": 0,
    "explain": "Correct: RSTP alternate and backup ports discard frames. Distractors: \"Listening only\" is wrong because listening is a classic STP state \"A new root port on every switch\" is wrong because only one root port exists on a non-root switch \"Forwarding immediately on every port\" is wrong because not every port forwards"
  },
{
    "id": "a-102",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Root Guard receives a superior BPDU on a port. What does the port do?",
    "choices": [
      "It becomes the root port",
      "It disables STP globally",
      "It changes the native VLAN",
      "It goes into root-inconsistent state and stops forwarding"
    ],
    "answer": 3,
    "explain": "Correct: Root Guard protects the current root placement. Distractors: \"It becomes the root port\" is wrong because a superior BPDU is exactly what Root Guard blocks \"It disables STP globally\" is wrong because STP stays enabled \"It changes the native VLAN\" is wrong because the native VLAN is unchanged"
  },
{
    "id": "a-103",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which AP mode connects clients and tunnels their traffic to a WLC?",
    "choices": [
      "Sniffer mode",
      "Rogue detector only",
      "Local mode",
      "Monitor mode"
    ],
    "answer": 2,
    "explain": "Correct: Local mode serves clients. Distractors: \"Sniffer mode\" is wrong because sniffer mode captures frames \"Rogue detector only\" is wrong because rogue detection is not the client-serving mode \"Monitor mode\" is wrong because monitor mode does not serve clients"
  },
{
    "id": "a-104",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a lightweight AP use to discover a controller?",
    "choices": [
      "VTP advertisements",
      "CAPWAP discovery, including options such as DHCP, DNS, or a previously joined controller",
      "OSPF hellos",
      "STP BPDUs"
    ],
    "answer": 1,
    "explain": "Correct: Lightweight APs discover WLCs with CAPWAP. Distractors: \"VTP advertisements\" is wrong because VTP is VLAN trunking protocol \"OSPF hellos\" is wrong because OSPF is not the AP discovery method \"STP BPDUs\" is wrong because BPDUs are spanning tree"
  },
{
    "id": "a-105",
    "domain": "access",
    "topic": "2.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A local-mode AP needs an IP address for management. Where does that address usually live?",
    "choices": [
      "The AP management VLAN",
      "The native VLAN of the Internet",
      "Every client VLAN at once",
      "The OSPF router ID"
    ],
    "answer": 0,
    "explain": "Correct: The AP management interface is in the management VLAN. Distractors: \"The native VLAN of the Internet\" is wrong because the Internet native VLAN is unrelated \"Every client VLAN at once\" is wrong because the AP does not need an address in every client VLAN for local mode management \"The OSPF router ID\" is wrong because the router ID is not the AP address"
  },
{
    "id": "a-107",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does the switch default gateway do?",
    "choices": [
      "Sets the native VLAN",
      "Elects the STP root",
      "Lets the switch send management traffic to other subnets",
      "Routes user VLANs by itself on a Layer 2 switch"
    ],
    "answer": 2,
    "explain": "Correct: The gateway is for the switch's own off-subnet management. Distractors: \"Sets the native VLAN\" is wrong because the gateway does not set the native VLAN \"Elects the STP root\" is wrong because STP uses bridge ID \"Routes user VLANs by itself on a Layer 2 switch\" is wrong because a Layer 2 switch does not route user VLANs because of the default gateway"
  },
{
    "id": "a-108",
    "domain": "access",
    "topic": "2.9",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "On a WLC, a WLAN is mapped to an interface. What does that mapping decide?",
    "choices": [
      "The switch hostname",
      "The VLAN and subnet used by clients on that WLAN",
      "The OSPF area",
      "The STP root"
    ],
    "answer": 1,
    "explain": "Correct: The interface mapping places WLAN clients into a VLAN. Distractors: \"The switch hostname\" is wrong because hostname is unrelated \"The OSPF area\" is wrong because OSPF area is a routing setting \"The STP root\" is wrong because STP root is a switch setting"
  },
{
    "id": "a-109",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "VLAN 10 exists on SW1 but not on SW2. The trunk allows VLAN 10. Can SW2 forward VLAN 10 to its access ports?",
    "choices": [
      "No, SW2 must have VLAN 10 in its VLAN database",
      "Yes, the trunk creates the VLAN on SW2",
      "Yes, because VLAN 1 carries it",
      "Yes, because CDP creates VLANs"
    ],
    "answer": 0,
    "explain": "Correct: A switch forwards a VLAN only if that VLAN exists locally. Distractors: \"Yes, the trunk creates the VLAN on SW2\" is wrong because a trunk does not create missing VLANs \"Yes, because VLAN 1 carries it\" is wrong because VLAN 1 does not carry VLAN 10 \"Yes, because CDP creates VLANs\" is wrong because CDP does not create VLANs"
  },
{
    "id": "a-110",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which feature lets an access port skip listening and learning?",
    "choices": [
      "PortFast",
      "Root Guard",
      "Loop Guard",
      "LACP"
    ],
    "answer": 0,
    "explain": "Correct: PortFast moves an edge port to forwarding quickly. Distractors: \"Root Guard\" is wrong because Root Guard protects root placement \"Loop Guard\" is wrong because Loop Guard protects against missing BPDUs \"LACP\" is wrong because LACP bundles links"
  },
{
    "id": "a-111",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "DTP desirable on both ends of a link usually results in what?",
    "choices": [
      "An access port",
      "A routed port",
      "An err-disabled port",
      "A trunk"
    ],
    "answer": 3,
    "explain": "Correct: desirable/desirable forms a trunk. Distractors: \"An access port\" is wrong because access would require access mode or no negotiation \"A routed port\" is wrong because routed mode needs no switchport \"An err-disabled port\" is wrong because DTP does not err-disable the port by itself"
  },
{
    "id": "a-112",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why must EtherChannel member ports use the same allowed VLAN list?",
    "choices": [
      "It deletes VLAN 1",
      "It disables CDP",
      "A mismatch can keep the bundle from forming",
      "It changes the OSPF RID"
    ],
    "answer": 2,
    "explain": "Correct: Member ports must match key Layer 2 settings. Distractors: \"It deletes VLAN 1\" is wrong because VLAN 1 is not deleted \"It disables CDP\" is wrong because CDP can stay enabled \"It changes the OSPF RID\" is wrong because OSPF RID is unrelated"
  },
{
    "id": "a-113",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The root bridge has all of its ports in which role?",
    "choices": [
      "Backup only",
      "Designated",
      "Root",
      "Alternate"
    ],
    "answer": 1,
    "explain": "Correct: The root bridge has no root port, and its forwarding ports are designated. Distractors: \"Backup only\" is wrong because backup is not the role of every root-bridge port \"Root\" is wrong because root ports exist on non-root switches \"Alternate\" is wrong because alternate ports are backups on non-root switches"
  },
{
    "id": "a-115",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "In split-MAC, which functions stay on the AP?",
    "choices": [
      "All WLAN policy and RF management",
      "DHCP for the whole campus",
      "OSPF route calculation",
      "Real-time functions such as acknowledgements and beacons"
    ],
    "answer": 3,
    "explain": "Correct: The AP keeps time-sensitive RF work. The controller keeps management functions. Distractors: \"All WLAN policy and RF management\" is wrong because policy and RF management are centralized \"DHCP for the whole campus\" is wrong because DHCP is a separate service \"OSPF route calculation\" is wrong because OSPF is not an AP function"
  },
{
    "id": "a-117",
    "domain": "access",
    "topic": "2.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "CDP shows a neighbor, but the local port is down. What should you trust?",
    "choices": [
      "The native VLAN name",
      "The interface status, because a stale CDP entry can remain until the holdtime expires",
      "The CDP entry over the interface status",
      "The hostname only"
    ],
    "answer": 1,
    "explain": "Correct: CDP entries age out after the holdtime. Distractors: \"The native VLAN name\" is wrong because VLAN name does not prove the link is up \"The CDP entry over the interface status\" is wrong because interface status is the live state \"The hostname only\" is wrong because hostname does not prove the link is up"
  },
{
    "id": "a-118",
    "domain": "access",
    "topic": "2.4",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two LACP mode pairs form a channel? Choose two.",
    "choices": [
      "active and active",
      "active and passive",
      "passive and passive",
      "on and active"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: At least one side must be active. Distractors: \"passive and passive\" is wrong because passive/passive does not initiate LACP. \"on and active\" is wrong because on does not speak LACP."
  },
{
    "id": "a-119",
    "domain": "access",
    "topic": "2.5",
    "kind": "multi",
    "difficulty": "hard",
    "prompt": "Which two features belong on a switch-to-switch trunk rather than a PC port? Choose two.",
    "choices": [
      "Root Guard on a port that must not become root-facing",
      "An EtherChannel bundle",
      "PortFast",
      "BPDU Guard"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Root Guard and EtherChannel are inter-switch tools. PortFast and BPDU Guard are edge tools. Distractors: \"PortFast\" is wrong because PortFast is for end-host ports. \"BPDU Guard\" is wrong because BPDU Guard is for end-host ports."
  },
{
    "id": "a-120",
    "domain": "access",
    "topic": "2.5",
    "kind": "order",
    "difficulty": "medium",
    "prompt": "Order classic STP port states after Blocking for a port that will forward.",
    "orderItems": [
      "Listening",
      "Learning",
      "Forwarding"
    ],
    "orderAnswer": [
      0,
      1,
      2
    ],
    "explain": "Correct order: Listening \u2192 Learning \u2192 Forwarding. After Blocking, classic STP moves through Listening and Learning before Forwarding. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "a-121",
    "domain": "access",
    "topic": "2.2",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each trunk item to its meaning.",
    "matchLeft": [
      "Native VLAN",
      "Allowed list",
      "802.1Q tag"
    ],
    "matchRight": [
      "VLANs permitted on the trunk",
      "VLAN carried untagged",
      "4-byte field that identifies the VLAN"
    ],
    "matchAnswer": [
      1,
      0,
      2
    ],
    "explain": "The native VLAN is untagged, the allowed list limits VLANs, and the tag carries the VLAN ID."
  },
{
    "id": "a-122",
    "domain": "access",
    "topic": "2.4",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Why is the port channel down?",
    "exhibit": "SW1# show etherchannel summary\n1 Po1(SD) LACP Gi0/1(I) Gi0/2(I)\nChannel-group 1 is not bundled: local mode passive, neighbor mode passive.",
    "choices": [
      "Both sides are LACP passive",
      "The ports are access ports",
      "OSPF is down",
      "The native VLAN is 99"
    ],
    "answer": 0,
    "explain": "Correct: passive/passive does not form an LACP bundle. SD and I mean the channel is down and the ports are standalone. Distractors: \"The ports are access ports\" is wrong because the exhibit is about channel mode \"OSPF is down\" is wrong because OSPF is not shown \"The native VLAN is 99\" is wrong because the native VLAN is not the cause in this exhibit"
  },
{
    "id": "a-123",
    "domain": "access",
    "topic": "2.2",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which native VLAN mismatch is present?",
    "exhibit": "SW1 Gi0/1 native VLAN 99\nSW2 Gi0/1 native VLAN 1\n%CDP-4-NATIVE_VLAN_MISMATCH",
    "choices": [
      "SW1 uses 99 and SW2 uses 1",
      "Both use VLAN 99",
      "The trunk is down",
      "CDP is disabled"
    ],
    "answer": 0,
    "explain": "Correct: The exhibit shows native VLAN 99 on SW1 and 1 on SW2. Distractors: \"Both use VLAN 99\" is wrong because the two ends do not both use 99 \"The trunk is down\" is wrong because the mismatch message appears while the link is up \"CDP is disabled\" is wrong because the mismatch message means CDP is running"
  },
{
    "id": "a-124",
    "domain": "access",
    "topic": "2.1",
    "kind": "simlet",
    "difficulty": "easy",
    "prompt": "Refer to the exhibit. Which VLAN is Gi0/2 in?",
    "exhibit": "VLAN Name Status Ports\n1 default active Gi0/1\n10 SALES active Gi0/2",
    "choices": [
      "10",
      "1",
      "20",
      "99"
    ],
    "answer": 0,
    "explain": "Correct: Gi0/2 is listed under VLAN 10. Distractors: \"1\" is wrong because Gi0/1 is in VLAN 1 \"20\" is wrong because VLAN 20 is not shown \"99\" is wrong because VLAN 99 is not shown"
  },
{
    "id": "a-130",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is an SVI?",
    "choices": [
      "A wireless SSID",
      "A syslog facility",
      "A Layer 3 interface for a VLAN",
      "A trunk encapsulation"
    ],
    "answer": 2,
    "explain": "Correct: A switch virtual interface routes for a VLAN. Distractors: \"A wireless SSID\" is wrong because SSID is wireless \"A syslog facility\" is wrong because facility is syslog \"A trunk encapsulation\" is wrong because trunk encapsulation is 802.1Q"
  },
{
    "id": "a-131",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An SVI stays down. The VLAN exists, but no access port in that VLAN is up. What is a common cause?",
    "choices": [
      "NTP is off",
      "The VLAN has no active port, so the SVI line protocol stays down",
      "OSPF is missing",
      "The hostname is unset"
    ],
    "answer": 1,
    "explain": "Correct: An SVI needs the VLAN to be active with at least one up port. Distractors: \"NTP is off\" is wrong because NTP is unrelated \"OSPF is missing\" is wrong because OSPF is not required for the SVI to come up \"The hostname is unset\" is wrong because hostname is unrelated"
  },
{
    "id": "a-132",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command forces a port to trunk and stops DTP negotiation?",
    "choices": [
      "switchport mode trunk and switchport nonegotiate",
      "switchport mode access",
      "switchport mode dynamic auto",
      "no switchport"
    ],
    "answer": 0,
    "explain": "Correct: Trunk mode plus nonegotiate forms a static trunk. Distractors: \"switchport mode access\" is wrong because access mode does not trunk \"switchport mode dynamic auto\" is wrong because dynamic auto waits for the other side \"no switchport\" is wrong because no switchport makes a routed port"
  },
{
    "id": "a-133",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the default native VLAN on a Cisco trunk?",
    "choices": [
      "0",
      "99",
      "4094",
      "1"
    ],
    "answer": 3,
    "explain": "Correct: The default native VLAN is 1. Distractors: \"0\" is wrong because 0 is not the default \"99\" is wrong because 99 is a common hardened choice, not the default \"4094\" is wrong because 4094 is not the default"
  },
{
    "id": "a-134",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command creates a Layer 2 EtherChannel with LACP active?",
    "choices": [
      "channel-group 1 mode desirable",
      "switchport mode trunk only",
      "channel-group 1 mode active",
      "channel-group 1 mode on"
    ],
    "answer": 2,
    "explain": "Correct: active is an LACP mode. Distractors: \"channel-group 1 mode desirable\" is wrong because desirable is PAgP \"switchport mode trunk only\" is wrong because trunk mode alone does not bundle ports \"channel-group 1 mode on\" is wrong because on is static"
  },
{
    "id": "a-135",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the default STP mode on many modern Cisco switches?",
    "choices": [
      "STP disabled",
      "Rapid PVST+",
      "PVST+ only",
      "MST only"
    ],
    "answer": 1,
    "explain": "Correct: Current Catalyst switches commonly default to Rapid PVST+. Distractors: \"STP disabled\" is wrong because STP is enabled by default \"PVST+ only\" is wrong because classic PVST+ is older \"MST only\" is wrong because MST is optional"
  },
{
    "id": "a-136",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "BPDU Guard err-disables a port when what happens?",
    "choices": [
      "The port receives a BPDU",
      "The port receives a data frame",
      "The port loses its VLAN",
      "The port learns a MAC"
    ],
    "answer": 0,
    "explain": "Correct: BPDU Guard protects edge ports from switches. Distractors: \"The port receives a data frame\" is wrong because data frames are normal \"The port loses its VLAN\" is wrong because VLAN changes do not trigger BPDU Guard \"The port learns a MAC\" is wrong because MAC learning is normal"
  },
{
    "id": "a-137",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A switch has priority 32768 and VLAN 10. What is the bridge priority shown with the extended system ID?",
    "choices": [
      "32768",
      "10",
      "24576",
      "32778"
    ],
    "answer": 3,
    "explain": "Correct: The displayed priority is 32768 plus the VLAN ID 10. Distractors: \"32768\" is wrong because 32768 is the base priority before the VLAN is added \"10\" is wrong because 10 is the VLAN, not the full priority \"24576\" is wrong because 24576 is a root-primary style priority before the VLAN is added"
  },
{
    "id": "a-139",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a WLC management interface do?",
    "choices": [
      "Assigns OSPF costs",
      "Provides management access to the controller",
      "Forwards every client VLAN as a trunk by itself",
      "Elects the STP root"
    ],
    "answer": 1,
    "explain": "Correct: The management interface is for controller administration. Distractors: \"Assigns OSPF costs\" is wrong because OSPF cost is routing \"Forwards every client VLAN as a trunk by itself\" is wrong because client VLANs use dynamic interfaces \"Elects the STP root\" is wrong because STP is on switches"
  },
{
    "id": "a-140",
    "domain": "access",
    "topic": "2.7",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which cable type is typical between an AP and an access switch?",
    "choices": [
      "A serial WAN cable",
      "Copper Ethernet",
      "A console cable",
      "A stack cable only"
    ],
    "answer": 1,
    "explain": "Correct: APs usually connect with copper Ethernet and often use PoE. Distractors: \"A serial WAN cable\" is wrong because serial WAN is not the AP access link \"A console cable\" is wrong because a console cable is for CLI \"A stack cable only\" is wrong because stack cables join switches"
  },
{
    "id": "a-141",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command sets the Layer 2 switch default gateway?",
    "choices": [
      "ip default-gateway",
      "ip route 0.0.0.0 0.0.0.0",
      "ip routing",
      "standby 1 ip"
    ],
    "answer": 0,
    "explain": "Correct: A Layer 2 switch uses ip default-gateway. Distractors: \"ip route 0.0.0.0 0.0.0.0\" is wrong because ip route is for a Layer 3 device \"ip routing\" is wrong because ip routing enables Layer 3 forwarding \"standby 1 ip\" is wrong because standby configures HSRP"
  },
{
    "id": "a-142",
    "domain": "access",
    "topic": "2.9",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does a WLAN profile name identify on the controller?",
    "choices": [
      "The OSPF process",
      "The STP root",
      "The switch stack",
      "The WLAN configuration object"
    ],
    "answer": 3,
    "explain": "Correct: The profile name identifies the WLAN on the WLC. Distractors: \"The OSPF process\" is wrong because OSPF is routing \"The STP root\" is wrong because STP is switching \"The switch stack\" is wrong because stacking is switch hardware"
  },
{
    "id": "a-143",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command creates an SVI for VLAN 10?",
    "choices": [
      "switchport access vlan 10",
      "interface gi0/1",
      "interface vlan 10",
      "vlan 10"
    ],
    "answer": 2,
    "explain": "Correct: interface vlan 10 creates the SVI. Distractors: \"switchport access vlan 10\" is wrong because access vlan assigns a port \"interface gi0/1\" is wrong because gi0/1 is a physical interface \"vlan 10\" is wrong because vlan 10 creates the Layer 2 VLAN"
  },
{
    "id": "a-144",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which port role is the best path from a non-root switch toward the root?",
    "choices": [
      "Disabled port",
      "Root port",
      "Designated port",
      "Alternate port"
    ],
    "answer": 1,
    "explain": "Correct: Each non-root switch has one root port. Distractors: \"Disabled port\" is wrong because disabled ports do not participate \"Designated port\" is wrong because designated ports forward on a segment \"Alternate port\" is wrong because alternate ports are backups"
  },
{
    "id": "a-145",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The native VLAN should not be a user VLAN. Why?",
    "choices": [
      "Untagged frames and control traffic can otherwise mix with user traffic",
      "The native VLAN cannot carry any frames",
      "OSPF requires native VLAN 99",
      "CDP disables user VLANs"
    ],
    "answer": 0,
    "explain": "Correct: Best practice keeps the native VLAN unused by users. Distractors: \"The native VLAN cannot carry any frames\" is wrong because the native VLAN does carry untagged frames \"OSPF requires native VLAN 99\" is wrong because OSPF does not require native VLAN 99 \"CDP disables user VLANs\" is wrong because CDP does not disable user VLANs"
  },
{
    "id": "a-146",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "show etherchannel summary shows Po1(SD). What does SD mean?",
    "choices": [
      "The port channel is up",
      "The ports are Layer 3",
      "OSPF is in area 0",
      "The port channel is down"
    ],
    "answer": 3,
    "explain": "Correct: S means Layer 2 and D means down. SU means the Layer 2 channel is up. Distractors: \"The port channel is up\" is wrong because up would be U \"The ports are Layer 3\" is wrong because Layer 3 would be R \"OSPF is in area 0\" is wrong because OSPF is unrelated"
  },
{
    "id": "a-147",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Loop Guard and Root Guard should not be enabled on the same port. What is the practical reason?",
    "choices": [
      "Both delete VLANs",
      "Both change the native VLAN",
      "They protect opposite failure cases and can conflict on one port",
      "Both disable CDP"
    ],
    "answer": 2,
    "explain": "Correct: Root Guard and Loop Guard are applied on different port roles. Distractors: \"Both delete VLANs\" is wrong because neither deletes VLANs \"Both change the native VLAN\" is wrong because neither sets the native VLAN \"Both disable CDP\" is wrong because neither feature exists to disable CDP"
  },
{
    "id": "a-148",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An autonomous AP differs from a lightweight AP in what way?",
    "choices": [
      "A WLC replaces Ethernet",
      "An autonomous AP is configured individually and does not require a WLC",
      "An autonomous AP cannot use an SSID",
      "A lightweight AP has no radio"
    ],
    "answer": 1,
    "explain": "Correct: Autonomous APs are standalone. Lightweight APs are managed by a controller. Distractors: \"A WLC replaces Ethernet\" is wrong because a WLC does not replace Ethernet \"An autonomous AP cannot use an SSID\" is wrong because autonomous APs still use SSIDs \"A lightweight AP has no radio\" is wrong because lightweight APs have radios"
  },
{
    "id": "a-149",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command shows access ports grouped by VLAN?",
    "choices": [
      "show vlan brief",
      "show ip route",
      "show ip ospf neighbor",
      "show ntp status"
    ],
    "answer": 0,
    "explain": "Correct: show vlan brief lists VLANs and access ports. Distractors: \"show ip route\" is wrong because show ip route is routing \"show ip ospf neighbor\" is wrong because show ip ospf neighbor is OSPF \"show ntp status\" is wrong because show ntp status is time"
  },
{
    "id": "a-150",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The management SVI is in VLAN 99. What must be true for remote SSH to work?",
    "choices": [
      "VLAN 99 must be active and reachable, and the switch needs an address and gateway",
      "VLAN 99 must be the native VLAN on every trunk",
      "OSPF must be enabled on the PC",
      "PortFast must be disabled"
    ],
    "answer": 0,
    "explain": "Correct: Management needs a working SVI, addressing, and a path back. Distractors: \"VLAN 99 must be the native VLAN on every trunk\" is wrong because the native VLAN does not have to be 99 \"OSPF must be enabled on the PC\" is wrong because the PC does not run OSPF for SSH \"PortFast must be disabled\" is wrong because PortFast is unrelated"
  },
{
    "id": "a-151",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does the extended system ID add to the bridge priority?",
    "choices": [
      "The port number",
      "The OSPF cost",
      "The native VLAN only",
      "The VLAN ID"
    ],
    "answer": 3,
    "explain": "Correct: PVST+ adds the VLAN ID to the priority. Distractors: \"The port number\" is wrong because port number is part of the port ID \"The OSPF cost\" is wrong because OSPF cost is routing \"The native VLAN only\" is wrong because the native VLAN is not the system ID"
  },
{
    "id": "a-152",
    "domain": "access",
    "topic": "2.5",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two statements about Rapid PVST+ are true? Choose two.",
    "choices": [
      "It runs one spanning tree per VLAN",
      "It converges faster than classic STP",
      "It elects one root for the entire switch regardless of VLAN",
      "It disables BPDUs"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Rapid PVST+ is per VLAN and uses RSTP convergence. Distractors: \"It elects one root for the entire switch regardless of VLAN\" is wrong because Each VLAN can have its own root. \"It disables BPDUs\" is wrong because BPDUs are still used."
  },
{
    "id": "a-153",
    "domain": "access",
    "topic": "2.4",
    "kind": "order",
    "difficulty": "medium",
    "prompt": "Order the checks that must match before an EtherChannel forms.",
    "orderItems": [
      "Same speed and duplex",
      "Same switchport mode and VLAN settings",
      "Compatible channel mode"
    ],
    "orderAnswer": [
      0,
      1,
      2
    ],
    "explain": "Correct order: Same speed and duplex \u2192 Same switchport mode and VLAN settings \u2192 Compatible channel mode. Members must match Layer 2 settings, and the channel mode must be compatible. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "a-154",
    "domain": "access",
    "topic": "2.5",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each STP protection to its trigger.",
    "matchLeft": [
      "BPDU Guard",
      "Root Guard",
      "PortFast"
    ],
    "matchRight": [
      "Superior BPDU on a port that must not face a new root",
      "BPDU received on an edge port",
      "Edge port that skips listening and learning"
    ],
    "matchAnswer": [
      1,
      0,
      2
    ],
    "explain": "BPDU Guard reacts to any BPDU on an edge port. Root Guard reacts to a superior BPDU. PortFast speeds edge convergence."
  },
{
    "id": "a-155",
    "domain": "access",
    "topic": "2.5",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Is this switch the root for VLAN 10?",
    "exhibit": "VLAN0010\n  Root ID Priority 24586\n  Bridge ID Priority 32778 (priority 32768 sys-id-ext 10)\n  This bridge is not the root",
    "choices": [
      "No",
      "Yes",
      "Only if the native VLAN is 10",
      "Only if OSPF is enabled"
    ],
    "answer": 0,
    "explain": "Correct: The bridge priority is higher than the root priority, and the exhibit says it is not the root. Distractors: \"Yes\" is wrong because the exhibit says it is not the root \"Only if the native VLAN is 10\" is wrong because native VLAN does not elect the root \"Only if OSPF is enabled\" is wrong because OSPF does not elect the STP root"
  },
{
    "id": "a-156",
    "domain": "access",
    "topic": "2.2",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which VLANs are allowed?",
    "exhibit": "Port Vlans allowed on trunk\nGi0/1 10,20,30",
    "choices": [
      "10, 20, and 30",
      "Only VLAN 1",
      "All VLANs",
      "Only VLAN 99"
    ],
    "answer": 0,
    "explain": "Correct: The allowed list is 10,20,30. Distractors: \"Only VLAN 1\" is wrong because VLAN 1 is not the listed set \"All VLANs\" is wrong because the list is limited \"Only VLAN 99\" is wrong because VLAN 99 is not listed"
  },
{
    "id": "a-157",
    "domain": "access",
    "topic": "2.4",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which protocol formed the channel?",
    "exhibit": "Group Port-channel Protocol Ports\n1 Po1(SU) LACP Gi0/1(P) Gi0/2(P)",
    "choices": [
      "LACP",
      "PAgP",
      "Static on",
      "DTP"
    ],
    "answer": 0,
    "explain": "Correct: The protocol column shows LACP, and SU means the channel is up. Distractors: \"PAgP\" is wrong because PAgP is not shown \"Static on\" is wrong because static on would show a dash \"DTP\" is wrong because DTP is not the channel protocol"
  },
{
    "id": "a-160",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A voice VLAN is configured on an access port. How does the phone usually mark its frames?",
    "choices": [
      "Untagged, always",
      "With an OSPF header",
      "With a native VLAN name",
      "With an 802.1Q tag for the voice VLAN"
    ],
    "answer": 3,
    "explain": "Correct: Cisco IP phones tag voice frames. Distractors: \"Untagged, always\" is wrong because the PC behind the phone usually sends untagged data \"With an OSPF header\" is wrong because OSPF is not the voice tag \"With a native VLAN name\" is wrong because the VLAN name is not the tag"
  },
{
    "id": "a-161",
    "domain": "access",
    "topic": "2.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Both trunk ends use native VLAN 99, but one allowed list omits VLAN 99. What can happen?",
    "choices": [
      "The switch deletes VLAN 1",
      "SSH keys are erased",
      "Native VLAN traffic may not pass as expected",
      "OSPF elects a new DR"
    ],
    "answer": 2,
    "explain": "Correct: The native VLAN should be allowed on the trunk. Distractors: \"The switch deletes VLAN 1\" is wrong because VLAN 1 is not deleted \"SSH keys are erased\" is wrong because SSH keys are unrelated \"OSPF elects a new DR\" is wrong because OSPF is unrelated"
  },
{
    "id": "a-162",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command enables Rapid PVST+?",
    "choices": [
      "no spanning-tree",
      "spanning-tree mode rapid-pvst",
      "spanning-tree mode mst",
      "spanning-tree portfast"
    ],
    "answer": 1,
    "explain": "Correct: rapid-pvst selects Rapid PVST+. Distractors: \"no spanning-tree\" is wrong because no spanning-tree disables STP \"spanning-tree mode mst\" is wrong because mst selects MST \"spanning-tree portfast\" is wrong because portfast is per port"
  },
{
    "id": "a-163",
    "domain": "access",
    "topic": "2.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "PAgP auto on both ends forms a channel. True or false?",
    "choices": [
      "False, auto/auto does not initiate PAgP",
      "True, auto always bundles",
      "True, if the native VLAN matches",
      "True, if CDP is enabled"
    ],
    "answer": 0,
    "explain": "Correct: At least one side must be desirable. Distractors: \"True, auto always bundles\" is wrong because auto waits for the other side \"True, if the native VLAN matches\" is wrong because native VLAN is a separate check \"True, if CDP is enabled\" is wrong because CDP does not negotiate PAgP"
  },
{
    "id": "a-164",
    "domain": "access",
    "topic": "2.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command shows CDP neighbors with IP addresses?",
    "choices": [
      "show cdp neighbors",
      "show vlan brief",
      "show ip route",
      "show cdp neighbors detail"
    ],
    "answer": 3,
    "explain": "Correct: The detail form includes the neighbor IP address. Distractors: \"show cdp neighbors\" is wrong because the summary form omits some details \"show vlan brief\" is wrong because vlan brief shows VLANs \"show ip route\" is wrong because ip route shows routes"
  },
{
    "id": "a-165",
    "domain": "access",
    "topic": "2.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a CAPWAP tunnel carry between a lightweight AP and a WLC?",
    "choices": [
      "Only OSPF hellos",
      "Only syslog",
      "Control traffic and, in local mode, client data",
      "Only STP BPDUs"
    ],
    "answer": 2,
    "explain": "Correct: CAPWAP carries AP control and client traffic to the controller. Distractors: \"Only OSPF hellos\" is wrong because OSPF is routing \"Only syslog\" is wrong because syslog is logging \"Only STP BPDUs\" is wrong because BPDUs are spanning tree"
  },
{
    "id": "a-166",
    "domain": "access",
    "topic": "2.8",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command shows the switch management IP on an SVI?",
    "choices": [
      "show etherchannel summary",
      "show ip interface brief",
      "show vlan brief",
      "show spanning-tree"
    ],
    "answer": 1,
    "explain": "Correct: The SVI address appears in show ip interface brief. Distractors: \"show etherchannel summary\" is wrong because etherchannel shows bundles \"show vlan brief\" is wrong because vlan brief shows ports \"show spanning-tree\" is wrong because spanning-tree shows STP"
  },
{
    "id": "a-167",
    "domain": "access",
    "topic": "2.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Router-on-a-stick uses what on the router?",
    "choices": [
      "Subinterfaces with 802.1Q encapsulation",
      "Access ports only",
      "A native VLAN name only",
      "An EtherChannel to each PC"
    ],
    "answer": 0,
    "explain": "Correct: Each VLAN is a subinterface tagged with dot1Q. Distractors: \"Access ports only\" is wrong because router ports are not switch access ports \"A native VLAN name only\" is wrong because a VLAN name does not route \"An EtherChannel to each PC\" is wrong because PCs do not each need an EtherChannel"
  },
{
    "id": "a-168",
    "domain": "access",
    "topic": "2.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The root bridge priority is 24576 plus the VLAN ID. Which command commonly produces that priority?",
    "choices": [
      "spanning-tree portfast",
      "switchport mode trunk",
      "channel-group 1 mode active",
      "spanning-tree vlan X root primary"
    ],
    "answer": 3,
    "explain": "Correct: root primary sets the priority to 24576 when that is enough to win. Distractors: \"spanning-tree portfast\" is wrong because portfast is an edge feature \"switchport mode trunk\" is wrong because trunk mode is unrelated \"channel-group 1 mode active\" is wrong because EtherChannel is unrelated"
  },
{
    "id": "a-169",
    "domain": "access",
    "topic": "2.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A FlexConnect AP can switch client traffic locally. What does that mean?",
    "choices": [
      "The AP becomes the STP root",
      "The AP replaces the DHCP server",
      "Client traffic can be placed on the local switch VLAN without tunneling every frame to the WLC",
      "The AP disables the SSID"
    ],
    "answer": 2,
    "explain": "Correct: FlexConnect can locally switch WLANs. Distractors: \"The AP becomes the STP root\" is wrong because STP root is a switch role \"The AP replaces the DHCP server\" is wrong because DHCP can still be a separate server \"The AP disables the SSID\" is wrong because the SSID remains"
  },
{
    "id": "a-170",
    "domain": "access",
    "topic": "2.2",
    "kind": "multi",
    "difficulty": "hard",
    "prompt": "Which two settings should match on both ends of a trunk? Choose two.",
    "choices": [
      "Native VLAN",
      "Allowed VLAN list",
      "OSPF process ID",
      "HSRP priority"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Native VLAN and allowed VLANs must be consistent on the trunk. Distractors: \"OSPF process ID\" is wrong because OSPF process ID is local. \"HSRP priority\" is wrong because HSRP priority is a gateway setting."
  },
{
    "id": "a-171",
    "domain": "access",
    "topic": "2.1",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which command created the voice VLAN on the port?",
    "exhibit": "Switchport: Enabled\nAdministrative Mode: static access\nAccess Mode VLAN: 10\nVoice VLAN: 20",
    "choices": [
      "switchport voice vlan 20",
      "switchport access vlan 20",
      "switchport trunk native vlan 20",
      "vlan 10"
    ],
    "answer": 0,
    "explain": "Correct: The voice VLAN line shows 20. Distractors: \"switchport access vlan 20\" is wrong because access VLAN is 10 \"switchport trunk native vlan 20\" is wrong because native VLAN is a trunk setting \"vlan 10\" is wrong because vlan 10 creates the data VLAN"
  },
{
    "id": "c-001",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "In show ip route, what does the code C mean?",
    "choices": [
      "Static",
      "OSPF",
      "EIGRP only",
      "Connected"
    ],
    "answer": 3,
    "explain": "Correct: C marks a directly connected network. Distractors: \"Static\" is wrong because static routes use S \"OSPF\" is wrong because OSPF routes use O \"EIGRP only\" is wrong because EIGRP uses D, and the question is about C"
  },
{
    "id": "c-002",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A route shows [110/2]. What do those numbers mean?",
    "choices": [
      "Hello timer 110 and dead timer 2",
      "MTU 110 and bandwidth 2",
      "Administrative distance 110 and metric 2",
      "Prefix length 110 and VLAN 2"
    ],
    "answer": 2,
    "explain": "Correct: The first number is AD and the second is the protocol metric. Distractors: \"Hello timer 110 and dead timer 2\" is wrong because hello and dead timers are not shown in that bracket \"MTU 110 and bandwidth 2\" is wrong because MTU and bandwidth are interface values \"Prefix length 110 and VLAN 2\" is wrong because prefix length is written after the slash"
  },
{
    "id": "c-005",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Two routes to the same prefix come from OSPF and a static route. Which one is preferred?",
    "choices": [
      "The OSPF route, because dynamic protocols always win",
      "Both, because AD is ignored",
      "Neither, because connected routes are required",
      "The static route, because its AD is lower"
    ],
    "answer": 3,
    "explain": "Correct: Static AD is 1 and OSPF AD is 110. Lower AD wins when prefix length is equal. Distractors: \"The OSPF route, because dynamic protocols always win\" is wrong because dynamic protocols do not automatically beat a static route \"Both, because AD is ignored\" is wrong because AD is used after prefix length \"Neither, because connected routes are required\" is wrong because a connected route is preferred only for a directly connected prefix"
  },
{
    "id": "c-006",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command creates a default route via 203.0.113.1?",
    "choices": [
      "ip default-network 0.0.0.0",
      "router ospf 1",
      "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
      "ip route 203.0.113.1 255.255.255.255 0.0.0.0"
    ],
    "answer": 2,
    "explain": "Correct: A default route uses prefix 0.0.0.0 and mask 0.0.0.0. Distractors: \"ip default-network 0.0.0.0\" is wrong because ip default-network needs a classful network, not 0.0.0.0 \"router ospf 1\" is wrong because router ospf starts a routing process and does not create a static default \"ip route 203.0.113.1 255.255.255.255 0.0.0.0\" is wrong because that command reverses the prefix and next hop"
  },
{
    "id": "c-008",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which IPv6 command adds a default route via 2001:db8:12::2?",
    "choices": [
      "ipv6 route ::/0 2001:db8:12::2",
      "ip route 0.0.0.0 0.0.0.0 2001:db8:12::2",
      "ipv6 unicast-routing only",
      "ipv6 address ::/0"
    ],
    "answer": 0,
    "explain": "Correct: The IPv6 default prefix is ::/0. Distractors: \"ip route 0.0.0.0 0.0.0.0 2001:db8:12::2\" is wrong because ip route is the IPv4 command \"ipv6 unicast-routing only\" is wrong because ipv6 unicast-routing enables forwarding but does not create the default route \"ipv6 address ::/0\" is wrong because ::/0 is a route prefix, not an interface address"
  },
{
    "id": "c-009",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which OSPF state means the LSDBs are synchronized?",
    "choices": [
      "Init",
      "2-Way",
      "ExStart",
      "Full"
    ],
    "answer": 3,
    "explain": "Correct: Full means the databases are synchronized. Distractors: \"Init\" is wrong because Init means a hello was heard but two-way communication is not confirmed \"2-Way\" is wrong because 2-Way means bidirectional hellos, not a finished database exchange \"ExStart\" is wrong because ExStart is the start of database exchange"
  },
{
    "id": "c-010",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which two OSPF values must match, and which one is local?",
    "choices": [
      "Process ID and hostname must match; area is local",
      "Router ID and hostname must match; timers are local",
      "MTU never matters and area is local",
      "Area ID and timers must match; process ID is local"
    ],
    "answer": 3,
    "explain": "Correct: OSPF neighbors must share area and hello/dead timers. The process ID is locally significant. Distractors: \"Process ID and hostname must match; area is local\" is wrong because the process ID does not have to match \"Router ID and hostname must match; timers are local\" is wrong because hostnames do not have to match \"MTU never matters and area is local\" is wrong because MTU mismatches can stall the exchange, and the area must match"
  },
{
    "id": "c-011",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "On a broadcast segment, which OSPF router becomes DR?",
    "choices": [
      "The router with the lowest IP always",
      "The first router to send a ping",
      "The router with the highest OSPF priority, then the highest router ID",
      "The router with the lowest priority"
    ],
    "answer": 2,
    "explain": "Correct: DR election uses priority first, then router ID. Distractors: \"The router with the lowest IP always\" is wrong because the lowest IP does not win \"The first router to send a ping\" is wrong because a ping does not elect the DR \"The router with the lowest priority\" is wrong because the lowest priority loses"
  },
{
    "id": "c-012",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why configure a LAN interface as OSPF passive?",
    "choices": [
      "The router becomes the DR on every link",
      "The subnet stays advertised, but the router sends no hellos on that LAN",
      "The subnet is removed from OSPF",
      "The interface shuts down"
    ],
    "answer": 1,
    "explain": "Correct: Passive interfaces advertise the network without forming neighbor adjacencies. Distractors: \"The router becomes the DR on every link\" is wrong because passive prevents hellos, so the router does not elect a DR there \"The subnet is removed from OSPF\" is wrong because passive does not withdraw the connected subnet \"The interface shuts down\" is wrong because passive does not shut the interface"
  },
{
    "id": "c-013",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Default OSPF hello and dead timers on Ethernet are which pair?",
    "choices": [
      "Hello 10 seconds and dead 40 seconds",
      "Hello 30 and dead 120",
      "Hello 5 and dead 15",
      "Hello 40 and dead 10"
    ],
    "answer": 0,
    "explain": "Correct: Broadcast and point-to-point Ethernet use 10 and 40 by default. Distractors: \"Hello 30 and dead 120\" is wrong because 30/120 is the NBMA default \"Hello 5 and dead 15\" is wrong because 5/15 is not the Ethernet default \"Hello 40 and dead 10\" is wrong because the dead interval is longer than the hello interval"
  },
{
    "id": "c-015",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "HSRP priority is 100 by default. Which router becomes active?",
    "choices": [
      "The router with the lower virtual IP",
      "The router that is passive for OSPF",
      "The router with the higher priority",
      "The router with the lower priority"
    ],
    "answer": 2,
    "explain": "Correct: Higher HSRP priority wins the active role. Distractors: \"The router with the lower virtual IP\" is wrong because the virtual IP is shared and does not elect the active router \"The router that is passive for OSPF\" is wrong because OSPF passive state does not elect HSRP \"The router with the lower priority\" is wrong because lower priority becomes standby"
  },
{
    "id": "c-016",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "VRRP differs from HSRP in which way that CCNA expects you to know?",
    "choices": [
      "VRRP replaces the need for a default gateway",
      "VRRP is the open standard; HSRP is Cisco-proprietary",
      "VRRP cannot use a virtual IP",
      "HSRP is required for OSPF"
    ],
    "answer": 1,
    "explain": "Correct: VRRP is standards-based. HSRP is Cisco's FHRP. Distractors: \"VRRP replaces the need for a default gateway\" is wrong because hosts still need a default gateway \"VRRP cannot use a virtual IP\" is wrong because VRRP also uses a virtual IP \"HSRP is required for OSPF\" is wrong because OSPF does not require HSRP"
  },
{
    "id": "c-017",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A packet matches a connected route and a static route for the same prefix length. Which route is used?",
    "choices": [
      "The connected route, because its AD is 0",
      "The static route, because AD 1 is lower than 0",
      "Both, because connected routes are ignored",
      "The OSPF route only"
    ],
    "answer": 0,
    "explain": "Correct: Connected routes have AD 0, which beats static AD 1. Distractors: \"The static route, because AD 1 is lower than 0\" is wrong because AD 1 is higher than AD 0, so static does not win \"Both, because connected routes are ignored\" is wrong because connected routes are preferred \"The OSPF route only\" is wrong because OSPF is not in this comparison"
  },
{
    "id": "c-018",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does an L code mean in the routing table?",
    "choices": [
      "A leaked BGP route",
      "A LISP route only",
      "A loopback that is always down",
      "A local host route for the interface address"
    ],
    "answer": 3,
    "explain": "Correct: L is the /32 or /128 local route for the interface IP. Distractors: \"A leaked BGP route\" is wrong because BGP uses B \"A LISP route only\" is wrong because LISP is not the L code in the basic CCNA table \"A loopback that is always down\" is wrong because a loopback can be up and still show connected and local routes"
  },
{
    "id": "c-019",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "OSPF neighbors are stuck in ExStart or Exchange. Which mismatch is a common cause?",
    "choices": [
      "Process ID mismatch",
      "Banner mismatch",
      "MTU mismatch",
      "Hostname mismatch"
    ],
    "answer": 2,
    "explain": "Correct: An MTU mismatch can prevent the database exchange from finishing. Distractors: \"Process ID mismatch\" is wrong because process IDs do not have to match \"Banner mismatch\" is wrong because banners do not control OSPF exchange \"Hostname mismatch\" is wrong because hostnames do not have to match"
  },
{
    "id": "c-020",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A floating default route uses AD 10. The primary default uses AD 1 and is present. Which route is installed?",
    "choices": [
      "Both with equal cost",
      "Neither, because AD 10 is invalid",
      "The primary default with AD 1",
      "The floating route, because 10 is higher"
    ],
    "answer": 2,
    "explain": "Correct: The lower AD route is installed while it is available. Distractors: \"Both with equal cost\" is wrong because the routes do not share traffic when ADs differ \"Neither, because AD 10 is invalid\" is wrong because AD 10 is a valid administrative distance \"The floating route, because 10 is higher\" is wrong because a higher AD is less preferred"
  },
{
    "id": "c-021",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two conditions must match for OSPF neighbors? Choose two.",
    "choices": [
      "Area ID",
      "Hello and dead timers",
      "Process ID",
      "Hostname"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Area and timers must match. Process ID and hostname are local. Distractors: \"Process ID\" is wrong because the process ID is locally significant \"Hostname\" is wrong because hostnames do not have to match"
  },
{
    "id": "c-022",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "order",
    "difficulty": "medium",
    "prompt": "Order these OSPF states from earliest to fully adjacent.",
    "orderItems": [
      "Down",
      "Init",
      "2-Way",
      "ExStart",
      "Full"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3,
      4
    ],
    "explain": "Correct order: Down \u2192 Init \u2192 2-Way \u2192 ExStart \u2192 Full. Neighbors start Down, confirm hellos, then exchange databases and reach Full. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "c-026",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Why did the OSPF adjacency fail?",
    "exhibit": "R1# show ip ospf interface gi0/0\n  Internet Address 10.1.1.1/30, Area 0\n  Timer intervals configured, Hello 10, Dead 40\nR2# show ip ospf interface gi0/0\n  Internet Address 10.1.1.2/30, Area 1\n  Timer intervals configured, Hello 10, Dead 40",
    "choices": [
      "Hello timers differ",
      "The OSPF areas differ",
      "The link is a /24",
      "R1 has no IP address"
    ],
    "answer": 1,
    "explain": "Correct: R1 is in area 0 and R2 is in area 1, so the neighbors cannot form. Distractors: \"Hello timers differ\" is wrong because both exhibits show hello 10 and dead 40 \"The link is a /24\" is wrong because both addresses are in 10.1.1.0/30 \"R1 has no IP address\" is wrong because R1 shows 10.1.1.1/30"
  },
{
    "id": "c-027",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "show ip route displays O 10.2.2.0/24 [110/3] via 10.1.1.2. How was the route learned?",
    "choices": [
      "Static configuration",
      "Connected interface",
      "Local host route",
      "OSPF"
    ],
    "answer": 3,
    "explain": "Correct: The O code means OSPF. Distractors: \"Static configuration\" is wrong because static routes use S \"Connected interface\" is wrong because connected routes use C \"Local host route\" is wrong because local routes use L"
  },
{
    "id": "c-028",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the first criterion a router uses to choose among matching routes?",
    "choices": [
      "Highest AD",
      "Alphabetical next hop",
      "Longest prefix match",
      "Lowest metric only"
    ],
    "answer": 2,
    "explain": "Correct: The most specific matching prefix wins first. Distractors: \"Highest AD\" is wrong because higher AD is worse \"Alphabetical next hop\" is wrong because next-hop spelling is not a selection rule \"Lowest metric only\" is wrong because metric is compared only among routes from the same protocol after prefix and AD"
  },
{
    "id": "c-029",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A static route points to a next hop that is not reachable. What happens to that route?",
    "choices": [
      "It changes the interface MAC",
      "It is not installed in the routing table",
      "It becomes a connected route",
      "It becomes the default route automatically"
    ],
    "answer": 1,
    "explain": "Correct: A static route needs a reachable next hop or exit interface. Distractors: \"It changes the interface MAC\" is wrong because it does not change the MAC address \"It becomes a connected route\" is wrong because it does not become connected \"It becomes the default route automatically\" is wrong because it does not become a default route"
  },
{
    "id": "c-030",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the OSPF router ID used for?",
    "choices": [
      "To encrypt SSH",
      "To identify the router in the OSPF domain",
      "To set the interface MTU",
      "To choose the native VLAN"
    ],
    "answer": 1,
    "explain": "Correct: The router ID uniquely identifies the OSPF router. Distractors: \"To encrypt SSH\" is wrong because SSH uses RSA keys \"To set the interface MTU\" is wrong because MTU is an interface setting \"To choose the native VLAN\" is wrong because the native VLAN is a trunk setting"
  },
{
    "id": "c-031",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "No router ID is configured, and no loopback exists. Which address does OSPF prefer?",
    "choices": [
      "The highest IP address on an up interface",
      "The lowest MAC address",
      "The native VLAN number",
      "The lowest interface IP"
    ],
    "answer": 0,
    "explain": "Correct: Without a manual RID or loopback, OSPF uses the highest active interface IP. Distractors: \"The lowest MAC address\" is wrong because MAC address is not the OSPF RID selection \"The native VLAN number\" is wrong because the native VLAN is not the RID \"The lowest interface IP\" is wrong because the lowest IP is not preferred"
  },
{
    "id": "c-032",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which OSPF network type is the default on Ethernet?",
    "choices": [
      "Point-to-point",
      "NBMA",
      "Point-to-multipoint",
      "Broadcast"
    ],
    "answer": 3,
    "explain": "Correct: Ethernet defaults to the broadcast network type, which elects a DR and BDR. Distractors: \"Point-to-point\" is wrong because point-to-point is the default on some serial links \"NBMA\" is wrong because NBMA is a different network type \"Point-to-multipoint\" is wrong because point-to-multipoint is manually selected"
  },
{
    "id": "c-033",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "HSRP preempt is configured on the higher-priority router. What does preempt do?",
    "choices": [
      "It changes the OSPF area",
      "It shuts the standby router",
      "It lets that router take the active role back after it recovers",
      "It disables the virtual IP"
    ],
    "answer": 2,
    "explain": "Correct: Preempt allows the preferred router to resume the active role. Distractors: \"It changes the OSPF area\" is wrong because OSPF area is unrelated \"It shuts the standby router\" is wrong because the standby router stays up \"It disables the virtual IP\" is wrong because the virtual IP stays"
  },
{
    "id": "c-034",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Two OSPF routes to the same prefix have metrics 20 and 30. Which route is installed?",
    "choices": [
      "The static route with AD 1 even if it does not exist",
      "The route with metric 20",
      "The route with metric 30",
      "Both, because metric is ignored"
    ],
    "answer": 1,
    "explain": "Correct: When prefix and protocol match, the lower metric wins. Distractors: \"The static route with AD 1 even if it does not exist\" is wrong because a nonexistent static route is not installed \"The route with metric 30\" is wrong because higher metric is worse \"Both, because metric is ignored\" is wrong because metric is used"
  },
{
    "id": "c-035",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why does a routing table show both a C and an L entry for an addressed interface?",
    "choices": [
      "C is the connected subnet and L is the local /32 for the interface address",
      "C is OSPF and L is static",
      "Both entries are default routes",
      "L means the interface is down"
    ],
    "answer": 0,
    "explain": "Correct: IOS installs a connected network route and a local host route. Distractors: \"C is OSPF and L is static\" is wrong because C and L are not OSPF and static \"Both entries are default routes\" is wrong because neither is a default route \"L means the interface is down\" is wrong because L does not mean down"
  },
{
    "id": "c-036",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An IPv6 static route uses a link-local next hop. What else must the route specify?",
    "choices": [
      "The native VLAN",
      "The OSPF process ID",
      "The DHCP pool name",
      "The exit interface"
    ],
    "answer": 3,
    "explain": "Correct: A link-local next hop is not unique globally, so the exit interface is required. Distractors: \"The native VLAN\" is wrong because the native VLAN is not part of the IPv6 route \"The OSPF process ID\" is wrong because OSPF is not required for a static route \"The DHCP pool name\" is wrong because a DHCP pool is unrelated"
  },
{
    "id": "c-037",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Two routers have matching OSPF timers and area, but one interface is passive. What happens?",
    "choices": [
      "The passive router becomes DR",
      "The subnet is withdrawn",
      "They do not form an adjacency on that interface",
      "They form a Full adjacency anyway"
    ],
    "answer": 2,
    "explain": "Correct: A passive interface does not send or process hellos for adjacency. Distractors: \"The passive router becomes DR\" is wrong because passive prevents DR election on that LAN \"The subnet is withdrawn\" is wrong because the connected subnet can still be advertised \"They form a Full adjacency anyway\" is wrong because hellos are required for adjacency"
  },
{
    "id": "c-038",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Hosts use 192.168.10.1 as the gateway. R1 is 192.168.10.2 and R2 is 192.168.10.3. What is 192.168.10.1?",
    "choices": [
      "The OSPF router ID",
      "The HSRP virtual IP",
      "R1's physical address",
      "R2's physical address"
    ],
    "answer": 1,
    "explain": "Correct: The shared gateway address is the virtual IP. Distractors: \"The OSPF router ID\" is wrong because the router ID is an OSPF identifier \"R1's physical address\" is wrong because R1 is .2 in this design \"R2's physical address\" is wrong because R2 is .3 in this design"
  },
{
    "id": "c-039",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A packet's destination matches no specific route, and a default route exists. What happens?",
    "choices": [
      "The packet is forwarded using the default route",
      "The packet is always dropped",
      "The packet is flooded as a Layer 2 broadcast",
      "The packet is sent to the native VLAN"
    ],
    "answer": 0,
    "explain": "Correct: The default route is the gateway of last resort. Distractors: \"The packet is always dropped\" is wrong because a default route prevents the drop for unmatched destinations \"The packet is flooded as a Layer 2 broadcast\" is wrong because routers do not flood routed packets as LAN broadcasts \"The packet is sent to the native VLAN\" is wrong because the native VLAN is not a routing decision"
  },
{
    "id": "c-040",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which multicast address do OSPF routers use for hellos on a broadcast network?",
    "choices": [
      "224.0.0.5",
      "224.0.0.2",
      "255.255.255.255",
      "224.0.0.18"
    ],
    "answer": 0,
    "explain": "Correct: All OSPF routers listen on 224.0.0.5. DRs also use 224.0.0.6. Distractors: \"224.0.0.2\" is wrong because 224.0.0.2 is all routers in some other contexts, but OSPF hellos use 224.0.0.5 \"255.255.255.255\" is wrong because 255.255.255.255 is a limited broadcast \"224.0.0.18\" is wrong because 224.0.0.18 is VRRP"
  },
{
    "id": "c-041",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command shows the IPv4 routing table?",
    "choices": [
      "show vlan brief",
      "show interfaces trunk",
      "show mac address-table",
      "show ip route"
    ],
    "answer": 3,
    "explain": "Correct: show ip route displays IPv4 routes. Distractors: \"show vlan brief\" is wrong because show vlan brief shows VLANs \"show interfaces trunk\" is wrong because show interfaces trunk shows trunks \"show mac address-table\" is wrong because show mac address-table shows MAC learning"
  },
{
    "id": "c-042",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "OSPF cost on an interface is derived by default from what?",
    "choices": [
      "The native VLAN",
      "The VTY password",
      "Interface bandwidth",
      "The hostname length"
    ],
    "answer": 2,
    "explain": "Correct: Default OSPF cost is reference bandwidth divided by interface bandwidth. Distractors: \"The native VLAN\" is wrong because the native VLAN does not set OSPF cost \"The VTY password\" is wrong because the VTY password does not set OSPF cost \"The hostname length\" is wrong because hostname length is unused"
  },
{
    "id": "c-043",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. What is missing for Internet reachability?",
    "exhibit": "R1# show ip route\nGateway of last resort is not set\nC 192.168.10.0/24 is directly connected, Gi0/0\nC 203.0.113.0/30 is directly connected, Gi0/1",
    "choices": [
      "A default route",
      "A native VLAN",
      "An EtherChannel",
      "A voice VLAN"
    ],
    "answer": 0,
    "explain": "Correct: The gateway of last resort is not set, and no default route is present. Distractors: \"A native VLAN\" is wrong because a native VLAN is not required for this routing table \"An EtherChannel\" is wrong because EtherChannel is not shown as the missing piece \"A voice VLAN\" is wrong because a voice VLAN is unrelated"
  },
{
    "id": "c-044",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Why is there no OSPF neighbor?",
    "exhibit": "R2# show ip ospf interface gi0/0\n  Internet Address 10.1.1.2/30, Area 0\n  No Hellos (Passive interface)",
    "choices": [
      "The interface is passive",
      "The area is missing",
      "The IP address is missing",
      "OSPF is not configured"
    ],
    "answer": 0,
    "explain": "Correct: The exhibit says the interface is passive, so hellos are suppressed. Distractors: \"The area is missing\" is wrong because the area is shown as 0 \"The IP address is missing\" is wrong because the IP address is present \"OSPF is not configured\" is wrong because the OSPF interface output shows OSPF is running"
  },
{
    "id": "c-045",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which router is active?",
    "exhibit": "Interface  Grp  Pri  State   Virtual IP\nGi0/0      1    110  Active  192.168.10.1",
    "choices": [
      "The local router",
      "The standby router only",
      "No router",
      "The DHCP server"
    ],
    "answer": 0,
    "explain": "Correct: The state is Active on the local router. Distractors: \"The standby router only\" is wrong because standby would be the other state \"No router\" is wrong because a state is shown \"The DHCP server\" is wrong because DHCP is not the HSRP role"
  },
{
    "id": "c-048",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command displays the IPv4 routing table?",
    "choices": [
      "show ip route",
      "show vlan brief",
      "show cdp neighbors",
      "show ntp status"
    ],
    "answer": 0,
    "explain": "Correct: show ip route is the routing table command. Distractors: \"show vlan brief\" is wrong because show vlan brief shows VLANs. \"show cdp neighbors\" is wrong because show cdp neighbors shows neighbors. \"show ntp status\" is wrong because show ntp status shows time sync."
  },
{
    "id": "c-049",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A route to 10.0.0.0/8 and a route to 10.1.1.0/24 both match 10.1.1.8. Which route is used?",
    "choices": [
      "10.0.0.0/8",
      "Both equally",
      "Neither",
      "10.1.1.0/24"
    ],
    "answer": 3,
    "explain": "Correct: Longest prefix match selects /24. Distractors: \"10.0.0.0/8\" is wrong because /8 is less specific. \"Both equally\" is wrong because Different prefix lengths are not equal-cost. \"Neither\" is wrong because A matching route is used."
  },
{
    "id": "c-050",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which next hop is used by ip route 0.0.0.0 0.0.0.0 198.51.100.1?",
    "choices": [
      "0.0.0.0",
      "255.255.255.255",
      "The local interface MAC",
      "198.51.100.1"
    ],
    "answer": 3,
    "explain": "Correct: The last address is the next hop. Distractors: \"0.0.0.0\" is wrong because 0.0.0.0 is the default prefix. \"255.255.255.255\" is wrong because 255.255.255.255 is not the next hop in this command. \"The local interface MAC\" is wrong because The command names an IP next hop."
  },
{
    "id": "c-051",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command starts OSPF process 10?",
    "choices": [
      "router rip 10",
      "ospf enable",
      "router ospf 10",
      "ip ospf 10 area 0"
    ],
    "answer": 2,
    "explain": "Correct: router ospf starts the process. Distractors: \"router rip 10\" is wrong because router rip starts RIP. \"ospf enable\" is wrong because ospf enable is not the IOS process command. \"ip ospf 10 area 0\" is wrong because ip ospf is an interface command form, not the process start used here."
  },
{
    "id": "c-052",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a wildcard mask of 0.0.0.255 match?",
    "choices": [
      "Every address",
      "A /24 range of addresses",
      "A single host",
      "A /30 range"
    ],
    "answer": 1,
    "explain": "Correct: Wildcard 0.0.0.255 is the inverse of mask 255.255.255.0. Distractors: \"Every address\" is wrong because Any address uses 255.255.255.255. \"A single host\" is wrong because A single host uses 0.0.0.0. \"A /30 range\" is wrong because A /30 uses 0.0.0.3."
  },
{
    "id": "c-053",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the default HSRP priority?",
    "choices": [
      "100",
      "1",
      "110",
      "255"
    ],
    "answer": 0,
    "explain": "Correct: HSRP priority defaults to 100. Distractors: \"1\" is wrong because 1 is not the default. \"110\" is wrong because 110 is a common configured value, not the default. \"255\" is wrong because 255 is not the HSRP default."
  },
{
    "id": "c-054",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "The routing table says Gateway of last resort is not set. What does that mean?",
    "choices": [
      "OSPF is disabled",
      "The LAN is down",
      "DNS failed",
      "No default route is installed"
    ],
    "answer": 3,
    "explain": "Correct: The gateway of last resort is the default route next hop. Distractors: \"OSPF is disabled\" is wrong because OSPF can be running without a default route. \"The LAN is down\" is wrong because The LAN can be up without a default route. \"DNS failed\" is wrong because DNS is separate from the default route."
  },
{
    "id": "c-055",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "OSPF AD is 110 and RIP AD is 120. Both learn 10.5.5.0/24. Which route is preferred?",
    "choices": [
      "Both with equal AD",
      "The route with the higher AD",
      "The OSPF route",
      "The RIP route"
    ],
    "answer": 2,
    "explain": "Correct: Lower AD wins when prefix length is equal. Distractors: \"Both with equal AD\" is wrong because The ADs are not equal. \"The route with the higher AD\" is wrong because Higher AD is less preferred. \"The RIP route\" is wrong because RIP has the higher AD."
  },
{
    "id": "c-056",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A static route uses an exit interface on a point-to-point link. What does the router do?",
    "choices": [
      "It changes the prefix to a default route",
      "It forwards matching packets out that interface",
      "It ARPs for the destination host on a remote LAN as if it were local in every case",
      "It disables the interface"
    ],
    "answer": 1,
    "explain": "Correct: An exit-interface static route sends traffic out that interface. Distractors: \"It changes the prefix to a default route\" is wrong because The prefix stays as configured. \"It ARPs for the destination host on a remote LAN as if it were local in every case\" is wrong because Remote destinations are not treated as local LAN hosts in the general case. \"It disables the interface\" is wrong because The command does not shut the interface."
  },
{
    "id": "c-057",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "OSPF neighbors must have the same hello and dead timers. What happens if they differ?",
    "choices": [
      "The adjacency does not form",
      "The DR election ignores timers",
      "The area ID changes automatically",
      "The MTU is ignored and the neighbor stays Full"
    ],
    "answer": 0,
    "explain": "Correct: Timer mismatch prevents a stable neighbor relationship. Distractors: \"The DR election ignores timers\" is wrong because Timers must match before a normal adjacency. \"The area ID changes automatically\" is wrong because The area does not change itself. \"The MTU is ignored and the neighbor stays Full\" is wrong because A timer mismatch is enough to stop the adjacency."
  },
{
    "id": "c-058",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the OSPF BDR?",
    "choices": [
      "The backup default route",
      "The border DNS resolver",
      "The bridge designated root",
      "The backup designated router on a broadcast segment"
    ],
    "answer": 3,
    "explain": "Correct: The BDR takes over if the DR fails. Distractors: \"The backup default route\" is wrong because BDR is not a default route. \"The border DNS resolver\" is wrong because BDR is not DNS. \"The bridge designated root\" is wrong because BDR is not an STP role."
  },
{
    "id": "c-059",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "HSRP uses which kind of address for the shared gateway MAC in version 1?",
    "choices": [
      "A random MAC chosen by each host",
      "The OSPF router ID",
      "A virtual MAC derived from the HSRP group",
      "The burned-in MAC of the standby router only"
    ],
    "answer": 2,
    "explain": "Correct: HSRP version 1 uses virtual MAC 0000.0c07.acXX. Distractors: \"A random MAC chosen by each host\" is wrong because Hosts do not invent the gateway MAC. \"The OSPF router ID\" is wrong because The router ID is not a MAC address. \"The burned-in MAC of the standby router only\" is wrong because The standby physical MAC is not the gateway MAC."
  },
{
    "id": "c-060",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Administrative distance measures what?",
    "choices": [
      "The hop count only",
      "The interface MTU",
      "How trusted the routing source is",
      "The bandwidth of the link only"
    ],
    "answer": 2,
    "explain": "Correct: AD ranks routing sources. Lower is more trusted. Distractors: \"The hop count only\" is wrong because Hop count is a RIP metric. \"The interface MTU\" is wrong because MTU is not AD. \"The bandwidth of the link only\" is wrong because Bandwidth can affect a protocol metric, not AD."
  },
{
    "id": "c-061",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "You configure a floating static default with AD 50 while the primary default with AD 1 is present. Which route appears in the table?",
    "choices": [
      "Neither",
      "The AD 1 default route",
      "The AD 50 route",
      "Both as equal defaults"
    ],
    "answer": 1,
    "explain": "Correct: The lower AD default is installed. Distractors: \"Neither\" is wrong because The primary route is valid. \"The AD 50 route\" is wrong because The higher AD backup stays out while the primary is present. \"Both as equal defaults\" is wrong because Different ADs are not installed as equal defaults."
  },
{
    "id": "c-062",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command sets the OSPF router ID to 1.1.1.1?",
    "choices": [
      "router-id 1.1.1.1",
      "ospf id 1.1.1.1",
      "ip router-id 1.1.1.1 under the interface only as the required form",
      "hostname 1.1.1.1"
    ],
    "answer": 0,
    "explain": "Correct: router-id is configured under router ospf. Distractors: \"ospf id 1.1.1.1\" is wrong because ospf id is not the command. \"ip router-id 1.1.1.1 under the interface only as the required form\" is wrong because The RID is a process setting, not only an interface address. \"hostname 1.1.1.1\" is wrong because The hostname is not the router ID."
  },
{
    "id": "c-063",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A route is marked S*. What does the asterisk mean?",
    "choices": [
      "The route is invalid",
      "The route is connected",
      "The route is a local host route",
      "The static route is a candidate default route"
    ],
    "answer": 3,
    "explain": "Correct: S* marks a static candidate default. Distractors: \"The route is invalid\" is wrong because The route is valid if installed. \"The route is connected\" is wrong because Connected routes use C. \"The route is a local host route\" is wrong because Local routes use L."
  },
{
    "id": "c-064",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "On a point-to-point OSPF link, is a DR elected?",
    "choices": [
      "Yes, if the priority is 1",
      "Yes, if the area is 0",
      "No",
      "Yes, always"
    ],
    "answer": 2,
    "explain": "Correct: Point-to-point OSPF does not elect a DR. Distractors: \"Yes, if the priority is 1\" is wrong because Priority does not force a DR on point-to-point. \"Yes, if the area is 0\" is wrong because Area 0 does not change that rule. \"Yes, always\" is wrong because DR election is for broadcast and NBMA networks."
  },
{
    "id": "c-065",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "VRRP uses which multicast address?",
    "choices": [
      "224.0.0.102",
      "224.0.0.18",
      "224.0.0.5",
      "224.0.0.2"
    ],
    "answer": 1,
    "explain": "Correct: VRRP advertisements use 224.0.0.18. Distractors: \"224.0.0.102\" is wrong because 224.0.0.102 is HSRPv2. \"224.0.0.5\" is wrong because 224.0.0.5 is OSPF. \"224.0.0.2\" is wrong because 224.0.0.2 is all routers."
  },
{
    "id": "c-066",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A connected route and an OSPF route exist for different prefixes. A packet matches only the connected prefix. Which route is used?",
    "choices": [
      "The connected route",
      "The OSPF route",
      "The default route",
      "Neither"
    ],
    "answer": 0,
    "explain": "Correct: The packet uses the route that matches its destination. Distractors: \"The OSPF route\" is wrong because The OSPF route does not match this destination. \"The default route\" is wrong because The default route is used only when no more specific route matches. \"Neither\" is wrong because A matching connected route is used."
  },
{
    "id": "c-067",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which IPv6 prefix represents a default route?",
    "choices": [
      "0.0.0.0/0",
      "::1/128",
      "fe80::/10",
      "::/0"
    ],
    "answer": 3,
    "explain": "Correct: IPv6 default is ::/0. Distractors: \"0.0.0.0/0\" is wrong because 0.0.0.0/0 is the IPv4 default. \"::1/128\" is wrong because ::1 is loopback. \"fe80::/10\" is wrong because fe80::/10 is link-local."
  },
{
    "id": "c-068",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "show ip ospf neighbor shows FULL/DR. What does DR mean in that state field?",
    "choices": [
      "The neighbor is the backup only",
      "OSPF is passive",
      "The neighbor is the designated router",
      "The local router is down"
    ],
    "answer": 2,
    "explain": "Correct: The state field FULL/DR means the neighbor is DR. Distractors: \"The neighbor is the backup only\" is wrong because BDR would be shown as BDR. \"OSPF is passive\" is wrong because Passive would suppress the neighbor. \"The local router is down\" is wrong because The adjacency is full, not down."
  },
{
    "id": "c-069",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does the via field in a routing table identify?",
    "choices": [
      "The syslog server",
      "The next-hop address",
      "The VLAN name",
      "The MAC address of the local PC"
    ],
    "answer": 1,
    "explain": "Correct: via names the next hop. Distractors: \"The syslog server\" is wrong because Syslog is unrelated. \"The VLAN name\" is wrong because The VLAN name is not the via field. \"The MAC address of the local PC\" is wrong because The local PC MAC is not the next hop."
  },
{
    "id": "c-070",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An OSPF network statement uses 10.1.1.0 0.0.0.3 area 0. Which interfaces can it enable?",
    "choices": [
      "Only interfaces in VLAN 1",
      "Interfaces whose addresses fall in 10.1.1.0/30",
      "Every interface on the router",
      "Only loopback interfaces"
    ],
    "answer": 1,
    "explain": "Correct: The network statement enables OSPF on matching interface addresses. Distractors: \"Only interfaces in VLAN 1\" is wrong because VLAN 1 is not the match criterion. \"Every interface on the router\" is wrong because It does not enable every interface. \"Only loopback interfaces\" is wrong because Loopbacks are included only if their addresses match."
  },
{
    "id": "c-071",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "If the HSRP active router fails and a standby router is present, what happens to host traffic?",
    "choices": [
      "The standby router takes over the virtual IP",
      "Hosts must be reconfigured with a new gateway",
      "The virtual IP disappears permanently",
      "OSPF deletes the LAN subnet"
    ],
    "answer": 0,
    "explain": "Correct: HSRP failover keeps the same virtual gateway. Distractors: \"Hosts must be reconfigured with a new gateway\" is wrong because Hosts keep the virtual IP. \"The virtual IP disappears permanently\" is wrong because The virtual IP moves to the new active router. \"OSPF deletes the LAN subnet\" is wrong because OSPF does not delete the subnet because HSRP failed."
  },
{
    "id": "c-072",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is a metric used for?",
    "choices": [
      "To set the administrative distance of every protocol",
      "To name a VLAN",
      "To encrypt OSPF",
      "To choose the best path among routes from the same routing protocol"
    ],
    "answer": 3,
    "explain": "Correct: Metric compares paths inside one protocol. Distractors: \"To set the administrative distance of every protocol\" is wrong because AD is separate from metric. \"To name a VLAN\" is wrong because A VLAN name is unrelated. \"To encrypt OSPF\" is wrong because Authentication is separate from metric."
  },
{
    "id": "c-073",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A recursive static route names a next hop that is learned through another route. What must be true?",
    "choices": [
      "The next hop must be an OSPF router ID",
      "The next hop must be a MAC address",
      "The next hop must be resolvable",
      "The next hop must be a native VLAN"
    ],
    "answer": 2,
    "explain": "Correct: The router must be able to resolve the next hop. Distractors: \"The next hop must be an OSPF router ID\" is wrong because The router ID is not the next hop. \"The next hop must be a MAC address\" is wrong because The next hop is an IP address, not a MAC. \"The next hop must be a native VLAN\" is wrong because A native VLAN is not required."
  },
{
    "id": "c-074",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which OSPF packet discovers neighbors?",
    "choices": [
      "DBD only",
      "Hello",
      "LSA only",
      "LSAck only"
    ],
    "answer": 1,
    "explain": "Correct: Hello packets discover and maintain neighbors. Distractors: \"DBD only\" is wrong because DBD describes the database during exchange. \"LSA only\" is wrong because LSAs carry topology information after adjacency. \"LSAck only\" is wrong because LSAck acknowledges LSAs."
  },
{
    "id": "c-075",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Priority 0 on an OSPF interface means what?",
    "choices": [
      "The router cannot become DR or BDR on that segment",
      "The router is always DR",
      "The interface is shut down",
      "The area becomes area 0"
    ],
    "answer": 0,
    "explain": "Correct: Priority 0 makes the router ineligible for DR/BDR. Distractors: \"The router is always DR\" is wrong because Priority 0 is the opposite of always DR. \"The interface is shut down\" is wrong because The interface can stay up. \"The area becomes area 0\" is wrong because The area does not change."
  },
{
    "id": "c-076",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "HSRP version 2 differs from version 1 in which visible way?",
    "choices": [
      "It cannot use a virtual IP",
      "It replaces OSPF",
      "It disables preempt permanently",
      "It supports more groups and uses multicast 224.0.0.102"
    ],
    "answer": 3,
    "explain": "Correct: HSRPv2 expands group numbers and uses a different multicast address. Distractors: \"It cannot use a virtual IP\" is wrong because HSRPv2 still uses a virtual IP. \"It replaces OSPF\" is wrong because HSRP does not replace OSPF. \"It disables preempt permanently\" is wrong because Preempt is still configurable."
  },
{
    "id": "c-077",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which route code identifies a static route?",
    "choices": [
      "O",
      "L",
      "S",
      "C"
    ],
    "answer": 2,
    "explain": "Correct: S means static. Distractors: \"O\" is wrong because O means OSPF. \"L\" is wrong because L means local. \"C\" is wrong because C means connected."
  },
{
    "id": "c-078",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Two static routes to the same prefix have different next hops and the same AD. What can the router do?",
    "choices": [
      "Convert both to OSPF",
      "Install both and load-share if the platform supports it",
      "Drop both",
      "Prefer the higher next-hop address always"
    ],
    "answer": 1,
    "explain": "Correct: Equal-cost static routes can be installed together. Distractors: \"Convert both to OSPF\" is wrong because Static routes stay static. \"Drop both\" is wrong because The router does not drop valid equal routes by default. \"Prefer the higher next-hop address always\" is wrong because Next-hop numeric value is not the selection rule."
  },
{
    "id": "c-079",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A default route is also called what?",
    "choices": [
      "The gateway of last resort",
      "The root port",
      "The native VLAN",
      "The designated router"
    ],
    "answer": 0,
    "explain": "Correct: The default route is the gateway of last resort. Distractors: \"The root port\" is wrong because Root port is an STP role. \"The native VLAN\" is wrong because Native VLAN is a trunk setting. \"The designated router\" is wrong because DR is an OSPF role."
  },
{
    "id": "c-080",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does OSPF area 0 represent?",
    "choices": [
      "The backbone area",
      "A stub area only",
      "A VLAN",
      "A NAT pool"
    ],
    "answer": 0,
    "explain": "Correct: Area 0 is the OSPF backbone. Distractors: \"A stub area only\" is wrong because A stub area has a nonzero area ID in this context. \"A VLAN\" is wrong because An area is not a VLAN. \"A NAT pool\" is wrong because An area is not a NAT pool."
  },
{
    "id": "c-081",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Two routers are in area 0, timers match, and the link is up, but one side has no network statement covering the interface. What is the result?",
    "choices": [
      "A Full adjacency forms anyway",
      "The interface shuts down",
      "The router ID is deleted",
      "No OSPF adjacency forms on that link"
    ],
    "answer": 3,
    "explain": "Correct: OSPF must be enabled on the interface, commonly by a matching network statement. Distractors: \"A Full adjacency forms anyway\" is wrong because The missing network statement prevents the adjacency. \"The interface shuts down\" is wrong because The interface stays up. \"The router ID is deleted\" is wrong because The router ID remains."
  },
{
    "id": "c-082",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Hosts should be configured with which gateway when HSRP is used?",
    "choices": [
      "The standby router physical IP",
      "The HSRP multicast address",
      "The virtual IP",
      "The active router physical IP"
    ],
    "answer": 2,
    "explain": "Correct: The virtual IP remains the gateway after failover. Distractors: \"The standby router physical IP\" is wrong because The standby physical IP is not the shared gateway. \"The HSRP multicast address\" is wrong because The multicast address is for HSRP messages. \"The active router physical IP\" is wrong because The physical IP fails with that router."
  },
{
    "id": "c-083",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "If no route matches a packet and no default route exists, what does the router do?",
    "choices": [
      "Converts it to a broadcast ARP",
      "Drops the packet",
      "Floods it out every interface",
      "Sends it to the native VLAN"
    ],
    "answer": 1,
    "explain": "Correct: A router drops unroutable packets. Distractors: \"Converts it to a broadcast ARP\" is wrong because ARP is used for local resolution, not as a drop replacement. \"Floods it out every interface\" is wrong because Routers do not flood routed packets like switches. \"Sends it to the native VLAN\" is wrong because The native VLAN is not a routing fallback."
  },
{
    "id": "c-084",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "ipv6 route 2001:db8:20::/64 2001:db8:12::2 does what?",
    "choices": [
      "Adds a static route to that IPv6 prefix",
      "Enables IPv6 routing by itself",
      "Creates an OSPFv3 process",
      "Assigns the address to an interface"
    ],
    "answer": 0,
    "explain": "Correct: The command installs an IPv6 static route. Distractors: \"Enables IPv6 routing by itself\" is wrong because ipv6 unicast-routing enables forwarding. \"Creates an OSPFv3 process\" is wrong because OSPFv3 uses different commands. \"Assigns the address to an interface\" is wrong because Interface addresses use ipv6 address."
  },
{
    "id": "c-085",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command shows OSPF neighbors?",
    "choices": [
      "show ip route ospf only as the neighbor table",
      "show vlan brief",
      "show standby brief",
      "show ip ospf neighbor"
    ],
    "answer": 3,
    "explain": "Correct: show ip ospf neighbor lists adjacencies. Distractors: \"show ip route ospf only as the neighbor table\" is wrong because show ip route shows routes, not the neighbor table. \"show vlan brief\" is wrong because show vlan brief shows VLANs. \"show standby brief\" is wrong because show standby brief shows HSRP."
  },
{
    "id": "c-086",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An OSPF route shows metric 2. What does that metric represent?",
    "choices": [
      "The VLAN ID",
      "The hello interval",
      "The OSPF cost to the destination",
      "The administrative distance"
    ],
    "answer": 2,
    "explain": "Correct: The second number in [110/2] is the OSPF cost. Distractors: \"The VLAN ID\" is wrong because The VLAN ID is not the metric. \"The hello interval\" is wrong because Hello interval is not the route metric. \"The administrative distance\" is wrong because AD is the first number."
  },
{
    "id": "c-087",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The dead interval expires with no hello from a neighbor. What happens?",
    "choices": [
      "The area ID changes",
      "The neighbor is declared down",
      "The neighbor stays Full forever",
      "The DR priority increases"
    ],
    "answer": 1,
    "explain": "Correct: OSPF removes a neighbor when the dead timer expires. Distractors: \"The area ID changes\" is wrong because The area ID stays configured. \"The neighbor stays Full forever\" is wrong because Full state requires ongoing hellos. \"The DR priority increases\" is wrong because Priority does not increase because a neighbor died."
  },
{
    "id": "c-088",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Which timer mismatch is present?",
    "exhibit": "R1 Gi0/0 hello 10 dead 40\nR2 Gi0/0 hello 5 dead 20",
    "choices": [
      "Hello and dead timers differ",
      "The IP addresses are missing",
      "The areas are missing from the exhibit and must differ",
      "OSPF is disabled"
    ],
    "answer": 0,
    "explain": "Correct: R1 uses 10/40 and R2 uses 5/20, so the neighbors cannot form. Distractors: \"The IP addresses are missing\" is wrong because The exhibit is about timers, and addresses are not shown as missing. \"The areas are missing from the exhibit and must differ\" is wrong because Areas are not identified as the mismatch here. \"OSPF is disabled\" is wrong because Timer output shows OSPF interface settings."
  },
{
    "id": "c-089",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which route is OSPF?",
    "exhibit": "O 10.9.9.0/24 [110/3] via 10.1.1.2\nS 10.8.8.0/24 [1/0] via 10.1.1.6\nC 10.1.1.0/30 is directly connected, Gi0/0",
    "choices": [
      "10.9.9.0/24",
      "10.8.8.0/24",
      "10.1.1.0/30",
      "None"
    ],
    "answer": 0,
    "explain": "Correct: The O code marks the OSPF route 10.9.9.0/24. Distractors: \"10.8.8.0/24\" is wrong because 10.8.8.0/24 is static. \"10.1.1.0/30\" is wrong because 10.1.1.0/30 is connected. \"None\" is wrong because An OSPF route is present."
  },
{
    "id": "c-090",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two OSPF values are locally significant and do not have to match on neighbors? Choose two.",
    "choices": [
      "Process ID",
      "Hostname",
      "Area ID",
      "Hello timer"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Process ID and hostname are local. Area and timers must match. Distractors: \"Area ID\" is wrong because Area ID must match. \"Hello timer\" is wrong because Hello timers must match."
  },
{
    "id": "c-091",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "order",
    "difficulty": "hard",
    "prompt": "Order OSPF database exchange after 2-Way on a link that forms a full adjacency.",
    "orderItems": [
      "ExStart",
      "Exchange",
      "Loading",
      "Full"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: ExStart \u2192 Exchange \u2192 Loading \u2192 Full. After 2-Way, routers negotiate master/slave, exchange DBDs, request missing LSAs, and reach Full. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "c-100",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command shows only OSPF-learned routes?",
    "choices": [
      "show ip ospf neighbor",
      "show vlan brief",
      "show standby brief",
      "show ip route ospf"
    ],
    "answer": 3,
    "explain": "Correct: show ip route ospf filters the routing table to OSPF routes. Distractors: \"show ip ospf neighbor\" is wrong because show ip ospf neighbor shows adjacencies \"show vlan brief\" is wrong because show vlan brief is a switching command \"show standby brief\" is wrong because show standby brief shows HSRP"
  },
{
    "id": "c-101",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A route shows [110/2]. What is 110?",
    "choices": [
      "The hop count",
      "The interface bandwidth in Mbps",
      "The administrative distance",
      "The OSPF cost"
    ],
    "answer": 2,
    "explain": "Correct: The first number in brackets is the administrative distance. Distractors: \"The hop count\" is wrong because OSPF does not use hop count as its metric \"The interface bandwidth in Mbps\" is wrong because bandwidth is not printed in that field \"The OSPF cost\" is wrong because the cost is the second number"
  },
{
    "id": "c-102",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Longest prefix match is applied before what?",
    "choices": [
      "The MAC address table",
      "Administrative distance and metric comparisons among equal-length prefixes",
      "The hostname",
      "The native VLAN"
    ],
    "answer": 1,
    "explain": "Correct: The router first chooses the most specific matching prefix. Distractors: \"The MAC address table\" is wrong because the MAC table is used for local frame delivery after the next hop is known \"The hostname\" is wrong because the hostname does not select routes \"The native VLAN\" is wrong because the native VLAN is a Layer 2 setting"
  },
{
    "id": "c-103",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A packet matches a /25 static route and a /24 OSPF route. Which fact decides the route?",
    "choices": [
      "The /25 is more specific",
      "OSPF always wins",
      "The static route always loses",
      "The lower metric wins even across different prefix lengths"
    ],
    "answer": 0,
    "explain": "Correct: Longest match selects /25 regardless of the protocol. Distractors: \"OSPF always wins\" is wrong because OSPF does not override a longer match \"The static route always loses\" is wrong because a valid static route can win \"The lower metric wins even across different prefix lengths\" is wrong because metric is compared only among routes of the same prefix length and protocol"
  },
{
    "id": "c-104",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command creates an IPv4 default route through 192.0.2.1?",
    "choices": [
      "ip default-network 192.0.2.1 only",
      "ip route 192.0.2.1 255.255.255.255 0.0.0.0",
      "default-router 192.0.2.1",
      "ip route 0.0.0.0 0.0.0.0 192.0.2.1"
    ],
    "answer": 3,
    "explain": "Correct: The default prefix and mask are both 0.0.0.0. Distractors: \"ip default-network 192.0.2.1 only\" is wrong because ip default-network is a legacy classful feature, not the normal static default \"ip route 192.0.2.1 255.255.255.255 0.0.0.0\" is wrong because that command reverses the prefix and next hop \"default-router 192.0.2.1\" is wrong because default-router is a DHCP pool command"
  },
{
    "id": "c-105",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a floating static route use to stay out of the table while the primary route is present?",
    "choices": [
      "A native VLAN",
      "An HSRP priority",
      "A higher administrative distance",
      "A lower metric than OSPF"
    ],
    "answer": 2,
    "explain": "Correct: The backup is configured with a higher AD so it installs only when the primary disappears. Distractors: \"A native VLAN\" is wrong because a native VLAN does not float a route \"An HSRP priority\" is wrong because HSRP priority elects the active gateway \"A lower metric than OSPF\" is wrong because metric is not compared across different routing sources first"
  },
{
    "id": "c-106",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An IPv6 static route must send traffic to 2001:db8:2::/64 through 2001:db8:1::2. Which command is correct?",
    "choices": [
      "ipv6 unicast-routing 2001:db8:1::2",
      "ipv6 route 2001:db8:2::/64 2001:db8:1::2",
      "ip route 2001:db8:2::/64 2001:db8:1::2",
      "ipv6 address 2001:db8:2::/64"
    ],
    "answer": 1,
    "explain": "Correct: IPv6 static routes use ipv6 route with a prefix and next hop. Distractors: \"ipv6 unicast-routing 2001:db8:1::2\" is wrong because ipv6 unicast-routing enables forwarding and takes no next hop \"ip route 2001:db8:2::/64 2001:db8:1::2\" is wrong because ip route is the IPv4 command \"ipv6 address 2001:db8:2::/64\" is wrong because ipv6 address assigns an interface address"
  },
{
    "id": "c-107",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which OSPF value must match between neighbors on the same link?",
    "choices": [
      "Area ID",
      "Process ID",
      "Hostname",
      "Interface description"
    ],
    "answer": 0,
    "explain": "Correct: Neighbors must be in the same area. Distractors: \"Process ID\" is wrong because process ID is locally significant \"Hostname\" is wrong because hostnames do not have to match \"Interface description\" is wrong because descriptions are local labels"
  },
{
    "id": "c-108",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the default OSPF priority on a Cisco interface?",
    "choices": [
      "0",
      "100",
      "128",
      "1"
    ],
    "answer": 3,
    "explain": "Correct: The default interface priority is 1. Distractors: \"0\" is wrong because 0 makes the router ineligible for DR \"100\" is wrong because 100 is the HSRP default \"128\" is wrong because 128 is an STP port priority"
  },
{
    "id": "c-109",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which multicast address does an OSPF DR use to send updates to DROther routers?",
    "choices": [
      "224.0.0.18",
      "224.0.0.102",
      "224.0.0.6",
      "224.0.0.5"
    ],
    "answer": 2,
    "explain": "Correct: The DR and BDR send updates to 224.0.0.6. All OSPF routers listen to 224.0.0.5. Distractors: \"224.0.0.18\" is wrong because 224.0.0.18 is VRRP \"224.0.0.102\" is wrong because 224.0.0.102 is HSRPv2 \"224.0.0.5\" is wrong because 224.0.0.5 is AllSPFRouters, not the DR update address"
  },
{
    "id": "c-110",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Two routers are Full neighbors, then one interface is made passive. What happens to the adjacency?",
    "choices": [
      "The DR priority becomes 0 automatically",
      "The area changes to area 0",
      "It drops because hellos stop",
      "It stays Full forever"
    ],
    "answer": 2,
    "explain": "Correct: A passive interface does not send or process OSPF hellos, so the neighbor times out. Distractors: \"The DR priority becomes 0 automatically\" is wrong because passive does not set priority to 0 \"The area changes to area 0\" is wrong because the area stays as configured \"It stays Full forever\" is wrong because Full state requires hellos"
  },
{
    "id": "c-111",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Router A RID is 1.1.1.1 and router B RID is 2.2.2.2. Both priorities are 1 on a new broadcast segment. Who becomes DR?",
    "choices": [
      "Neither",
      "Router B",
      "Router A",
      "Both"
    ],
    "answer": 1,
    "explain": "Correct: Equal priority elects the highest router ID. Distractors: \"Neither\" is wrong because a DR is elected on a broadcast segment \"Router A\" is wrong because 1.1.1.1 is lower \"Both\" is wrong because only one DR is elected"
  },
{
    "id": "c-112",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does the OSPF cost of an interface depend on by default?",
    "choices": [
      "Reference bandwidth divided by interface bandwidth",
      "Hop count",
      "Delay only, as in EIGRP",
      "The VLAN number"
    ],
    "answer": 0,
    "explain": "Correct: Cisco OSPF cost is based on bandwidth. Distractors: \"Hop count\" is wrong because hop count is RIP \"Delay only, as in EIGRP\" is wrong because delay is not the OSPF default metric \"The VLAN number\" is wrong because VLAN numbers are not OSPF cost"
  },
{
    "id": "c-113",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which protocol is the IETF first-hop redundancy protocol?",
    "choices": [
      "HSRP",
      "GLBP only",
      "OSPF",
      "VRRP"
    ],
    "answer": 3,
    "explain": "Correct: VRRP is the open standard. Distractors: \"HSRP\" is wrong because HSRP is Cisco proprietary \"GLBP only\" is wrong because GLBP is Cisco proprietary \"OSPF\" is wrong because OSPF is a routing protocol"
  },
{
    "id": "c-114",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "HSRP priority is 110 on R1 and 100 on R2. Preempt is off. R1 reloads and returns. Who is active?",
    "choices": [
      "Both",
      "Neither",
      "R2, because R1 does not preempt",
      "R1, because it has the higher priority"
    ],
    "answer": 2,
    "explain": "Correct: Without preempt, the current active router keeps the role. Distractors: \"Both\" is wrong because one router is active \"Neither\" is wrong because a standby exists \"R1, because it has the higher priority\" is wrong because higher priority wins only when preempt is enabled or the group is electing"
  },
{
    "id": "c-115",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Hosts use 10.1.1.1 as the gateway. HSRP virtual IP is 10.1.1.1. R1 physical IP is 10.1.1.2. What should stay the same after failover?",
    "choices": [
      "The native VLAN",
      "The host gateway address",
      "The active router's physical IP",
      "The OSPF process ID"
    ],
    "answer": 1,
    "explain": "Correct: Hosts keep using the virtual IP. Distractors: \"The native VLAN\" is wrong because the native VLAN does not change because of HSRP \"The active router's physical IP\" is wrong because the physical IP belongs to one router \"The OSPF process ID\" is wrong because OSPF is independent of the host gateway setting"
  },
{
    "id": "c-116",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "show ip route displays O IA 10.2.2.0/24. What does IA mean?",
    "choices": [
      "The OSPF route came from another area",
      "The route is inactive",
      "The route is a default route",
      "The route is directly connected"
    ],
    "answer": 0,
    "explain": "Correct: IA marks an OSPF inter-area route. Distractors: \"The route is inactive\" is wrong because the route is installed if it appears in the table \"The route is a default route\" is wrong because a default route is marked with an asterisk or gateway of last resort \"The route is directly connected\" is wrong because connected routes use C"
  },
{
    "id": "c-117",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the administrative distance of a connected route?",
    "choices": [
      "1",
      "90",
      "110",
      "0"
    ],
    "answer": 3,
    "explain": "Correct: Connected routes have AD 0. Distractors: \"1\" is wrong because static routes have AD 1 \"90\" is wrong because EIGRP internal is 90 \"110\" is wrong because OSPF is 110"
  },
{
    "id": "c-118",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A static route points to next hop 10.1.1.2, but 10.1.1.2 is unreachable. What happens to that static route?",
    "choices": [
      "It becomes a connected route",
      "It changes the router ID",
      "It is not installed in the routing table",
      "It is installed with AD 0"
    ],
    "answer": 2,
    "explain": "Correct: A static route needs a reachable next hop to be installed. Distractors: \"It becomes a connected route\" is wrong because it remains a static route \"It changes the router ID\" is wrong because the router ID is separate \"It is installed with AD 0\" is wrong because AD 0 is for connected routes"
  },
{
    "id": "c-119",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The OSPF dead interval is usually how many times the hello interval on Cisco defaults?",
    "choices": [
      "10",
      "4",
      "2",
      "3"
    ],
    "answer": 1,
    "explain": "Correct: Default hello 10 and dead 40 means the dead interval is four times hello. Distractors: \"10\" is wrong because 10 would be 100 \"2\" is wrong because 2 would be 20 \"3\" is wrong because 3 would be 30"
  },
{
    "id": "c-120",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command makes an OSPF interface stop sending hellos while still advertising its subnet?",
    "choices": [
      "ip ospf priority 0",
      "passive-interface",
      "shutdown",
      "no network"
    ],
    "answer": 1,
    "explain": "Correct: passive-interface suppresses hellos and keeps the prefix in OSPF. Distractors: \"ip ospf priority 0\" is wrong because priority 0 only blocks DR/BDR \"shutdown\" is wrong because shutdown takes the interface down \"no network\" is wrong because removing the network stops the advertisement"
  },
{
    "id": "c-121",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a local route with code L represent?",
    "choices": [
      "The exact address configured on the local interface",
      "A default route",
      "An OSPF external route",
      "A host learned by ARP only"
    ],
    "answer": 0,
    "explain": "Correct: IOS installs a /32 local route for each interface address. Distractors: \"A default route\" is wrong because a default route is 0.0.0.0/0 \"An OSPF external route\" is wrong because external OSPF routes use O E1 or O E2 \"A host learned by ARP only\" is wrong because ARP is separate from the local route code"
  },
{
    "id": "c-122",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Two OSPF paths to the same prefix have costs 20 and 30. Which path is installed?",
    "choices": [
      "The cost 30 path",
      "Both, because OSPF ignores cost",
      "Neither",
      "The cost 20 path"
    ],
    "answer": 3,
    "explain": "Correct: OSPF prefers the lowest cost. Distractors: \"The cost 30 path\" is wrong because 30 is worse \"Both, because OSPF ignores cost\" is wrong because OSPF uses cost \"Neither\" is wrong because a valid lower-cost path is used"
  },
{
    "id": "c-124",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "VRRP uses which term for the router that forwards traffic for the group?",
    "choices": [
      "Root",
      "Master",
      "Active",
      "Standby only"
    ],
    "answer": 1,
    "explain": "Correct: VRRP calls the forwarding router the master. Distractors: \"Root\" is wrong because root is an STP term \"Active\" is wrong because Active is the HSRP term \"Standby only\" is wrong because standby is the backup role"
  },
{
    "id": "c-125",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "You need a backup default route that appears only if the primary default with AD 1 fails. Which AD fits the backup?",
    "choices": [
      "50",
      "0",
      "1",
      "A lower AD than the primary"
    ],
    "answer": 0,
    "explain": "Correct: The backup needs a higher AD than the primary. Distractors: \"0\" is wrong because 0 is connected \"1\" is wrong because 1 matches the primary and would load-share or compete \"A lower AD than the primary\" is wrong because a lower AD would make the backup preferred"
  },
{
    "id": "c-126",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "show ip ospf interface says Area not advertised. What is the usual cause?",
    "choices": [
      "The cable is a crossover",
      "The hostname is too long",
      "NTP is unsynchronized",
      "No OSPF network statement or interface command covers that address"
    ],
    "answer": 3,
    "explain": "Correct: OSPF must be enabled on the interface for the area to be advertised. Distractors: \"The cable is a crossover\" is wrong because cable type does not set the OSPF area \"The hostname is too long\" is wrong because hostname length is unrelated \"NTP is unsynchronized\" is wrong because NTP does not enable OSPF on an interface"
  },
{
    "id": "c-127",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which route code means the network is directly attached?",
    "choices": [
      "O",
      "D",
      "C",
      "S"
    ],
    "answer": 2,
    "explain": "Correct: C means connected. Distractors: \"O\" is wrong because O is OSPF \"D\" is wrong because D is EIGRP \"S\" is wrong because S is static"
  },
{
    "id": "c-128",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "If two routes have the same prefix length, what is compared next?",
    "choices": [
      "The native VLAN",
      "Administrative distance",
      "The hostname",
      "The MAC address"
    ],
    "answer": 1,
    "explain": "Correct: Lower AD is preferred after the prefix length matches. Distractors: \"The native VLAN\" is wrong because native VLAN is Layer 2 \"The hostname\" is wrong because hostname is not a route selector \"The MAC address\" is wrong because MAC is used after the next hop is chosen"
  },
{
    "id": "c-129",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the purpose of the OSPF router ID?",
    "choices": [
      "To uniquely identify the router in the OSPF domain",
      "To replace the interface IP",
      "To set the native VLAN",
      "To elect the STP root"
    ],
    "answer": 0,
    "explain": "Correct: The RID identifies the router. Distractors: \"To replace the interface IP\" is wrong because interfaces still use their IP addresses \"To set the native VLAN\" is wrong because VLAN is unrelated \"To elect the STP root\" is wrong because STP uses bridge ID"
  },
{
    "id": "c-130",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "HSRP version 1 group 1 uses which virtual MAC?",
    "choices": [
      "0000.0c07.ac01",
      "0000.0c9f.f001",
      "0007.b400.0101",
      "The physical MAC of the active router"
    ],
    "answer": 0,
    "explain": "Correct: HSRPv1 virtual MAC is 0000.0c07.acXX, where XX is the group in hex. Distractors: \"0000.0c9f.f001\" is wrong because 0000.0c9f.f001 is HSRPv2 \"0007.b400.0101\" is wrong because 0007.b400 is a VRRP-style MAC pattern \"The physical MAC of the active router\" is wrong because the active physical MAC is not the virtual gateway MAC"
  },
{
    "id": "c-131",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two OSPF neighbor requirements must match? Choose two.",
    "choices": [
      "Area ID",
      "Hello and dead timers",
      "Process ID",
      "Hostname"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Area and timers must match. Process ID and hostname are local. Distractors: \"Process ID\" is wrong because Process ID is locally significant. \"Hostname\" is wrong because Hostnames do not have to match."
  },
{
    "id": "c-132",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "multi",
    "difficulty": "hard",
    "prompt": "Which two statements about HSRP preempt are true? Choose two.",
    "choices": [
      "Preempt lets a higher-priority router take the active role after it returns",
      "Without preempt, the current active router keeps the role",
      "Preempt changes the virtual IP",
      "Preempt disables the standby router"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Preempt controls whether a recovered higher-priority router becomes active again. Distractors: \"Preempt changes the virtual IP\" is wrong because The virtual IP stays the same. \"Preempt disables the standby router\" is wrong because The standby role remains available."
  },
{
    "id": "c-133",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "order",
    "difficulty": "hard",
    "prompt": "Order these OSPF neighbor states from first to last on a link that becomes fully adjacent.",
    "orderItems": [
      "Down",
      "Init",
      "2-Way",
      "Full"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: Down \u2192 Init \u2192 2-Way \u2192 Full. A neighbor starts Down, hears a hello and enters Init, reaches 2-Way, and finishes Full after database exchange. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "c-134",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each OSPF term to its meaning.",
    "matchLeft": [
      "RID",
      "DR",
      "BDR"
    ],
    "matchRight": [
      "Backup designated router",
      "Router identifier",
      "Designated router"
    ],
    "matchAnswer": [
      1,
      2,
      0
    ],
    "explain": "RID identifies the router. DR and BDR are the elected routers on a broadcast segment."
  },
{
    "id": "c-135",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Why is the neighbor list empty?",
    "exhibit": "R1# show ip ospf interface gi0/0\nGigabitEthernet0/0 is up, line protocol is up\n  Internet Address 10.1.1.1/30, Area 0\n  Timer intervals configured, Hello 10, Dead 40\nR2# show ip ospf interface gi0/0\nGigabitEthernet0/0 is up, line protocol is up\n  Internet Address 10.1.1.2/30, Area 1\n  Timer intervals configured, Hello 10, Dead 40",
    "choices": [
      "The OSPF areas do not match",
      "The hello timers do not match",
      "The link is down",
      "The IP addresses are in different subnets"
    ],
    "answer": 0,
    "explain": "Correct: R1 is in area 0 and R2 is in area 1. Area IDs must match. Distractors: \"The hello timers do not match\" is wrong because both sides show hello 10 and dead 40 \"The link is down\" is wrong because both interfaces are up/up \"The IP addresses are in different subnets\" is wrong because 10.1.1.1/30 and 10.1.1.2/30 are in the same subnet"
  },
{
    "id": "c-136",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which next hop is used for 10.9.9.8?",
    "exhibit": "O 10.9.9.0/24 [110/2] via 10.1.1.2, GigabitEthernet0/0\nS* 0.0.0.0/0 [1/0] via 203.0.113.1",
    "choices": [
      "10.1.1.2",
      "203.0.113.1",
      "10.9.9.8",
      "The local interface"
    ],
    "answer": 0,
    "explain": "Correct: 10.9.9.8 matches 10.9.9.0/24, whose next hop is 10.1.1.2. Distractors: \"203.0.113.1\" is wrong because 203.0.113.1 is the default route, used only when no more specific route matches \"10.9.9.8\" is wrong because 10.9.9.8 is the destination, not the next hop \"The local interface\" is wrong because the route is learned via a next hop, not treated as connected"
  },
{
    "id": "c-137",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which timer is configured on this interface?",
    "exhibit": "Timer intervals configured, Hello 5, Dead 20, Wait 20, Retransmit 5",
    "choices": [
      "Hello 5 and dead 20",
      "Hello 10 and dead 40",
      "Hello 30 and dead 120",
      "OSPF is passive"
    ],
    "answer": 0,
    "explain": "Correct: The timer line shows hello 5 and dead 20. Distractors: \"Hello 10 and dead 40\" is wrong because 10/40 is the default, not this exhibit \"Hello 30 and dead 120\" is wrong because 30/120 is the NBMA default, not this exhibit \"OSPF is passive\" is wrong because the exhibit shows timers, not a passive flag"
  },
{
    "id": "c-140",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command shows the OSPF router ID and networks?",
    "choices": [
      "show vlan brief",
      "show cdp neighbors",
      "show ntp status",
      "show ip protocols"
    ],
    "answer": 3,
    "explain": "Correct: show ip protocols lists the routing process, router ID, and advertised networks. Distractors: \"show vlan brief\" is wrong because show vlan brief is switching \"show cdp neighbors\" is wrong because show cdp neighbors is discovery \"show ntp status\" is wrong because show ntp status is time"
  },
{
    "id": "c-141",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does a router do with a packet destined for one of its own interface addresses?",
    "choices": [
      "It changes the destination MAC and forwards it",
      "It drops every local packet",
      "It processes the packet locally",
      "It floods the packet"
    ],
    "answer": 2,
    "explain": "Correct: A packet to the router's own address is delivered to the router. Distractors: \"It changes the destination MAC and forwards it\" is wrong because the packet is not forwarded onward \"It drops every local packet\" is wrong because local packets are accepted \"It floods the packet\" is wrong because routers do not flood routed packets"
  },
{
    "id": "c-142",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A host route is a static route with which prefix length?",
    "choices": [
      "/0",
      "/32",
      "/24",
      "/30"
    ],
    "answer": 1,
    "explain": "Correct: An IPv4 host route uses /32. Distractors: \"/0\" is wrong because /0 is the default route \"/24\" is wrong because /24 is a subnet \"/30\" is wrong because /30 is a small subnet"
  },
{
    "id": "c-143",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "ipv6 route ::/0 2001:db8:12::1 does what?",
    "choices": [
      "Installs an IPv6 default route",
      "Assigns a link-local address",
      "Enables OSPFv3",
      "Creates a VLAN"
    ],
    "answer": 0,
    "explain": "Correct: ::/0 is the IPv6 default prefix. Distractors: \"Assigns a link-local address\" is wrong because address assignment uses ipv6 address \"Enables OSPFv3\" is wrong because OSPFv3 uses router configuration \"Creates a VLAN\" is wrong because VLANs are Layer 2"
  },
{
    "id": "c-144",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command sets OSPF priority 0 on an interface?",
    "choices": [
      "ip ospf cost 0",
      "passive-interface",
      "router-id 0.0.0.0",
      "ip ospf priority 0"
    ],
    "answer": 3,
    "explain": "Correct: Priority 0 makes the router ineligible for DR and BDR. Distractors: \"ip ospf cost 0\" is wrong because cost 0 is not the priority command \"passive-interface\" is wrong because passive stops hellos \"router-id 0.0.0.0\" is wrong because router-id 0.0.0.0 is not a valid way to set priority"
  },
{
    "id": "c-145",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "On a point-to-point OSPF network, what is the default hello interval?",
    "choices": [
      "40 seconds",
      "5 seconds",
      "10 seconds",
      "30 seconds"
    ],
    "answer": 2,
    "explain": "Correct: Point-to-point and broadcast OSPF use hello 10 by default. Distractors: \"40 seconds\" is wrong because 40 is the default dead interval on broadcast and point-to-point \"5 seconds\" is wrong because 5 is not the default \"30 seconds\" is wrong because 30 is the NBMA default"
  },
{
    "id": "c-146",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The dead interval on NBMA and point-to-multipoint OSPF defaults to what?",
    "choices": [
      "30 seconds",
      "120 seconds",
      "40 seconds",
      "10 seconds"
    ],
    "answer": 1,
    "explain": "Correct: Those network types use hello 30 and dead 120 by default. Distractors: \"30 seconds\" is wrong because 30 is the NBMA hello interval \"40 seconds\" is wrong because 40 is the broadcast and point-to-point dead interval \"10 seconds\" is wrong because 10 is the hello interval on broadcast"
  },
{
    "id": "c-147",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which LSA type describes the router's own links inside an area?",
    "choices": [
      "Router LSA, type 1",
      "Network LSA, type 2",
      "Summary LSA, type 3",
      "External LSA, type 5"
    ],
    "answer": 0,
    "explain": "Correct: Type 1 LSAs are flooded within the area by each router. Distractors: \"Network LSA, type 2\" is wrong because type 2 is generated by the DR \"Summary LSA, type 3\" is wrong because type 3 is generated by an ABR \"External LSA, type 5\" is wrong because type 5 is generated by an ASBR"
  },
{
    "id": "c-148",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Who generates a type 2 network LSA?",
    "choices": [
      "Every DROther",
      "The ABR only",
      "The ASBR only",
      "The designated router"
    ],
    "answer": 3,
    "explain": "Correct: The DR originates the type 2 LSA for the broadcast segment. Distractors: \"Every DROther\" is wrong because DROthers do not originate the network LSA \"The ABR only\" is wrong because ABRs originate type 3 summaries \"The ASBR only\" is wrong because ASBRs originate external LSAs"
  },
{
    "id": "c-149",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does an ABR connect?",
    "choices": [
      "Two VLANs only",
      "A PC and a switch",
      "Area 0 and another OSPF area",
      "Two autonomous systems only"
    ],
    "answer": 2,
    "explain": "Correct: An area border router has interfaces in more than one area, including the backbone. Distractors: \"Two VLANs only\" is wrong because VLANs are Layer 2 \"A PC and a switch\" is wrong because a PC connection is not the ABR definition \"Two autonomous systems only\" is wrong because an ASBR connects to another routing domain"
  },
{
    "id": "c-150",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "OSPF neighbors are stuck in ExStart. Which mismatch is a common cause?",
    "choices": [
      "Process ID mismatch",
      "Description mismatch",
      "MTU mismatch",
      "Hostname mismatch"
    ],
    "answer": 2,
    "explain": "Correct: An MTU mismatch can stall database exchange in ExStart or Exchange. Distractors: \"Process ID mismatch\" is wrong because process IDs do not have to match \"Description mismatch\" is wrong because descriptions do not have to match \"Hostname mismatch\" is wrong because hostnames do not have to match"
  },
{
    "id": "c-151",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command clears the OSPF process so a new router ID can take effect?",
    "choices": [
      "debug ip ospf adj",
      "clear ip ospf process",
      "reload only",
      "clear ip route * only"
    ],
    "answer": 1,
    "explain": "Correct: A RID change takes effect after the process is cleared or the router reloads. Distractors: \"debug ip ospf adj\" is wrong because debug only displays events \"reload only\" is wrong because reload works but is not the targeted command \"clear ip route * only\" is wrong because clearing routes does not restart OSPF"
  },
{
    "id": "c-152",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What address do hosts use as the gateway in a VRRP group?",
    "choices": [
      "The virtual IP",
      "The master physical IP only",
      "The backup physical IP",
      "224.0.0.18"
    ],
    "answer": 0,
    "explain": "Correct: Hosts use the virtual IP so failover does not require a host change. Distractors: \"The master physical IP only\" is wrong because the physical IP fails with that router \"The backup physical IP\" is wrong because the backup physical IP is not the shared gateway \"224.0.0.18\" is wrong because 224.0.0.18 is the VRRP multicast address"
  },
{
    "id": "c-153",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "HSRP uses which multicast address in version 1?",
    "choices": [
      "224.0.0.5",
      "224.0.0.18",
      "224.0.0.102",
      "224.0.0.2"
    ],
    "answer": 3,
    "explain": "Correct: HSRPv1 hellos use 224.0.0.2. Distractors: \"224.0.0.5\" is wrong because 224.0.0.5 is OSPF \"224.0.0.18\" is wrong because 224.0.0.18 is VRRP \"224.0.0.102\" is wrong because 224.0.0.102 is HSRPv2"
  },
{
    "id": "c-154",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A route is marked O E2. What kind of route is it?",
    "choices": [
      "A connected route",
      "A static default route",
      "An OSPF external type 2 route",
      "An inter-area OSPF route"
    ],
    "answer": 2,
    "explain": "Correct: E2 marks an external type 2 OSPF route. Distractors: \"A connected route\" is wrong because connected routes use C \"A static default route\" is wrong because static defaults use S* \"An inter-area OSPF route\" is wrong because inter-area routes are marked IA"
  },
{
    "id": "c-155",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the administrative distance of a static route?",
    "choices": [
      "120",
      "1",
      "0",
      "110"
    ],
    "answer": 1,
    "explain": "Correct: Static routes have AD 1. Distractors: \"120\" is wrong because 120 is RIP \"0\" is wrong because 0 is connected \"110\" is wrong because 110 is OSPF"
  },
{
    "id": "c-156",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "RIP AD is 120 and a static route AD is 1. Both reach 10.4.4.0/24. Which route is used?",
    "choices": [
      "The static route",
      "The RIP route",
      "Both",
      "Neither"
    ],
    "answer": 0,
    "explain": "Correct: Lower AD wins when the prefix length is the same. Distractors: \"The RIP route\" is wrong because RIP has the higher AD \"Both\" is wrong because the ADs differ, so they are not equal \"Neither\" is wrong because a matching route is used"
  },
{
    "id": "c-157",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A recursive static route fails when what is true?",
    "choices": [
      "The hostname is long",
      "The native VLAN is 99",
      "CDP is enabled",
      "The next hop cannot be resolved"
    ],
    "answer": 3,
    "explain": "Correct: The router must resolve the next hop to an exit interface. Distractors: \"The hostname is long\" is wrong because hostname length is unrelated \"The native VLAN is 99\" is wrong because native VLAN is unrelated \"CDP is enabled\" is wrong because CDP is unrelated"
  },
{
    "id": "c-158",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command enables OSPF on interfaces in 192.168.1.0/24 in area 0?",
    "choices": [
      "ospf 192.168.1.0",
      "area 0 enable",
      "network 192.168.1.0 0.0.0.255 area 0",
      "network 192.168.1.0 255.255.255.0 area 0"
    ],
    "answer": 2,
    "explain": "Correct: The network statement uses a wildcard mask. Distractors: \"ospf 192.168.1.0\" is wrong because ospf is not the network command \"area 0 enable\" is wrong because area 0 enable is not valid syntax \"network 192.168.1.0 255.255.255.0 area 0\" is wrong because the subnet mask is not the wildcard"
  },
{
    "id": "c-159",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Two routers have matching areas and timers, but one side's interface is shutdown. Does OSPF form a neighbor?",
    "choices": [
      "Yes, if CDP is enabled",
      "No, the interface must be up",
      "Yes, OSPF ignores interface state",
      "Yes, if the process IDs match"
    ],
    "answer": 1,
    "explain": "Correct: OSPF needs an operational interface. Distractors: \"Yes, if CDP is enabled\" is wrong because CDP does not form OSPF neighbors \"Yes, OSPF ignores interface state\" is wrong because interface state matters \"Yes, if the process IDs match\" is wrong because process ID does not override a down interface"
  },
{
    "id": "c-160",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does the routing table entry is directly connected mean?",
    "choices": [
      "The prefix is unreachable",
      "The prefix is on a local interface",
      "The prefix was learned by OSPF",
      "The prefix is a default route"
    ],
    "answer": 1,
    "explain": "Correct: Connected means the router has an interface in that prefix. Distractors: \"The prefix is unreachable\" is wrong because unreachable prefixes are not installed as connected \"The prefix was learned by OSPF\" is wrong because OSPF routes use a next hop \"The prefix is a default route\" is wrong because a default route is 0.0.0.0/0"
  },
{
    "id": "c-161",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "R1 priority 120 and R2 priority 110. Preempt is enabled on R1. R1 returns after a failure. Who becomes active?",
    "choices": [
      "R1",
      "R2",
      "Both",
      "Neither"
    ],
    "answer": 0,
    "explain": "Correct: With preempt, the higher priority router takes the active role when it returns. Distractors: \"R2\" is wrong because R2 has the lower priority \"Both\" is wrong because one router is active \"Neither\" is wrong because the group still has an active router"
  },
{
    "id": "c-162",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the OSPF cost of a 100 Mbps interface when the reference bandwidth is 100 Mbps?",
    "choices": [
      "10",
      "100",
      "0",
      "1"
    ],
    "answer": 3,
    "explain": "Correct: Cost is reference bandwidth divided by interface bandwidth, and the minimum cost is 1. Distractors: \"10\" is wrong because 10 would be a 10 Mbps result with that reference \"100\" is wrong because 100 is the bandwidth, not the cost \"0\" is wrong because cost is never 0"
  },
{
    "id": "c-163",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which prefix is an IPv4 default route?",
    "choices": [
      "127.0.0.0/8",
      "169.254.0.0/16",
      "0.0.0.0/0",
      "255.255.255.255/32"
    ],
    "answer": 2,
    "explain": "Correct: The default route matches every destination. Distractors: \"127.0.0.0/8\" is wrong because 127.0.0.0/8 is loopback \"169.254.0.0/16\" is wrong because 169.254.0.0/16 is link-local \"255.255.255.255/32\" is wrong because /32 is a host route"
  },
{
    "id": "c-164",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A router has priority 1 and another has priority 0 on the same broadcast segment. Who can become DR?",
    "choices": [
      "Neither",
      "Only the router with priority 1",
      "Only the router with priority 0",
      "Both"
    ],
    "answer": 1,
    "explain": "Correct: Priority 0 cannot be DR or BDR. Distractors: \"Neither\" is wrong because a DR is elected if an eligible router exists \"Only the router with priority 0\" is wrong because priority 0 is ineligible \"Both\" is wrong because the priority 0 router cannot be DR"
  },
{
    "id": "c-165",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Equal-cost OSPF routes to the same prefix can be used for what?",
    "choices": [
      "Load sharing",
      "STP root election",
      "Native VLAN assignment",
      "DHCP snooping"
    ],
    "answer": 0,
    "explain": "Correct: OSPF can install multiple equal-cost paths. Distractors: \"STP root election\" is wrong because STP is Layer 2 \"Native VLAN assignment\" is wrong because native VLAN is Layer 2 \"DHCP snooping\" is wrong because DHCP snooping is a security feature"
  },
{
    "id": "c-166",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "show ip route shows Gateway of last resort is 203.0.113.1. What does that identify?",
    "choices": [
      "The OSPF DR",
      "The HSRP standby",
      "The DNS server",
      "The next hop of the default route"
    ],
    "answer": 3,
    "explain": "Correct: The gateway of last resort is the default-route next hop. Distractors: \"The OSPF DR\" is wrong because the DR is an OSPF role \"The HSRP standby\" is wrong because the standby is an HSRP role \"The DNS server\" is wrong because DNS is name resolution"
  },
{
    "id": "c-167",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which state means an OSPF router has seen its own router ID in a neighbor hello?",
    "choices": [
      "Init",
      "Attempt",
      "2-Way",
      "Down"
    ],
    "answer": 2,
    "explain": "Correct: 2-Way means bidirectional communication. Distractors: \"Init\" is wrong because Init means a hello was received but the local RID was not seen \"Attempt\" is wrong because Attempt is used on NBMA \"Down\" is wrong because Down means no hello has been received"
  },
{
    "id": "c-168",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What happens to the HSRP virtual MAC when the active router fails over?",
    "choices": [
      "It becomes the OSPF RID",
      "It stays the same and moves to the new active router",
      "It changes to the new router's burned-in MAC",
      "It is deleted"
    ],
    "answer": 1,
    "explain": "Correct: Hosts keep the same virtual MAC and IP. Distractors: \"It becomes the OSPF RID\" is wrong because the RID is not a MAC \"It changes to the new router's burned-in MAC\" is wrong because the burned-in MAC is not the gateway MAC \"It is deleted\" is wrong because the virtual MAC remains"
  },
{
    "id": "c-169",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A floating static route with AD 130 is configured, and OSPF already has the same prefix. Which route is in the table?",
    "choices": [
      "The OSPF route",
      "The floating static route",
      "Both",
      "Neither"
    ],
    "answer": 0,
    "explain": "Correct: OSPF AD 110 is better than static AD 130. Distractors: \"The floating static route\" is wrong because the higher AD backup stays hidden \"Both\" is wrong because different ADs are not installed as equals \"Neither\" is wrong because the OSPF route is valid"
  },
{
    "id": "c-170",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command displays OSPF interface timers and area?",
    "choices": [
      "show ip ospf interface",
      "show ip route",
      "show vlan brief",
      "show standby"
    ],
    "answer": 0,
    "explain": "Correct: show ip ospf interface reports area and timers. Distractors: \"show ip route\" is wrong because show ip route shows prefixes \"show vlan brief\" is wrong because show vlan brief shows VLANs \"show standby\" is wrong because show standby shows HSRP"
  },
{
    "id": "c-171",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command shows a summary of interface IP addresses and status?",
    "choices": [
      "show running-config",
      "show version",
      "show clock",
      "show ip interface brief"
    ],
    "answer": 3,
    "explain": "Correct: show ip interface brief is the address summary. Distractors: \"show running-config\" is wrong because show running-config is the full config \"show version\" is wrong because show version is hardware and software \"show clock\" is wrong because show clock is the time"
  },
{
    "id": "c-172",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A packet matches no specific route, and a default route exists. What happens?",
    "choices": [
      "The packet is always dropped",
      "The packet is sent to the native VLAN",
      "The packet is forwarded using the default route",
      "The packet is flooded"
    ],
    "answer": 2,
    "explain": "Correct: The default route is used when no more specific route matches. Distractors: \"The packet is always dropped\" is wrong because a default route prevents the drop \"The packet is sent to the native VLAN\" is wrong because native VLAN is Layer 2 \"The packet is flooded\" is wrong because routers do not flood unknown packets"
  },
{
    "id": "c-173",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The OSPF router ID is chosen from which address if no router-id is configured and no loopback exists?",
    "choices": [
      "The hostname",
      "The highest IP address on an active interface",
      "The lowest MAC address",
      "The native VLAN"
    ],
    "answer": 1,
    "explain": "Correct: Without a manual RID or loopback, OSPF uses the highest active interface IP. Distractors: \"The hostname\" is wrong because hostname is not the RID \"The lowest MAC address\" is wrong because MAC is used by STP \"The native VLAN\" is wrong because VLAN is unrelated"
  },
{
    "id": "c-174",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which HSRP router forwards traffic for the virtual IP?",
    "choices": [
      "The active router",
      "The standby router",
      "Every router in the group",
      "The DR"
    ],
    "answer": 0,
    "explain": "Correct: The active router forwards for the group. Distractors: \"The standby router\" is wrong because standby waits to take over \"Every router in the group\" is wrong because only the active router forwards \"The DR\" is wrong because DR is an OSPF role"
  },
{
    "id": "c-175",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What must be true for an exit-interface static route on Ethernet?",
    "choices": [
      "The interface must be a trunk",
      "OSPF must be enabled",
      "The native VLAN must be 1",
      "The router must be able to resolve the next hop on that interface, often with proxy ARP or a next hop"
    ],
    "answer": 3,
    "explain": "Correct: Ethernet is multiaccess, so a next hop is the reliable form. Distractors: \"The interface must be a trunk\" is wrong because a trunk is not required \"OSPF must be enabled\" is wrong because OSPF is not required for a static route \"The native VLAN must be 1\" is wrong because native VLAN 1 is not required"
  },
{
    "id": "c-176",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Passive-interface default does what?",
    "choices": [
      "Deletes the OSPF process",
      "Sets every priority to 0",
      "Makes every OSPF interface passive until a specific interface is enabled",
      "Shuts every interface"
    ],
    "answer": 2,
    "explain": "Correct: The default passive command suppresses hellos on all interfaces. Distractors: \"Deletes the OSPF process\" is wrong because the process remains \"Sets every priority to 0\" is wrong because priority is unchanged \"Shuts every interface\" is wrong because interfaces stay up"
  },
{
    "id": "c-177",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the administrative distance of internal EIGRP?",
    "choices": [
      "1",
      "90",
      "110",
      "120"
    ],
    "answer": 1,
    "explain": "Correct: Internal EIGRP AD is 90. Distractors: \"1\" is wrong because 1 is static \"110\" is wrong because 110 is OSPF \"120\" is wrong because 120 is RIP"
  },
{
    "id": "c-178",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A local route is shown as L 192.168.10.1/32. What address is that?",
    "choices": [
      "The router's own interface address",
      "A remote host",
      "The default gateway of a PC only",
      "An OSPF neighbor"
    ],
    "answer": 0,
    "explain": "Correct: The /32 local route is the interface address itself. Distractors: \"A remote host\" is wrong because remote hosts are reached through other routes \"The default gateway of a PC only\" is wrong because a PC gateway is a host setting \"An OSPF neighbor\" is wrong because an OSPF neighbor is a different device"
  },
{
    "id": "c-179",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "DROther routers form which adjacency with each other?",
    "choices": [
      "Full",
      "Down",
      "ExStart only",
      "2-Way"
    ],
    "answer": 3,
    "explain": "Correct: DROthers stay 2-Way with each other and become Full with the DR and BDR. Distractors: \"Full\" is wrong because Full is with the DR and BDR \"Down\" is wrong because the neighbors are not down \"ExStart only\" is wrong because they do not stop at ExStart"
  },
{
    "id": "c-180",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "multi",
    "difficulty": "hard",
    "prompt": "Which two LSAs are flooded only inside one OSPF area? Choose two.",
    "choices": [
      "Type 1 router LSA",
      "Type 2 network LSA",
      "Type 5 external LSA",
      "A default route from another routing domain"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Type 1 and type 2 LSAs stay inside the area. Type 5 LSAs are flooded through the domain by an ASBR. Distractors: \"Type 5 external LSA\" is wrong because Type 5 LSAs are external and are not limited to one area. \"A default route from another routing domain\" is wrong because A route from another domain is external, not an intra-area LSA."
  },
{
    "id": "c-181",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "order",
    "difficulty": "hard",
    "prompt": "Order OSPF DR election checks on a broadcast segment.",
    "orderItems": [
      "Highest interface priority",
      "Highest router ID if priorities tie"
    ],
    "orderAnswer": [
      0,
      1
    ],
    "explain": "Correct order: Highest interface priority \u2192 Highest router ID if priorities tie. Priority is compared first. The highest router ID breaks a tie. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "c-182",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "match",
    "difficulty": "hard",
    "prompt": "Match each OSPF LSA type to its role.",
    "matchLeft": [
      "Type 1",
      "Type 2",
      "Type 3"
    ],
    "matchRight": [
      "Summary LSA from an ABR",
      "Router LSA",
      "Network LSA from the DR"
    ],
    "matchAnswer": [
      1,
      2,
      0
    ],
    "explain": "Type 1 is the router LSA, type 2 is the network LSA, and type 3 is the summary LSA."
  },
{
    "id": "c-183",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Which interface is passive?",
    "exhibit": "GigabitEthernet0/0 is up\n  Internet Address 10.1.1.1/30, Area 0\n  Neighbor Count is 1\nGigabitEthernet0/1 is up\n  Internet Address 192.168.10.1/24, Area 0\n  No Hellos (Passive interface)",
    "choices": [
      "Gi0/1",
      "Gi0/0",
      "Both",
      "Neither"
    ],
    "answer": 0,
    "explain": "Correct: Gi0/1 shows No Hellos (Passive interface). Distractors: \"Gi0/0\" is wrong because Gi0/0 has a neighbor count \"Both\" is wrong because only Gi0/1 is marked passive \"Neither\" is wrong because one interface is passive"
  },
{
    "id": "c-184",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. What is missing?",
    "exhibit": "Gateway of last resort is not set\nC 192.168.10.0/24 is directly connected, Gi0/0\nC 203.0.113.0/30 is directly connected, Gi0/1",
    "choices": [
      "A default route",
      "A connected route",
      "An interface address",
      "A hostname"
    ],
    "answer": 0,
    "explain": "Correct: Gateway of last resort is not set, and only connected routes are present. Distractors: \"A connected route\" is wrong because connected routes are present \"An interface address\" is wrong because interface addresses are implied by the connected routes \"A hostname\" is wrong because the hostname is not the missing route"
  },
{
    "id": "c-185",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which address should hosts use as the gateway?",
    "exhibit": "Interface Grp Pri State Virtual IP\nGi0/0 1 110 Active 10.1.1.1\nLocal IP 10.1.1.2",
    "choices": [
      "10.1.1.1",
      "10.1.1.2",
      "10.1.1.0",
      "224.0.0.2"
    ],
    "answer": 0,
    "explain": "Correct: Hosts use the virtual IP 10.1.1.1. Distractors: \"10.1.1.2\" is wrong because 10.1.1.2 is the local physical address \"10.1.1.0\" is wrong because 10.1.1.0 is the network address \"224.0.0.2\" is wrong because 224.0.0.2 is the HSRP multicast address"
  },
{
    "id": "c-186",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. What is the neighbor state?",
    "exhibit": "Neighbor ID Pri State Dead Time Address Interface\n2.2.2.2 1 FULL/BDR 00:00:36 10.1.1.2 Gi0/0",
    "choices": [
      "Full, and the neighbor is BDR",
      "Down",
      "Init",
      "The neighbor is DR"
    ],
    "answer": 0,
    "explain": "Correct: FULL/BDR means the adjacency is full and the neighbor is the backup designated router. Distractors: \"Down\" is wrong because the state is not down \"Init\" is wrong because the state is not Init \"The neighbor is DR\" is wrong because BDR is not DR"
  },
{
    "id": "c-190",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which OSPF packet type requests missing LSAs?",
    "choices": [
      "Database description only",
      "Link-state update only",
      "Link-state request",
      "Hello"
    ],
    "answer": 2,
    "explain": "Correct: A link-state request asks for LSAs the router does not have. Distractors: \"Database description only\" is wrong because database description summarizes the database \"Link-state update only\" is wrong because link-state update carries the LSAs after the request \"Hello\" is wrong because hello discovers neighbors"
  },
{
    "id": "c-191",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which OSPF packet acknowledges received LSAs?",
    "choices": [
      "Database description",
      "Link-state acknowledgement",
      "Hello",
      "Link-state request"
    ],
    "answer": 1,
    "explain": "Correct: LSAck confirms LSA receipt. Distractors: \"Database description\" is wrong because DBD describes the database \"Hello\" is wrong because hello is neighbor discovery \"Link-state request\" is wrong because LSR requests LSAs"
  },
{
    "id": "c-192",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does SPF calculate?",
    "choices": [
      "The shortest path tree from the local router",
      "The STP root bridge",
      "The DHCP lease",
      "The native VLAN"
    ],
    "answer": 0,
    "explain": "Correct: OSPF runs SPF on the link-state database. Distractors: \"The STP root bridge\" is wrong because STP elects the root \"The DHCP lease\" is wrong because DHCP assigns addresses \"The native VLAN\" is wrong because native VLAN is Layer 2"
  },
{
    "id": "c-193",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the administrative distance of RIP?",
    "choices": [
      "110",
      "90",
      "1",
      "120"
    ],
    "answer": 3,
    "explain": "Correct: RIP AD is 120. Distractors: \"110\" is wrong because 110 is OSPF \"90\" is wrong because 90 is internal EIGRP \"1\" is wrong because 1 is static"
  },
{
    "id": "c-194",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A static route uses next hop 10.0.0.2 and AD 5. Which command is correct?",
    "choices": [
      "ip route 5 10.9.0.0",
      "route static 10.9.0.0",
      "ip route 10.9.0.0 255.255.0.0 10.0.0.2 5",
      "ip route 10.9.0.0 10.0.0.2 255.255.0.0"
    ],
    "answer": 2,
    "explain": "Correct: The AD is the optional last value. Distractors: \"ip route 5 10.9.0.0\" is wrong because the AD is not the first argument \"route static 10.9.0.0\" is wrong because route static is not the IOS command \"ip route 10.9.0.0 10.0.0.2 255.255.0.0\" is wrong because the mask must follow the prefix"
  },
{
    "id": "c-195",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "VRRP priority defaults to what?",
    "choices": [
      "255",
      "100",
      "1",
      "110"
    ],
    "answer": 1,
    "explain": "Correct: VRRP priority defaults to 100. Distractors: \"255\" is wrong because 255 is not the VRRP default \"1\" is wrong because 1 is not the default \"110\" is wrong because 110 is a common configured value"
  },
{
    "id": "c-196",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command shows only connected routes?",
    "choices": [
      "show ip route connected",
      "show ip route ospf",
      "show ip interface brief",
      "show vlan brief"
    ],
    "answer": 0,
    "explain": "Correct: show ip route connected filters to connected routes. Distractors: \"show ip route ospf\" is wrong because ospf filters to OSPF \"show ip interface brief\" is wrong because interface brief shows addresses \"show vlan brief\" is wrong because vlan brief shows VLANs"
  },
{
    "id": "c-197",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An OSPF interface cost is changed to 50. What happens to path selection?",
    "choices": [
      "The router ID changes",
      "The area ID changes",
      "The hello timer becomes 50",
      "OSPF prefers lower total cost, so the path cost changes"
    ],
    "answer": 3,
    "explain": "Correct: Cost affects the SPF result. Distractors: \"The router ID changes\" is wrong because RID is separate \"The area ID changes\" is wrong because area is separate \"The hello timer becomes 50\" is wrong because hello is a timer, not the cost"
  },
{
    "id": "c-198",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command removes a static route?",
    "choices": [
      "shutdown",
      "no router ospf",
      "no ip route",
      "no ip address"
    ],
    "answer": 2,
    "explain": "Correct: no ip route deletes the static route. Distractors: \"shutdown\" is wrong because shutdown disables an interface \"no router ospf\" is wrong because no router ospf removes the process \"no ip address\" is wrong because no ip address removes an interface address"
  },
{
    "id": "c-199",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the default OSPF dead interval on a broadcast network?",
    "choices": [
      "30 seconds",
      "40 seconds",
      "10 seconds",
      "120 seconds"
    ],
    "answer": 1,
    "explain": "Correct: Broadcast dead interval defaults to 40 seconds. Distractors: \"30 seconds\" is wrong because 30 is the NBMA hello interval \"10 seconds\" is wrong because 10 is the hello interval \"120 seconds\" is wrong because 120 is the NBMA dead interval"
  },
{
    "id": "c-200",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command sets HSRP priority 110 for group 1?",
    "choices": [
      "hsrp priority 110",
      "vrrp 1 priority 110",
      "standby 1 priority 110",
      "standby 1 ip 110"
    ],
    "answer": 2,
    "explain": "Correct: standby group priority sets HSRP priority. Distractors: \"hsrp priority 110\" is wrong because hsrp priority is not the IOS command \"vrrp 1 priority 110\" is wrong because vrrp configures VRRP, not HSRP \"standby 1 ip 110\" is wrong because standby ip sets the virtual IP"
  },
{
    "id": "c-201",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A /24 OSPF route and a /24 static route exist for the same prefix. Which is preferred?",
    "choices": [
      "Neither",
      "The static route, because AD 1 is lower than AD 110",
      "The OSPF route",
      "Both equally"
    ],
    "answer": 1,
    "explain": "Correct: Same prefix length, lower AD wins. Distractors: \"Neither\" is wrong because a valid route is used \"The OSPF route\" is wrong because OSPF has the higher AD \"Both equally\" is wrong because the ADs are not equal"
  },
{
    "id": "c-202",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command sets a manual OSPF router ID?",
    "choices": [
      "router-id 1.1.1.1",
      "ospf router-id",
      "ip ospf id",
      "hostname 1.1.1.1"
    ],
    "answer": 0,
    "explain": "Correct: router-id is configured under the OSPF process. Distractors: \"ospf router-id\" is wrong because ospf router-id is not the syntax \"ip ospf id\" is wrong because ip ospf id is not the command \"hostname 1.1.1.1\" is wrong because hostname does not set the RID"
  },
{
    "id": "c-203",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The routing table shows two equal-cost paths. What can the router do?",
    "choices": [
      "Drop both",
      "Use only the higher next hop",
      "Convert them to static routes",
      "Install both and load-share"
    ],
    "answer": 3,
    "explain": "Correct: Equal-cost paths can be installed together. Distractors: \"Drop both\" is wrong because the router does not drop valid equal paths \"Use only the higher next hop\" is wrong because next-hop numeric order is not the rule \"Convert them to static routes\" is wrong because the routes keep their source"
  },
{
    "id": "c-204",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two OSPF packets are used during database exchange? Choose two.",
    "choices": [
      "Database description",
      "Link-state request",
      "Hello only after Full",
      "CDP advertisement"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: DBD and LSR are part of database exchange. Distractors: \"Hello only after Full\" is wrong because Hellos maintain the neighbor; they are not the database exchange. \"CDP advertisement\" is wrong because CDP is not an OSPF packet."
  },
{
    "id": "c-205",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "order",
    "difficulty": "medium",
    "prompt": "Order the OSPF packets used to request and receive a missing LSA.",
    "orderItems": [
      "Link-state request",
      "Link-state update",
      "Link-state acknowledgement"
    ],
    "orderAnswer": [
      0,
      1,
      2
    ],
    "explain": "Correct order: Link-state request \u2192 Link-state update \u2192 Link-state acknowledgement. The router requests the LSA, receives it in an update, and acknowledges it. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "c-206",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each OSPF packet to its job.",
    "matchLeft": [
      "Hello",
      "DBD",
      "LSR"
    ],
    "matchRight": [
      "Summarize the database",
      "Request a missing LSA",
      "Discover neighbors"
    ],
    "matchAnswer": [
      2,
      0,
      1
    ],
    "explain": "Hello discovers neighbors, DBD summarizes the database, and LSR requests LSAs."
  },
{
    "id": "c-207",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Which cost is better?",
    "exhibit": "O 10.7.7.0/24 [110/20] via 10.1.1.2\nO 10.7.7.0/24 [110/40] via 10.1.1.6",
    "choices": [
      "Cost 20 via 10.1.1.2",
      "Cost 40 via 10.1.1.6",
      "Both equally",
      "Neither"
    ],
    "answer": 0,
    "explain": "Correct: OSPF prefers the lower cost, 20. Distractors: \"Cost 40 via 10.1.1.6\" is wrong because 40 is higher \"Both equally\" is wrong because the costs are not equal \"Neither\" is wrong because a valid route is present"
  },
{
    "id": "c-210",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command enters OSPF router configuration for process 1?",
    "choices": [
      "ospf start 1",
      "router ospf 1",
      "ip ospf 1",
      "router rip"
    ],
    "answer": 1,
    "explain": "Correct: router ospf starts the process. Distractors: \"ospf start 1\" is wrong because ospf start is not valid syntax \"ip ospf 1\" is wrong because ip ospf is not the process command used here \"router rip\" is wrong because router rip starts RIP"
  },
{
    "id": "c-211",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a type 3 LSA advertise?",
    "choices": [
      "A summary of a prefix from another area",
      "The local router's links",
      "The DR's attached routers",
      "An external prefix from another routing domain"
    ],
    "answer": 0,
    "explain": "Correct: Type 3 LSAs are inter-area summaries. Distractors: \"The local router's links\" is wrong because type 1 describes local links \"The DR's attached routers\" is wrong because type 2 describes the broadcast segment \"An external prefix from another routing domain\" is wrong because type 5 describes external prefixes"
  },
{
    "id": "c-212",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "What does a type 5 LSA advertise?",
    "choices": [
      "A router LSA",
      "A network LSA",
      "A summary LSA",
      "An external prefix redistributed into OSPF"
    ],
    "answer": 3,
    "explain": "Correct: Type 5 LSAs carry external routes. Distractors: \"A router LSA\" is wrong because type 1 is a router LSA \"A network LSA\" is wrong because type 2 is a network LSA \"A summary LSA\" is wrong because type 3 is a summary LSA"
  },
{
    "id": "c-213",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which router originates type 3 LSAs?",
    "choices": [
      "An ASBR only",
      "A PC",
      "An ABR",
      "A DROther only"
    ],
    "answer": 2,
    "explain": "Correct: ABRs generate summary LSAs. Distractors: \"An ASBR only\" is wrong because ASBRs originate external LSAs \"A PC\" is wrong because a PC does not originate OSPF LSAs \"A DROther only\" is wrong because DROthers do not originate type 3"
  },
{
    "id": "c-214",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which router originates type 5 LSAs?",
    "choices": [
      "A Layer 2 switch",
      "An ASBR",
      "An ABR only",
      "The DR only"
    ],
    "answer": 1,
    "explain": "Correct: An ASBR redistributes external routes and originates type 5 LSAs. Distractors: \"A Layer 2 switch\" is wrong because a Layer 2 switch does not originate OSPF LSAs \"An ABR only\" is wrong because an ABR originates type 3 \"The DR only\" is wrong because the DR originates type 2"
  },
{
    "id": "c-215",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "OSPF external type 1 adds what to the external metric?",
    "choices": [
      "The internal cost to the ASBR",
      "Only the external metric",
      "The VLAN ID",
      "The hello interval"
    ],
    "answer": 0,
    "explain": "Correct: E1 cost includes the internal path to the ASBR. Distractors: \"Only the external metric\" is wrong because E2 uses the external metric only \"The VLAN ID\" is wrong because VLAN ID is not the metric \"The hello interval\" is wrong because hello interval is a timer"
  },
{
    "id": "c-216",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "OSPF external type 2 uses which metric by default?",
    "choices": [
      "The internal cost only",
      "The hop count",
      "The interface MTU",
      "The external metric only"
    ],
    "answer": 3,
    "explain": "Correct: E2 does not add the internal cost by default. Distractors: \"The internal cost only\" is wrong because E1 adds the internal cost \"The hop count\" is wrong because OSPF does not use hop count \"The interface MTU\" is wrong because MTU is not the route metric"
  },
{
    "id": "c-217",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the OSPF wait timer usually equal to?",
    "choices": [
      "Half the hello interval",
      "The retransmit interval",
      "The dead interval",
      "The hello interval"
    ],
    "answer": 2,
    "explain": "Correct: The wait timer matches the dead interval. Distractors: \"Half the hello interval\" is wrong because wait is not half of hello \"The retransmit interval\" is wrong because retransmit defaults to 5 seconds \"The hello interval\" is wrong because hello is shorter"
  },
{
    "id": "c-218",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command shows the OSPF neighbor table?",
    "choices": [
      "show standby brief",
      "show ip ospf neighbor",
      "show ip route",
      "show cdp neighbors"
    ],
    "answer": 1,
    "explain": "Correct: The neighbor table lists OSPF adjacencies. Distractors: \"show standby brief\" is wrong because standby shows HSRP \"show ip route\" is wrong because show ip route shows prefixes \"show cdp neighbors\" is wrong because CDP is discovery"
  },
{
    "id": "c-219",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A route shows [1/0]. What does the 0 represent?",
    "choices": [
      "The metric of a static route",
      "The administrative distance",
      "The VLAN ID",
      "The hello timer"
    ],
    "answer": 0,
    "explain": "Correct: Static routes display metric 0. Distractors: \"The administrative distance\" is wrong because AD is the first number, 1 \"The VLAN ID\" is wrong because VLAN is unrelated \"The hello timer\" is wrong because hello is unrelated"
  },
{
    "id": "c-220",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "You configure ip route 10.8.8.0 255.255.255.0 10.1.1.2. The next hop is reachable. What appears in the table?",
    "choices": [
      "S 10.8.8.0/24 via 10.1.1.2",
      "C 10.8.8.0/24",
      "O 10.8.8.0/24",
      "No route"
    ],
    "answer": 0,
    "explain": "Correct: A reachable static route is installed with code S. Distractors: \"C 10.8.8.0/24\" is wrong because connected routes are local prefixes \"O 10.8.8.0/24\" is wrong because OSPF routes use code O \"No route\" is wrong because the route is valid"
  },
{
    "id": "c-221",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command enables HSRP preempt for group 1?",
    "choices": [
      "standby 1 priority",
      "standby 1 ip",
      "standby 1 track",
      "standby 1 preempt"
    ],
    "answer": 3,
    "explain": "Correct: preempt lets the router take the active role. Distractors: \"standby 1 priority\" is wrong because priority sets the election value \"standby 1 ip\" is wrong because ip sets the virtual address \"standby 1 track\" is wrong because track is a separate feature"
  },
{
    "id": "c-222",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Two routers are in the same subnet, but one uses hello 10 and the other uses hello 30. What is the neighbor state?",
    "choices": [
      "2-Way forever",
      "The DR changes the timer automatically",
      "No adjacency forms",
      "Full"
    ],
    "answer": 2,
    "explain": "Correct: Hello timers must match. Distractors: \"2-Way forever\" is wrong because 2-Way is not maintained without matching hellos \"The DR changes the timer automatically\" is wrong because timers do not change themselves \"Full\" is wrong because Full requires matching timers"
  },
{
    "id": "c-223",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which IPv6 command enables the router to forward IPv6 packets?",
    "choices": [
      "ip routing",
      "ipv6 unicast-routing",
      "ipv6 address",
      "ipv6 route"
    ],
    "answer": 1,
    "explain": "Correct: ipv6 unicast-routing enables IPv6 forwarding. Distractors: \"ip routing\" is wrong because ip routing is IPv4 \"ipv6 address\" is wrong because ipv6 address assigns an address \"ipv6 route\" is wrong because ipv6 route adds a static route"
  },
{
    "id": "c-224",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which code marks an OSPF route in the IPv4 routing table?",
    "choices": [
      "O",
      "S",
      "C",
      "R"
    ],
    "answer": 0,
    "explain": "Correct: O means OSPF. Distractors: \"S\" is wrong because S is static \"C\" is wrong because C is connected \"R\" is wrong because R is RIP"
  },
{
    "id": "c-225",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does the OSPF reference bandwidth default to on many Cisco routers?",
    "choices": [
      "1 Gbps",
      "10 Mbps",
      "1 Mbps",
      "100 Mbps"
    ],
    "answer": 3,
    "explain": "Correct: The classic default reference bandwidth is 100 Mbps. Distractors: \"1 Gbps\" is wrong because 1 Gbps is a common manual change \"10 Mbps\" is wrong because 10 Mbps is not the default \"1 Mbps\" is wrong because 1 Mbps is not the default"
  },
{
    "id": "c-226",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "If the reference bandwidth stays at 100 Mbps, what OSPF cost does a 1 Gbps interface receive?",
    "choices": [
      "100",
      "0",
      "1",
      "10"
    ],
    "answer": 2,
    "explain": "Correct: Cost cannot go below 1, so 1 Gbps and 100 Mbps both get cost 1 with the default reference. Distractors: \"100\" is wrong because 100 is not the cost \"0\" is wrong because 0 is not a valid OSPF cost \"10\" is wrong because 10 would require a different calculation"
  },
{
    "id": "c-227",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What happens when a more specific route and a less specific route both match?",
    "choices": [
      "The packet is dropped",
      "The more specific route is used",
      "The less specific route is used",
      "Both are used equally"
    ],
    "answer": 1,
    "explain": "Correct: Longest prefix match wins. Distractors: \"The packet is dropped\" is wrong because a matching route is used \"The less specific route is used\" is wrong because less specific loses \"Both are used equally\" is wrong because different lengths are not equal"
  },
{
    "id": "c-228",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the HSRP standby router doing?",
    "choices": [
      "Waiting to take over if the active router fails",
      "Forwarding all virtual-IP traffic",
      "Electing the OSPF DR",
      "Blocking BPDUs"
    ],
    "answer": 0,
    "explain": "Correct: The standby is the backup gateway. Distractors: \"Forwarding all virtual-IP traffic\" is wrong because the active router forwards \"Electing the OSPF DR\" is wrong because DR is OSPF \"Blocking BPDUs\" is wrong because BPDU handling is STP"
  },
{
    "id": "c-229",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An interface is covered by two OSPF network statements in different areas. Which area does the simulator use first?",
    "choices": [
      "The highest area ID",
      "Area 0 always",
      "The lowest area ID",
      "The first matching network statement"
    ],
    "answer": 3,
    "explain": "Correct: The first matching statement determines the area, so a leftover wrong statement can keep the adjacency down. Distractors: \"The highest area ID\" is wrong because the highest area is not the rule \"Area 0 always\" is wrong because area 0 is not automatic \"The lowest area ID\" is wrong because the lowest area is not the rule"
  },
{
    "id": "c-230",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A default route is installed and a more specific route also matches. Which route is used?",
    "choices": [
      "The default route",
      "Both equally",
      "Neither",
      "The more specific route"
    ],
    "answer": 3,
    "explain": "Correct: Longest match prefers the specific route. Distractors: \"The default route\" is wrong because the default is used only when nothing more specific matches \"Both equally\" is wrong because the lengths differ \"Neither\" is wrong because a match exists"
  },
{
    "id": "c-231",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "show ip route ospf shows no routes, but show ip ospf neighbor shows FULL. What is a likely cause?",
    "choices": [
      "The interfaces have no IP addresses",
      "The router has no hostname",
      "The neighbor is up, but no OSPF prefixes have been learned yet",
      "OSPF is disabled"
    ],
    "answer": 2,
    "explain": "Correct: A full adjacency does not guarantee that remote prefixes are already in the table. Distractors: \"The interfaces have no IP addresses\" is wrong because neighbors require addresses \"The router has no hostname\" is wrong because hostname is unrelated \"OSPF is disabled\" is wrong because a FULL neighbor means OSPF is running"
  },
{
    "id": "c-232",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which network type does not elect a DR?",
    "choices": [
      "The default Ethernet type",
      "Point-to-point",
      "Broadcast",
      "NBMA"
    ],
    "answer": 1,
    "explain": "Correct: Point-to-point OSPF has no DR election. Distractors: \"The default Ethernet type\" is wrong because Ethernet defaults to broadcast \"Broadcast\" is wrong because broadcast elects a DR \"NBMA\" is wrong because NBMA elects a DR"
  },
{
    "id": "c-233",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "HSRP group 10 in version 1 uses which virtual MAC ending?",
    "choices": [
      "ac0a",
      "ac10",
      "000a",
      "0a00"
    ],
    "answer": 0,
    "explain": "Correct: The group is encoded in hex, and 10 decimal is 0a. Distractors: \"ac10\" is wrong because ac10 would be group 16 \"000a\" is wrong because 000a is incomplete \"0a00\" is wrong because 0a00 is the wrong byte order"
  },
{
    "id": "c-234",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does a lower administrative distance mean?",
    "choices": [
      "The path is slower",
      "The prefix is less specific",
      "The route is external",
      "The routing source is more trusted"
    ],
    "answer": 3,
    "explain": "Correct: Lower AD is preferred. Distractors: \"The path is slower\" is wrong because speed is metric or bandwidth \"The prefix is less specific\" is wrong because prefix length is separate \"The route is external\" is wrong because external is a route type"
  },
{
    "id": "c-235",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command advertises a loopback into OSPF area 0?",
    "choices": [
      "loopback ospf",
      "passive-interface loopback",
      "network 1.1.1.1 0.0.0.0 area 0",
      "network 1.1.1.1 255.255.255.255 area 0"
    ],
    "answer": 2,
    "explain": "Correct: A host wildcard of 0.0.0.0 matches the loopback address. Distractors: \"loopback ospf\" is wrong because loopback ospf is not the command \"passive-interface loopback\" is wrong because passive does not advertise by itself \"network 1.1.1.1 255.255.255.255 area 0\" is wrong because 255.255.255.255 is not the host wildcard"
  },
{
    "id": "c-236",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An IPv6 static route uses a link-local next hop. What else must the command include?",
    "choices": [
      "The HSRP group",
      "The exit interface",
      "The native VLAN",
      "The OSPF process ID"
    ],
    "answer": 1,
    "explain": "Correct: A link-local next hop is meaningful only with the exit interface. Distractors: \"The HSRP group\" is wrong because HSRP is not required \"The native VLAN\" is wrong because native VLAN is Layer 2 \"The OSPF process ID\" is wrong because OSPF is not required"
  },
{
    "id": "c-237",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does the via keyword identify in a routing table?",
    "choices": [
      "The next-hop address",
      "The outgoing VLAN name",
      "The source MAC",
      "The syslog server"
    ],
    "answer": 0,
    "explain": "Correct: via names the next hop. Distractors: \"The outgoing VLAN name\" is wrong because VLAN name is not the next hop \"The source MAC\" is wrong because MAC is resolved later \"The syslog server\" is wrong because syslog is unrelated"
  },
{
    "id": "c-238",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "OSPF authentication is configured on one neighbor and not the other. What happens?",
    "choices": [
      "The adjacency forms with a warning",
      "The area changes",
      "The DR priority becomes 0",
      "The adjacency does not form"
    ],
    "answer": 3,
    "explain": "Correct: Authentication settings must match. Distractors: \"The adjacency forms with a warning\" is wrong because a mismatch prevents the neighbor relationship \"The area changes\" is wrong because the area stays configured \"The DR priority becomes 0\" is wrong because priority is unchanged"
  },
{
    "id": "c-239",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which protocol uses the term master for the forwarding gateway?",
    "choices": [
      "OSPF",
      "STP",
      "VRRP",
      "HSRP"
    ],
    "answer": 2,
    "explain": "Correct: VRRP uses master and backup. Distractors: \"OSPF\" is wrong because OSPF uses DR \"STP\" is wrong because STP uses root \"HSRP\" is wrong because HSRP uses active and standby"
  },
{
    "id": "c-240",
    "domain": "connectivity",
    "topic": "3.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A connected /24 and an OSPF /24 exist for the same prefix. Which route is used?",
    "choices": [
      "Both",
      "The default route",
      "The connected route",
      "The OSPF route"
    ],
    "answer": 2,
    "explain": "Correct: Connected AD 0 beats OSPF AD 110. Distractors: \"Both\" is wrong because the ADs differ \"The default route\" is wrong because a specific route exists \"The OSPF route\" is wrong because OSPF has the higher AD"
  },
{
    "id": "c-241",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does clear ip ospf process do?",
    "choices": [
      "Disables CDP",
      "Restarts the OSPF process",
      "Deletes the startup config",
      "Clears the MAC table"
    ],
    "answer": 1,
    "explain": "Correct: The command restarts OSPF. Distractors: \"Disables CDP\" is wrong because CDP stays \"Deletes the startup config\" is wrong because startup config stays \"Clears the MAC table\" is wrong because MAC table is separate"
  },
{
    "id": "c-242",
    "domain": "connectivity",
    "topic": "3.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which static route is a host route?",
    "choices": [
      "ip route 10.1.1.8 255.255.255.255 10.1.1.1",
      "ip route 10.1.1.0 255.255.255.0 10.1.1.1",
      "ip route 0.0.0.0 0.0.0.0 10.1.1.1",
      "ip route 10.1.1.0 255.255.255.252 10.1.1.1"
    ],
    "answer": 0,
    "explain": "Correct: A /32 mask identifies one host. Distractors: \"ip route 10.1.1.0 255.255.255.0 10.1.1.1\" is wrong because /24 is a network \"ip route 0.0.0.0 0.0.0.0 10.1.1.1\" is wrong because /0 is default \"ip route 10.1.1.0 255.255.255.252 10.1.1.1\" is wrong because /30 is a small subnet"
  },
{
    "id": "c-243",
    "domain": "connectivity",
    "topic": "3.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "The gateway of last resort is set, and a packet matches a connected route. Which route is used?",
    "choices": [
      "The default route",
      "Both",
      "Neither",
      "The connected route"
    ],
    "answer": 3,
    "explain": "Correct: The connected route is more specific. Distractors: \"The default route\" is wrong because the default is the last resort \"Both\" is wrong because the matches are not equal \"Neither\" is wrong because a connected match exists"
  },
{
    "id": "c-244",
    "domain": "connectivity",
    "topic": "3.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which OSPF state comes immediately before Full when LSAs are still being requested?",
    "choices": [
      "Down",
      "Attempt",
      "Loading",
      "Init"
    ],
    "answer": 2,
    "explain": "Correct: Loading is the state while missing LSAs are requested. Distractors: \"Down\" is wrong because Down means no hello \"Attempt\" is wrong because Attempt is NBMA \"Init\" is wrong because Init is early neighbor discovery"
  },
{
    "id": "c-245",
    "domain": "connectivity",
    "topic": "3.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Both HSRP routers have priority 100. Which tiebreaker elects the active router?",
    "choices": [
      "The native VLAN",
      "The higher interface IP address",
      "The lower MAC address",
      "The OSPF router ID"
    ],
    "answer": 1,
    "explain": "Correct: If priority ties, HSRP uses the higher IP address. Distractors: \"The native VLAN\" is wrong because native VLAN is unrelated \"The lower MAC address\" is wrong because MAC is the STP tiebreaker \"The OSPF router ID\" is wrong because OSPF RID is not the HSRP tiebreaker"
  },
{
    "id": "f-001",
    "domain": "fundamentals",
    "topic": "1.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "A wiring closet needs one device that forwards frames by MAC address inside a VLAN. Which device does that?",
    "choices": [
      "Router",
      "Layer 2 switch",
      "Firewall that only filters by TCP port",
      "Wireless LAN controller"
    ],
    "answer": 1,
    "explain": "Correct: A Layer 2 switch learns MAC addresses and forwards frames inside a VLAN. Distractors: \"Router\" is wrong because a router forwards packets between IP networks, not frames by MAC address inside one VLAN \"Firewall that only filters by TCP port\" is wrong because a TCP-port firewall does not build the MAC table used for local frame forwarding \"Wireless LAN controller\" is wrong because a WLC manages access points; it is not the access-layer MAC forwarder"
  },
{
    "id": "f-002",
    "domain": "fundamentals",
    "topic": "1.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which device can both switch inside VLANs and route between those VLANs after ip routing is enabled?",
    "choices": [
      "Unmanaged hub",
      "Layer 2 switch with no SVIs",
      "Multilayer switch",
      "Cable modem used only as a bridge"
    ],
    "answer": 2,
    "explain": "Correct: A multilayer switch routes between SVIs once IP routing is enabled. Distractors: \"Unmanaged hub\" is wrong because a hub repeats bits and does not switch or route \"Layer 2 switch with no SVIs\" is wrong because a Layer 2 switch forwards within VLANs and does not route between them \"Cable modem used only as a bridge\" is wrong because a bridging cable modem does not provide inter-VLAN routing"
  },
{
    "id": "f-003",
    "domain": "fundamentals",
    "topic": "1.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A campus design puts access switches on each floor, multilayer switches in the distribution layer, and a high-speed core. Which topology is this?",
    "choices": [
      "Collapsed two-tier only",
      "Three-tier campus",
      "Spine-leaf data center only",
      "SOHO single router"
    ],
    "answer": 1,
    "explain": "Correct: Access, distribution, and core are the three campus tiers. Distractors: \"Collapsed two-tier only\" is wrong because a collapsed design merges distribution and core; this description keeps all three tiers \"Spine-leaf data center only\" is wrong because spine-leaf is a data-center fabric, not a floor-access campus hierarchy \"SOHO single router\" is wrong because a SOHO design does not use separate access, distribution, and core layers"
  },
{
    "id": "f-004",
    "domain": "fundamentals",
    "topic": "1.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "In a spine-leaf fabric, which statement is true?",
    "choices": [
      "Leaf switches connect only to other leaf switches",
      "Every leaf connects to every spine",
      "Spine switches host the access ports for PCs",
      "The fabric requires a single spanning-tree root at the core"
    ],
    "answer": 1,
    "explain": "Correct: Each leaf uplinks to every spine, which keeps hop count predictable. Distractors: \"Leaf switches connect only to other leaf switches\" is wrong because leaf-to-leaf links are not the spine-leaf design \"Spine switches host the access ports for PCs\" is wrong because endpoint access ports are on leaf switches, not spines \"The fabric requires a single spanning-tree root at the core\" is wrong because spine-leaf fabrics typically route or use other loop control rather than one classic STP root"
  },
{
    "id": "f-005",
    "domain": "fundamentals",
    "topic": "1.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "A 1000BASE-T access link is planned for a desk 90 meters from the switch. Which medium matches that plan?",
    "choices": [
      "Single-mode fiber only",
      "Copper UTP within the 100 meter Ethernet limit",
      "Multimode fiber required under 100 meters",
      "Coaxial cable required for Gigabit Ethernet"
    ],
    "answer": 1,
    "explain": "Correct: Copper Gigabit Ethernet is specified to 100 meters, so 90 meters is in range. Distractors: \"Single-mode fiber only\" is wrong because fiber is not required for a 90 meter copper desk run \"Multimode fiber required under 100 meters\" is wrong because multimode fiber is a fiber choice, not a requirement for this copper distance \"Coaxial cable required for Gigabit Ethernet\" is wrong because modern Ethernet access links use UTP or fiber, not coax"
  },
{
    "id": "f-006",
    "domain": "fundamentals",
    "topic": "1.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Two switches 8 km apart need a fiber link. Which optic class is the long-distance choice?",
    "choices": [
      "1000BASE-SX multimode",
      "1000BASE-LX or 1000BASE-LR single-mode",
      "1000BASE-T copper",
      "A straight-through copper patch cable"
    ],
    "answer": 1,
    "explain": "Correct: LX/LR single-mode optics are used for long fiber runs. SX is short-reach multimode. Distractors: \"1000BASE-SX multimode\" is wrong because SX multimode is a short-reach campus optic, not an 8 km choice \"1000BASE-T copper\" is wrong because copper 1000BASE-T is limited to 100 meters \"A straight-through copper patch cable\" is wrong because a copper patch cable cannot span 8 km"
  },
{
    "id": "f-007",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "show interfaces reports 180 late collisions and half duplex on a port that should be full duplex. What is the most likely fault?",
    "choices": [
      "Missing default route",
      "Duplex mismatch",
      "Wrong OSPF router ID",
      "DNS server unreachable"
    ],
    "answer": 1,
    "explain": "Correct: Late collisions on a half-duplex port are the classic duplex-mismatch symptom. Distractors: \"Missing default route\" is wrong because a missing default route does not create late collisions \"Wrong OSPF router ID\" is wrong because an OSPF router ID does not change duplex or collision counters \"DNS server unreachable\" is wrong because DNS failure does not increment Ethernet collision counters"
  },
{
    "id": "f-008",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A switch port is up/up, but CRC and input errors keep increasing. Which layer should you inspect first?",
    "choices": [
      "Application DNS",
      "Layer 1 cable, optic, or interference",
      "OSPF area ID",
      "The native VLAN name"
    ],
    "answer": 1,
    "explain": "Correct: CRC and input errors point to a physical-layer problem. Distractors: \"Application DNS\" is wrong because DNS sits at the application layer and does not cause CRC errors \"OSPF area ID\" is wrong because an OSPF area mismatch does not increment interface CRC counters \"The native VLAN name\" is wrong because a VLAN name is a label and does not create CRC errors"
  },
{
    "id": "f-009",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which transport protocol provides ordered, acknowledged delivery and starts with a three-way handshake?",
    "choices": [
      "UDP",
      "TCP",
      "ICMP",
      "ARP"
    ],
    "answer": 1,
    "explain": "Correct: TCP is connection-oriented and uses SYN, SYN-ACK, ACK. Distractors: \"UDP\" is wrong because UDP sends datagrams without a handshake or acknowledgements \"ICMP\" is wrong because ICMP carries control messages, not a reliable byte stream \"ARP\" is wrong because ARP resolves IPv4 addresses to MAC addresses"
  },
{
    "id": "f-010",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A voice call can tolerate a lost packet but not delay. Which transport choice matches that need?",
    "choices": [
      "TCP, because retransmission is required",
      "UDP, because it avoids handshake and retransmission delay",
      "FTP, because it uses two TCP connections",
      "SMTP, because it stores the call"
    ],
    "answer": 1,
    "explain": "Correct: Real-time voice usually uses UDP so a lost packet is not delayed by retransmission. Distractors: \"TCP, because retransmission is required\" is wrong because TCP retransmission adds delay that voice usually cannot tolerate \"FTP, because it uses two TCP connections\" is wrong because FTP is a file-transfer application, not a voice transport \"SMTP, because it stores the call\" is wrong because SMTP transfers mail and does not carry a live call"
  },
{
    "id": "f-011",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Host 172.16.35.200 uses mask 255.255.255.224. What is the network address?",
    "choices": [
      "172.16.35.192",
      "172.16.35.200",
      "172.16.35.224",
      "172.16.35.0"
    ],
    "answer": 0,
    "explain": "Correct: /27 block size is 32. 200 falls in 192-223, so the network is 172.16.35.192. Distractors: \"172.16.35.200\" is wrong because 172.16.35.200 is a host address inside the subnet, not the network address \"172.16.35.224\" is wrong because 172.16.35.224 is the next subnet's network address \"172.16.35.0\" is wrong because 172.16.35.0 is the network address of the first /27, not the subnet that contains .200"
  },
{
    "id": "f-012",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "How many usable host addresses are in 10.4.0.0/22?",
    "choices": [
      "510",
      "1022",
      "1024",
      "2046"
    ],
    "answer": 1,
    "explain": "Correct: A /22 has 10 host bits: 1024 addresses minus network and broadcast leaves 1022. Distractors: \"510\" is wrong because 510 is the usable count for a /23 \"1024\" is wrong because 1024 is the total address count, including network and broadcast \"2046\" is wrong because 2046 is the usable count for a /21"
  },
{
    "id": "f-013",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "You need 50 usable hosts and want the smallest subnet. Which prefix should you choose?",
    "choices": [
      "/25",
      "/26",
      "/27",
      "/28"
    ],
    "answer": 1,
    "explain": "Correct: A /26 provides 62 usable hosts. A /27 provides only 30, which is too small. Distractors: \"/25\" is wrong because a /25 provides 126 hosts, which works but is larger than needed \"/27\" is wrong because a /27 provides 30 usable hosts, which cannot fit 50 hosts \"/28\" is wrong because a /28 provides 14 usable hosts, which cannot fit 50 hosts"
  },
{
    "id": "f-014",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which summary covers 192.168.8.0/24 through 192.168.11.0/24 and nothing else?",
    "choices": [
      "192.168.8.0/21",
      "192.168.8.0/22",
      "192.168.8.0/23",
      "192.168.0.0/16"
    ],
    "answer": 1,
    "explain": "Correct: Four contiguous /24s starting at a /22 boundary summarize to 192.168.8.0/22. Distractors: \"192.168.8.0/21\" is wrong because a /21 covers eight /24s, including 192.168.12.0 through 192.168.15.0 \"192.168.8.0/23\" is wrong because a /23 covers only two /24s \"192.168.0.0/16\" is wrong because a /16 covers the entire 192.168.0.0 range"
  },
{
    "id": "f-015",
    "domain": "fundamentals",
    "topic": "1.7",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which address is inside the RFC 1918 private range 172.16.0.0/12?",
    "choices": [
      "172.15.9.8",
      "172.16.9.8",
      "172.32.9.8",
      "192.169.9.8"
    ],
    "answer": 1,
    "explain": "Correct: 172.16.0.0/12 runs from 172.16.0.0 through 172.31.255.255. Distractors: \"172.15.9.8\" is wrong because 172.15.9.8 is below the 172.16.0.0 start of that private block \"172.32.9.8\" is wrong because 172.32.9.8 is above 172.31.255.255 and is public \"192.169.9.8\" is wrong because 192.169.9.8 is outside 192.168.0.0/16"
  },
{
    "id": "f-016",
    "domain": "fundamentals",
    "topic": "1.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A laptop shows 169.254.18.22 after boot. What does that address most likely mean?",
    "choices": [
      "The DHCP server assigned a reserved address",
      "The host failed to get a DHCP lease and used APIPA",
      "The address is a public Internet address",
      "The host is using an IPv6 unique local address"
    ],
    "answer": 1,
    "explain": "Correct: 169.254.0.0/16 is IPv4 link-local, used by APIPA when DHCP fails. Distractors: \"The DHCP server assigned a reserved address\" is wrong because a successful DHCP lease would normally be from the configured LAN pool, not 169.254.0.0/16 \"The address is a public Internet address\" is wrong because 169.254.0.0/16 is link-local, not public \"The host is using an IPv6 unique local address\" is wrong because unique local addresses are IPv6, not this IPv4 range"
  },
{
    "id": "f-017",
    "domain": "fundamentals",
    "topic": "1.8",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command enables a Cisco router to forward IPv6 packets?",
    "choices": [
      "ip routing",
      "ipv6 unicast-routing",
      "ipv6 enable only on one host",
      "sdm prefer lanbase-routing"
    ],
    "answer": 1,
    "explain": "Correct: ipv6 unicast-routing enables IPv6 forwarding on the router. Distractors: \"ip routing\" is wrong because ip routing enables IPv4 forwarding, which is already on by default on routers \"ipv6 enable only on one host\" is wrong because ipv6 enable on a host does not turn on router forwarding \"sdm prefer lanbase-routing\" is wrong because an SDM template does not replace the IPv6 unicast-routing command"
  },
{
    "id": "f-018",
    "domain": "fundamentals",
    "topic": "1.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "An interface has 2001:db8:10:1::1/64. What does the /64 identify?",
    "choices": [
      "The interface ID only",
      "The prefix length of the subnet",
      "The EUI-64 MAC insert",
      "The OSPF process ID"
    ],
    "answer": 1,
    "explain": "Correct: The slash value is the prefix length. /64 is the usual IPv6 LAN prefix. Distractors: \"The interface ID only\" is wrong because the interface ID is the low-order part of the address, not the slash value \"The EUI-64 MAC insert\" is wrong because EUI-64 is an address-generation method, not the prefix length \"The OSPF process ID\" is wrong because an OSPF process ID is a local routing identifier"
  },
{
    "id": "f-019",
    "domain": "fundamentals",
    "topic": "1.9",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which IPv6 address is link-local?",
    "choices": [
      "2001:db8::1",
      "fe80::1",
      "ff02::1",
      "::1"
    ],
    "answer": 1,
    "explain": "Correct: Link-local addresses use fe80::/10. Distractors: \"2001:db8::1\" is wrong because 2001:db8::1 is a documentation global unicast address \"ff02::1\" is wrong because ff02::1 is the all-nodes multicast address \"::1\" is wrong because ::1 is the IPv6 loopback address"
  },
{
    "id": "f-020",
    "domain": "fundamentals",
    "topic": "1.9",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Modified EUI-64 builds an interface ID from a MAC address. What does it insert in the middle of the MAC?",
    "choices": [
      "FFFE",
      "FFFF",
      "0000",
      "FE80"
    ],
    "answer": 0,
    "explain": "Correct: EUI-64 inserts FFFE between the OUI and the NIC portion, and flips the U/L bit. Distractors: \"FFFF\" is wrong because FFFF is not the EUI-64 insert value \"0000\" is wrong because 0000 is not the EUI-64 insert value \"FE80\" is wrong because FE80 is the link-local prefix, not the EUI-64 insert"
  },
{
    "id": "f-021",
    "domain": "fundamentals",
    "topic": "1.10",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "On Windows, which command shows the IPv4 address, mask, default gateway, and DNS servers?",
    "choices": [
      "ipconfig /all",
      "ping only",
      "tracert only",
      "arp -d"
    ],
    "answer": 0,
    "explain": "Correct: ipconfig /all displays the full client IP configuration. Distractors: \"ping only\" is wrong because ping tests reachability and does not list the full configuration \"tracert only\" is wrong because tracert shows a path and does not list DNS servers \"arp -d\" is wrong because arp -d clears the ARP cache"
  },
{
    "id": "f-022",
    "domain": "fundamentals",
    "topic": "1.10",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A Linux host can ping 8.8.8.8 but cannot open https://example.com by name. Which service should you check next?",
    "choices": [
      "The default gateway only",
      "DNS resolution",
      "The Ethernet duplex setting only",
      "The native VLAN"
    ],
    "answer": 1,
    "explain": "Correct: IP connectivity works, so name resolution is the next check. Distractors: \"The default gateway only\" is wrong because a working ping to 8.8.8.8 already shows the gateway path is usable \"The Ethernet duplex setting only\" is wrong because duplex problems usually break or degrade all IP traffic, not only names \"The native VLAN\" is wrong because a native VLAN issue would not single out name lookups after IP pings succeed"
  },
{
    "id": "f-024",
    "domain": "fundamentals",
    "topic": "1.11",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Two APs on channel 6 are close enough that their cells overlap. What problem is most likely?",
    "choices": [
      "They create a Layer 3 routing loop",
      "They contend for the same channel and reduce airtime",
      "They disable DHCP on the wired LAN",
      "They change the native VLAN"
    ],
    "answer": 1,
    "explain": "Correct: Overlapping co-channel cells share airtime and interfere with each other. Distractors: \"They create a Layer 3 routing loop\" is wrong because RF channel overlap is not a Layer 3 routing loop \"They disable DHCP on the wired LAN\" is wrong because channel overlap does not disable the wired DHCP service \"They change the native VLAN\" is wrong because RF channels do not set the wired native VLAN"
  },
{
    "id": "f-025",
    "domain": "fundamentals",
    "topic": "1.12",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Several virtual machines share one physical server and one hypervisor. What is the hypervisor's job?",
    "choices": [
      "Assign OSPF router IDs",
      "Run and isolate the virtual machines on the shared hardware",
      "Replace DNS",
      "Act as the native VLAN"
    ],
    "answer": 1,
    "explain": "Correct: A hypervisor creates and isolates VMs on shared physical resources. Distractors: \"Assign OSPF router IDs\" is wrong because OSPF router IDs are a routing configuration item \"Replace DNS\" is wrong because DNS resolves names and is not the hypervisor role \"Act as the native VLAN\" is wrong because the native VLAN is an 802.1Q trunk setting"
  },
{
    "id": "f-026",
    "domain": "fundamentals",
    "topic": "1.12",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A VRF lets one router keep separate routing tables. What does that provide?",
    "choices": [
      "A second MAC address table for the same VLAN",
      "Traffic separation without a separate physical router for each table",
      "Automatic NAT for every VRF",
      "A replacement for IPv6"
    ],
    "answer": 1,
    "explain": "Correct: VRFs isolate routing instances on one device. Distractors: \"A second MAC address table for the same VLAN\" is wrong because a VRF is a routing construct, not a second MAC table \"Automatic NAT for every VRF\" is wrong because NAT is a separate feature and is not automatic for every VRF \"A replacement for IPv6\" is wrong because VRFs work with IPv4 or IPv6 and do not replace IPv6"
  },
{
    "id": "f-027",
    "domain": "fundamentals",
    "topic": "1.13",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "A switch receives a unicast frame whose destination MAC is already in the table. What does it do?",
    "choices": [
      "Flood the frame out every port",
      "Forward the frame only out the learned port",
      "Drop the frame because it is unicast",
      "Send the frame to the default gateway first"
    ],
    "answer": 1,
    "explain": "Correct: A known unicast is forwarded only out the port where that MAC was learned. Distractors: \"Flood the frame out every port\" is wrong because flooding is for unknown unicasts and broadcasts \"Drop the frame because it is unicast\" is wrong because known unicasts are forwarded, not dropped \"Send the frame to the default gateway first\" is wrong because a Layer 2 switch does not send a local known unicast to the gateway first"
  },
{
    "id": "f-028",
    "domain": "fundamentals",
    "topic": "1.13",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A switch receives a frame for a destination MAC it has not learned. What happens?",
    "choices": [
      "The frame is flooded within the VLAN",
      "The frame is routed to another subnet",
      "The switch drops the frame immediately",
      "The switch rewrites the destination MAC"
    ],
    "answer": 0,
    "explain": "Correct: Unknown unicasts are flooded out other ports in the same VLAN. Distractors: \"The frame is routed to another subnet\" is wrong because a Layer 2 switch does not route an unknown unicast to another subnet \"The switch drops the frame immediately\" is wrong because unknown unicasts are flooded, not dropped by default \"The switch rewrites the destination MAC\" is wrong because the switch does not rewrite the destination MAC"
  },
{
    "id": "f-029",
    "domain": "fundamentals",
    "topic": "prep",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which OSI layer is responsible for logical addressing and path selection?",
    "choices": [
      "Layer 2",
      "Layer 3",
      "Layer 4",
      "Layer 1"
    ],
    "answer": 1,
    "explain": "Correct: Layer 3 uses IP addresses and routing. Distractors: \"Layer 2\" is wrong because Layer 2 uses MAC addresses and frames \"Layer 4\" is wrong because Layer 4 uses ports and segments \"Layer 1\" is wrong because Layer 1 moves bits on the medium"
  },
{
    "id": "f-030",
    "domain": "fundamentals",
    "topic": "prep",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the PDU name at the data-link layer?",
    "choices": [
      "Bit",
      "Frame",
      "Packet",
      "Segment"
    ],
    "answer": 1,
    "explain": "Correct: Layer 2 PDUs are frames. Distractors: \"Bit\" is wrong because bits are the Layer 1 unit \"Packet\" is wrong because packets are the Layer 3 PDU \"Segment\" is wrong because segments are the Layer 4 PDU"
  },
{
    "id": "f-031",
    "domain": "fundamentals",
    "topic": "1.1",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two functions belong to a router? Choose two.",
    "choices": [
      "Forward packets between IP networks",
      "Learn remote IP prefixes in a routing table",
      "Flood unknown unicasts inside one VLAN only",
      "Replace the need for any IP address"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Routers forward between networks using a routing table. Distractors: \"Flood unknown unicasts inside one VLAN only\" is wrong because flooding unknown unicasts inside a VLAN is a Layer 2 switch behavior \"Replace the need for any IP address\" is wrong because routers still require IP addressing"
  },
{
    "id": "f-035",
    "domain": "fundamentals",
    "topic": "1.13",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two actions does a switch take while building its MAC table? Choose two.",
    "choices": [
      "Learn the source MAC on the ingress port",
      "Flood a frame when the destination MAC is unknown",
      "Rewrite the source IP address",
      "Assign an OSPF area to the frame"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Switches learn source MACs and flood unknown destinations within the VLAN. Distractors: \"Rewrite the source IP address\" is wrong because a Layer 2 switch does not rewrite IP addresses \"Assign an OSPF area to the frame\" is wrong because OSPF areas are a routing construct"
  },
{
    "id": "f-042",
    "domain": "fundamentals",
    "topic": "1.10",
    "kind": "simlet",
    "difficulty": "easy",
    "prompt": "Refer to the exhibit. Which address should the host use to reach a remote network?",
    "exhibit": "IPv4 Address. . . . . . . . . . . : 192.168.10.50\nSubnet Mask . . . . . . . . . . . : 255.255.255.0\nDefault Gateway . . . . . . . . . : 192.168.10.1",
    "choices": [
      "192.168.10.50",
      "255.255.255.0",
      "192.168.10.1",
      "The subnet mask only"
    ],
    "answer": 2,
    "explain": "Correct: Remote destinations are sent to the default gateway, 192.168.10.1. Distractors: \"192.168.10.50\" is wrong because 192.168.10.50 is the host's own address \"255.255.255.0\" is wrong because the mask identifies the local subnet; it is not a next hop \"The subnet mask only\" is wrong because the mask alone cannot forward a packet off the local subnet"
  },
{
    "id": "f-044",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Which subnet contains the host?",
    "exhibit": "Host address: 10.20.30.77\nMask: 255.255.255.240",
    "choices": [
      "10.20.30.64/28",
      "10.20.30.77/28",
      "10.20.30.80/28",
      "10.20.30.0/28"
    ],
    "answer": 0,
    "explain": "Correct: /28 block size is 16. 77 falls in 64-79, so the subnet is 10.20.30.64/28. Distractors: \"10.20.30.77/28\" is wrong because 10.20.30.77 is the host address, not the subnet network address \"10.20.30.80/28\" is wrong because 10.20.30.80/28 is the next subnet \"10.20.30.0/28\" is wrong because 10.20.30.0/28 is the first subnet and does not contain .77"
  },
{
    "id": "f-045",
    "domain": "fundamentals",
    "topic": "1.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which device separates broadcast domains by default?",
    "choices": [
      "Router",
      "Layer 2 switch",
      "Hub",
      "Repeater"
    ],
    "answer": 0,
    "explain": "Correct: Routers do not forward broadcasts between interfaces by default. Distractors: \"Layer 2 switch\" is wrong because a Layer 2 switch forwards broadcasts within a VLAN \"Hub\" is wrong because a hub repeats every signal \"Repeater\" is wrong because a repeater regenerates bits and does not route"
  },
{
    "id": "f-046",
    "domain": "fundamentals",
    "topic": "1.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A small office has one router, one switch, and one AP. Which topology name fits best?",
    "choices": [
      "Three-tier campus",
      "Spine-leaf fabric",
      "Collapsed WAN core",
      "SOHO"
    ],
    "answer": 3,
    "explain": "Correct: A small office/home office uses a compact all-in-one or few-device design. Distractors: \"Three-tier campus\" is wrong because three-tier campus uses access, distribution, and core \"Spine-leaf fabric\" is wrong because spine-leaf is a data-center fabric \"Collapsed WAN core\" is wrong because a collapsed WAN core is not the name for a small office"
  },
{
    "id": "f-047",
    "domain": "fundamentals",
    "topic": "1.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Auto-MDIX is enabled on both switch ports. What does that allow?",
    "choices": [
      "The link becomes a trunk automatically",
      "The link disables CDP",
      "The link can use straight-through or crossover copper",
      "The link can ignore duplex settings"
    ],
    "answer": 2,
    "explain": "Correct: Auto-MDIX detects the cable pair mapping and adjusts. Distractors: \"The link becomes a trunk automatically\" is wrong because trunking is a switchport configuration, not a cable feature \"The link disables CDP\" is wrong because CDP is independent of Auto-MDIX \"The link can ignore duplex settings\" is wrong because duplex is a separate negotiation"
  },
{
    "id": "f-048",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A port shows runts and CRC errors after a cable was replaced with a damaged patch cord. What should you replace or reseat first?",
    "choices": [
      "The hostname",
      "The physical cable or optic",
      "The OSPF process",
      "The DHCP pool"
    ],
    "answer": 1,
    "explain": "Correct: Runts and CRC errors are Layer 1 symptoms. Distractors: \"The hostname\" is wrong because the hostname does not affect frame integrity \"The OSPF process\" is wrong because OSPF does not create CRC errors \"The DHCP pool\" is wrong because a DHCP pool does not create CRC errors"
  },
{
    "id": "f-049",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which field lets a receiver put TCP bytes back in order?",
    "choices": [
      "Sequence number",
      "TTL",
      "802.1Q tag",
      "OSPF cost"
    ],
    "answer": 0,
    "explain": "Correct: TCP sequence numbers identify byte order. Distractors: \"TTL\" is wrong because TTL limits hop count \"802.1Q tag\" is wrong because an 802.1Q tag identifies a VLAN \"OSPF cost\" is wrong because OSPF cost is a routing metric"
  },
{
    "id": "f-051",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A /30 point-to-point link needs addresses for both routers. How many usable addresses does the subnet provide?",
    "choices": [
      "1",
      "4",
      "6",
      "2"
    ],
    "answer": 3,
    "explain": "Correct: A /30 has 4 addresses and 2 usable hosts. Distractors: \"1\" is wrong because 1 is not enough for both ends \"4\" is wrong because 4 is the total address count \"6\" is wrong because 6 is more than a /30 contains"
  },
{
    "id": "f-052",
    "domain": "fundamentals",
    "topic": "1.7",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which prefix is the private range 10.0.0.0/8?",
    "choices": [
      "172.32.0.0/12",
      "192.169.0.0/16",
      "10.0.0.0/8",
      "11.0.0.0/8"
    ],
    "answer": 2,
    "explain": "Correct: RFC 1918 includes 10.0.0.0/8. Distractors: \"172.32.0.0/12\" is wrong because 172.32.0.0 is outside 172.16.0.0/12 \"192.169.0.0/16\" is wrong because 192.169.0.0/16 is outside 192.168.0.0/16 \"11.0.0.0/8\" is wrong because 11.0.0.0/8 is public"
  },
{
    "id": "f-053",
    "domain": "fundamentals",
    "topic": "1.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which IPv6 prefix is reserved for documentation examples?",
    "choices": [
      "::1/128",
      "2001:db8::/32",
      "fe80::/10",
      "ff00::/8"
    ],
    "answer": 1,
    "explain": "Correct: 2001:db8::/32 is the documentation prefix. Distractors: \"::1/128\" is wrong because ::1/128 is loopback \"fe80::/10\" is wrong because fe80::/10 is link-local \"ff00::/8\" is wrong because ff00::/8 is multicast"
  },
{
    "id": "f-054",
    "domain": "fundamentals",
    "topic": "1.9",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which address is an IPv6 multicast address?",
    "choices": [
      "ff02::1",
      "fe80::1",
      "2001:db8::1",
      "fd00::1"
    ],
    "answer": 0,
    "explain": "Correct: ff00::/8 is multicast. ff02::1 is all-nodes on the link. Distractors: \"fe80::1\" is wrong because fe80::1 is link-local unicast \"2001:db8::1\" is wrong because 2001:db8::1 is documentation unicast \"fd00::1\" is wrong because fd00::1 is unique local unicast"
  },
{
    "id": "f-055",
    "domain": "fundamentals",
    "topic": "1.10",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "On Linux, which command shows interface addresses?",
    "choices": [
      "ipconfig /all",
      "show vlan brief",
      "copy running-config startup-config",
      "ip address"
    ],
    "answer": 3,
    "explain": "Correct: Linux uses ip address or the older ifconfig. Distractors: \"ipconfig /all\" is wrong because ipconfig is a Windows command \"show vlan brief\" is wrong because show vlan brief is a switch command \"copy running-config startup-config\" is wrong because copy running-config saves a Cisco config"
  },
{
    "id": "f-056",
    "domain": "fundamentals",
    "topic": "1.11",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An AP is set to 20 MHz on 5 GHz channel 36. A neighbor AP uses channel 40 with 20 MHz width. Do these 20 MHz channels overlap?",
    "choices": [
      "Yes, because both are below channel 48",
      "No, because 5 GHz has no channels",
      "No, 36 and 40 are separate 20 MHz channels",
      "Yes, every 5 GHz channel overlaps"
    ],
    "answer": 2,
    "explain": "Correct: Standard 20 MHz 5 GHz channels such as 36 and 40 do not overlap. Distractors: \"Yes, because both are below channel 48\" is wrong because being below channel 48 does not make 36 and 40 overlap \"No, because 5 GHz has no channels\" is wrong because 5 GHz uses numbered channels \"Yes, every 5 GHz channel overlaps\" is wrong because 5 GHz channels do not all overlap"
  },
{
    "id": "f-057",
    "domain": "fundamentals",
    "topic": "1.12",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A container shares the host kernel and isolates the process view. How does that differ from a VM?",
    "choices": [
      "A container replaces IP addressing",
      "A VM includes a guest OS; a container usually shares the host kernel",
      "A container always needs its own hypervisor per process",
      "A VM cannot run a network stack"
    ],
    "answer": 1,
    "explain": "Correct: VMs virtualize hardware and run a guest OS. Containers package processes on a shared kernel. Distractors: \"A container replaces IP addressing\" is wrong because containers still use IP addresses \"A container always needs its own hypervisor per process\" is wrong because containers do not each require a hypervisor \"A VM cannot run a network stack\" is wrong because VMs run a full network stack in the guest"
  },
{
    "id": "f-058",
    "domain": "fundamentals",
    "topic": "1.13",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Two PCs in the same VLAN cannot ping, and the switch has no MAC entries for either NIC. What is the most likely local cause?",
    "choices": [
      "The frames are not arriving, so the switch never learns the sources",
      "OSPF is missing a router ID",
      "NAT is translating the MAC addresses",
      "The default gateway is rewriting broadcasts"
    ],
    "answer": 0,
    "explain": "Correct: A switch learns a source MAC when a frame arrives. Distractors: \"OSPF is missing a router ID\" is wrong because OSPF is not required for same-VLAN ping \"NAT is translating the MAC addresses\" is wrong because NAT does not rewrite MAC learning on a local switch \"The default gateway is rewriting broadcasts\" is wrong because the gateway does not rewrite local broadcasts into MAC entries"
  },
{
    "id": "f-059",
    "domain": "fundamentals",
    "topic": "prep",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which layer adds a TCP or UDP header?",
    "choices": [
      "Network",
      "Data link",
      "Physical",
      "Transport"
    ],
    "answer": 3,
    "explain": "Correct: TCP and UDP are transport-layer protocols. Distractors: \"Network\" is wrong because the network layer adds the IP header \"Data link\" is wrong because the data-link layer adds the frame header \"Physical\" is wrong because the physical layer sends bits"
  },
{
    "id": "f-060",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "VLSM is used on 10.1.0.0/24. The WAN needs 2 hosts and the LAN needs 50. Which pair of prefixes fits without waste beyond the requirement?",
    "choices": [
      "/24 for both",
      "/28 for the WAN and /30 for the LAN",
      "/26 for the WAN and /30 for the LAN",
      "/30 for the WAN and /26 for the LAN"
    ],
    "answer": 3,
    "explain": "Correct: A /30 gives 2 hosts and a /26 gives 62 hosts. Distractors: \"/24 for both\" is wrong because two /24s cannot both fit inside one /24 \"/28 for the WAN and /30 for the LAN\" is wrong because a /28 gives 14 hosts, which is more than the WAN needs, and a /30 cannot fit 50 LAN hosts \"/26 for the WAN and /30 for the LAN\" is wrong because a /26 wastes WAN space and a /30 cannot fit the LAN"
  },
{
    "id": "f-061",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Host 10.9.8.70 uses mask 255.255.255.192. What is the network address?",
    "choices": [
      "10.9.8.127",
      "0.0.0.0",
      "10.9.8.64",
      "10.9.8.70"
    ],
    "answer": 2,
    "explain": "Correct: The mask places 10.9.8.70 in subnet 10.9.8.64. Distractors: \"10.9.8.127\" is wrong because 10.9.8.127 is the broadcast address \"0.0.0.0\" is wrong because 0.0.0.0 is the default route, not this subnet \"10.9.8.70\" is wrong because 10.9.8.70 is the host address, not the network address"
  },
{
    "id": "f-062",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Host 172.16.9.130 uses mask 255.255.255.128. What is the network address?",
    "choices": [
      "0.0.0.0",
      "172.16.9.128",
      "172.16.9.130",
      "172.16.9.255"
    ],
    "answer": 1,
    "explain": "Correct: The mask places 172.16.9.130 in subnet 172.16.9.128. Distractors: \"0.0.0.0\" is wrong because 0.0.0.0 is the default route, not this subnet \"172.16.9.130\" is wrong because 172.16.9.130 is the host address, not the network address \"172.16.9.255\" is wrong because 172.16.9.255 is the broadcast address"
  },
{
    "id": "f-063",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Host 192.168.50.20 uses mask 255.255.255.248. What is the network address?",
    "choices": [
      "192.168.50.16",
      "192.168.50.20",
      "192.168.50.23",
      "0.0.0.0"
    ],
    "answer": 0,
    "explain": "Correct: The mask places 192.168.50.20 in subnet 192.168.50.16. Distractors: \"192.168.50.20\" is wrong because 192.168.50.20 is the host address, not the network address \"192.168.50.23\" is wrong because 192.168.50.23 is the broadcast address \"0.0.0.0\" is wrong because 0.0.0.0 is the default route, not this subnet"
  },
{
    "id": "f-064",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Host 10.0.5.200 uses mask 255.255.254.0. What is the network address?",
    "choices": [
      "10.0.5.200",
      "10.0.5.255",
      "0.0.0.0",
      "10.0.4.0"
    ],
    "answer": 3,
    "explain": "Correct: The mask places 10.0.5.200 in subnet 10.0.4.0. Distractors: \"10.0.5.200\" is wrong because 10.0.5.200 is the host address, not the network address \"10.0.5.255\" is wrong because 10.0.5.255 is the broadcast address \"0.0.0.0\" is wrong because 0.0.0.0 is the default route, not this subnet"
  },
{
    "id": "f-066",
    "domain": "fundamentals",
    "topic": "1.9",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which address is the global unicast address?",
    "exhibit": "GigabitEthernet0/0 is up, line protocol is up\n  IPv6 is enabled, link-local is FE80::1\n  Global unicast address(es):\n    2001:DB8:10:1::1, subnet is 2001:DB8:10:1::/64",
    "choices": [
      "FE80::1",
      "2001:DB8:10:1::1",
      "FF02::1",
      "The subnet mask 255.255.255.0"
    ],
    "answer": 1,
    "explain": "Correct: The global unicast address is 2001:DB8:10:1::1. FE80::1 is link-local. Distractors: \"FE80::1\" is wrong because FE80::1 is the link-local address \"FF02::1\" is wrong because FF02::1 is multicast and is not shown as the interface address \"The subnet mask 255.255.255.0\" is wrong because IPv6 does not use an IPv4 dotted mask"
  },
{
    "id": "f-067",
    "domain": "fundamentals",
    "topic": "1.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A firewall is placed at the Internet edge. What is its primary job?",
    "choices": [
      "Permit or deny traffic according to policy",
      "Learn MAC addresses for one VLAN only",
      "Assign DHCP leases to every host",
      "Elect the STP root"
    ],
    "answer": 0,
    "explain": "Correct: A firewall enforces a security policy on traffic. Distractors: \"Learn MAC addresses for one VLAN only\" is wrong because MAC learning is a switch job \"Assign DHCP leases to every host\" is wrong because DHCP is an addressing service \"Elect the STP root\" is wrong because STP root election is a switch job"
  },
{
    "id": "f-068",
    "domain": "fundamentals",
    "topic": "1.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A WAN design connects each branch to two provider circuits and to headquarters. Which goal does the second circuit mainly serve?",
    "choices": [
      "A larger native VLAN",
      "A lower TCP port number",
      "A shorter MAC address",
      "Redundancy if one circuit fails"
    ],
    "answer": 3,
    "explain": "Correct: A second circuit keeps the branch reachable when the primary path fails. Distractors: \"A larger native VLAN\" is wrong because VLAN size is unrelated \"A lower TCP port number\" is wrong because TCP ports do not change with circuit count \"A shorter MAC address\" is wrong because MAC addresses stay the same length"
  },
{
    "id": "f-069",
    "domain": "fundamentals",
    "topic": "1.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A fiber link stays down after both optics are replaced with the wrong wavelength pair. What is the likely issue?",
    "choices": [
      "The DHCP lease time",
      "The login banner",
      "The optics do not match the fiber type or the remote optic",
      "OSPF hello timers"
    ],
    "answer": 2,
    "explain": "Correct: Mismatched optics or fiber type prevent a usable light path. Distractors: \"The DHCP lease time\" is wrong because DHCP does not control fiber light \"The login banner\" is wrong because a banner does not control the physical link \"OSPF hello timers\" is wrong because OSPF timers do not bring a dark fiber link up"
  },
{
    "id": "f-070",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which TCP flag combination is sent by the server in the second step of the handshake?",
    "choices": [
      "FIN only",
      "RST only",
      "SYN and ACK",
      "SYN only"
    ],
    "answer": 2,
    "explain": "Correct: The server replies SYN-ACK. Distractors: \"FIN only\" is wrong because FIN starts a close \"RST only\" is wrong because RST resets a connection \"SYN only\" is wrong because SYN only is the first client packet"
  },
{
    "id": "f-071",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "What is the last usable host in 10.10.10.32/27?",
    "choices": [
      "10.10.10.31",
      "10.10.10.62",
      "10.10.10.63",
      "10.10.10.32"
    ],
    "answer": 1,
    "explain": "Correct: /27 block 32-63. Broadcast is .63, so the last host is .62. Distractors: \"10.10.10.31\" is wrong because .31 is in the previous subnet \"10.10.10.63\" is wrong because .63 is the broadcast \"10.10.10.32\" is wrong because .32 is the network"
  },
{
    "id": "f-072",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which mask corresponds to prefix /28?",
    "choices": [
      "255.255.255.240",
      "255.255.255.224",
      "255.255.255.248",
      "255.255.255.0"
    ],
    "answer": 0,
    "explain": "Correct: /28 leaves 4 host bits, so the mask ends in 240. Distractors: \"255.255.255.224\" is wrong because 224 is /27 \"255.255.255.248\" is wrong because 248 is /29 \"255.255.255.0\" is wrong because 0 is /24"
  },
{
    "id": "f-073",
    "domain": "fundamentals",
    "topic": "1.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A router interface has an IPv6 address but hosts on two LANs cannot reach each other. ipv6 unicast-routing is missing. What is the effect?",
    "choices": [
      "The interfaces lose their link-local addresses immediately",
      "OSPF becomes the IPv6 default",
      "The native VLAN changes",
      "The router does not forward IPv6 packets between the LANs"
    ],
    "answer": 3,
    "explain": "Correct: IPv6 addresses alone do not enable IPv6 forwarding. Distractors: \"The interfaces lose their link-local addresses immediately\" is wrong because link-local addresses can still exist \"OSPF becomes the IPv6 default\" is wrong because OSPF is not enabled by the missing command \"The native VLAN changes\" is wrong because the native VLAN is unrelated"
  },
{
    "id": "f-074",
    "domain": "fundamentals",
    "topic": "1.9",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which IPv6 address type is reachable only on the local link?",
    "choices": [
      "Unique local used across the enterprise",
      "Anycast used as a public DNS address",
      "Link-local",
      "Global unicast"
    ],
    "answer": 2,
    "explain": "Correct: Link-local addresses are not routed off the local link. Distractors: \"Unique local used across the enterprise\" is wrong because unique local is routed inside the organization \"Anycast used as a public DNS address\" is wrong because a public anycast DNS address is not link-local \"Global unicast\" is wrong because global unicast is routable"
  },
{
    "id": "f-075",
    "domain": "fundamentals",
    "topic": "1.11",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does an SSID identify?",
    "choices": [
      "A syslog facility",
      "A wireless network name",
      "A copper cable category",
      "An OSPF area"
    ],
    "answer": 1,
    "explain": "Correct: The SSID is the WLAN name clients see. Distractors: \"A syslog facility\" is wrong because a syslog facility classifies log messages \"A copper cable category\" is wrong because cable category is a copper rating \"An OSPF area\" is wrong because an OSPF area is a routing boundary"
  },
{
    "id": "f-076",
    "domain": "fundamentals",
    "topic": "1.12",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is a virtual machine?",
    "choices": [
      "A software computer that runs a guest OS on shared hardware",
      "A physical switch port",
      "A fiber optic type",
      "A native VLAN"
    ],
    "answer": 0,
    "explain": "Correct: A VM is a guest system created by a hypervisor. Distractors: \"A physical switch port\" is wrong because a switch port is physical \"A fiber optic type\" is wrong because an optic is physical media \"A native VLAN\" is wrong because a native VLAN is a trunk setting"
  },
{
    "id": "f-077",
    "domain": "fundamentals",
    "topic": "1.13",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "How does a switch learn a MAC address?",
    "choices": [
      "From the destination MAC only",
      "From the TCP port",
      "From the DNS name",
      "From the source MAC of an incoming frame"
    ],
    "answer": 3,
    "explain": "Correct: The switch records the source MAC and the ingress port. Distractors: \"From the destination MAC only\" is wrong because the destination MAC is used for forwarding, not learning \"From the TCP port\" is wrong because TCP ports are Layer 4 \"From the DNS name\" is wrong because DNS names are not MAC addresses"
  },
{
    "id": "f-078",
    "domain": "fundamentals",
    "topic": "prep",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which device operates mainly at Layer 1?",
    "choices": [
      "Layer 2 switch",
      "Firewall with IP rules",
      "Hub",
      "Router"
    ],
    "answer": 2,
    "explain": "Correct: A hub repeats bits and does not read MAC or IP addresses. Distractors: \"Layer 2 switch\" is wrong because a Layer 2 switch reads frames \"Firewall with IP rules\" is wrong because an IP firewall reads packets \"Router\" is wrong because a router operates at Layer 3"
  },
{
    "id": "f-079",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A network needs 6 point-to-point links, each with 2 hosts. Which prefix is the most efficient for each link?",
    "choices": [
      "/28",
      "/30",
      "/24",
      "/29"
    ],
    "answer": 1,
    "explain": "Correct: A /30 provides exactly 2 usable hosts. Distractors: \"/28\" is wrong because a /28 provides 14 hosts \"/24\" is wrong because a /24 wastes addresses \"/29\" is wrong because a /29 provides 6 hosts"
  },
{
    "id": "f-080",
    "domain": "fundamentals",
    "topic": "1.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why should private IPv4 addresses not be routed on the public Internet?",
    "choices": [
      "Private addresses disable ARP",
      "Internet routers should not forward RFC 1918 space, and return traffic cannot find those hosts",
      "Private addresses are longer than public addresses",
      "Private addresses cannot be used with Ethernet"
    ],
    "answer": 1,
    "explain": "Correct: Private addresses are not globally unique. Distractors: \"Private addresses disable ARP\" is wrong because ARP still works on the local LAN \"Private addresses are longer than public addresses\" is wrong because address length is the same \"Private addresses cannot be used with Ethernet\" is wrong because private addresses work on Ethernet"
  },
{
    "id": "f-081",
    "domain": "fundamentals",
    "topic": "1.10",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A host can ping its gateway but cannot ping a remote server by IP. Which local setting is the next routing check?",
    "choices": [
      "The default gateway and the path beyond it",
      "The monitor brightness",
      "The keyboard layout",
      "The native VLAN name on a different site"
    ],
    "answer": 0,
    "explain": "Correct: Local gateway success plus remote IP failure points to routing beyond the LAN. Distractors: \"The monitor brightness\" is wrong because display settings do not affect ping \"The keyboard layout\" is wrong because keyboard layout does not affect ping \"The native VLAN name on a different site\" is wrong because a remote VLAN name is not the local next check"
  },
{
    "id": "f-082",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "An interface shows administratively down. What does that usually mean?",
    "choices": [
      "The cable is unplugged only",
      "OSPF is in area 1",
      "DHCP failed",
      "The interface is shut down"
    ],
    "answer": 3,
    "explain": "Correct: Administratively down means shutdown is configured. Distractors: \"The cable is unplugged only\" is wrong because an unplugged cable usually shows down/down, not administratively down \"OSPF is in area 1\" is wrong because OSPF area does not set the admin state \"DHCP failed\" is wrong because DHCP does not shut the interface"
  },
{
    "id": "f-083",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which protocol resolves an IPv4 address to a MAC address on the local LAN?",
    "choices": [
      "DHCP",
      "OSPF",
      "ARP",
      "DNS"
    ],
    "answer": 2,
    "explain": "Correct: ARP maps IPv4 to MAC on the local link. Distractors: \"DHCP\" is wrong because DHCP assigns addresses \"OSPF\" is wrong because OSPF learns IP routes \"DNS\" is wrong because DNS maps names to addresses"
  },
{
    "id": "f-084",
    "domain": "fundamentals",
    "topic": "1.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "In a collapsed core design, which two tiers are combined?",
    "choices": [
      "Wireless and syslog",
      "Distribution and core",
      "Access and PC",
      "WAN and DNS"
    ],
    "answer": 1,
    "explain": "Correct: Collapsed core merges distribution and core into one layer. Distractors: \"Wireless and syslog\" is wrong because wireless and syslog are not the collapsed pair \"Access and PC\" is wrong because access remains separate from endpoints \"WAN and DNS\" is wrong because WAN and DNS are not campus tiers"
  },
{
    "id": "f-085",
    "domain": "fundamentals",
    "topic": "1.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "How many bits are in an IPv6 address?",
    "choices": [
      "128",
      "32",
      "48",
      "64"
    ],
    "answer": 0,
    "explain": "Correct: IPv6 addresses are 128 bits. IPv4 addresses are 32 bits. Distractors: \"32\" is wrong because 32 bits is IPv4 \"48\" is wrong because 48 bits is a MAC address \"64\" is wrong because 64 bits is a common IPv6 interface ID, not the whole address"
  },
{
    "id": "f-086",
    "domain": "fundamentals",
    "topic": "1.11",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "What does a lower RSSI or a very negative dBm value generally indicate?",
    "choices": [
      "A stronger signal",
      "A higher TCP window",
      "A lower VLAN ID",
      "A weaker received wireless signal"
    ],
    "answer": 3,
    "explain": "Correct: Received signal strength is weaker as the dBm value becomes more negative. Distractors: \"A stronger signal\" is wrong because a stronger signal is closer to zero from below, such as -40 rather than -80 \"A higher TCP window\" is wrong because TCP window is unrelated \"A lower VLAN ID\" is wrong because VLAN ID is unrelated"
  },
{
    "id": "f-087",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. What is the broadcast address?",
    "exhibit": "Host: 172.16.20.100\nMask: 255.255.255.224",
    "choices": [
      "172.16.20.127",
      "172.16.20.100",
      "172.16.20.96",
      "172.16.20.255"
    ],
    "answer": 0,
    "explain": "Correct: /27 block size 32. 100 falls in 96-127, so the broadcast is 172.16.20.127. Distractors: \"172.16.20.100\" is wrong because .100 is the host address \"172.16.20.96\" is wrong because .96 is the network address \"172.16.20.255\" is wrong because .255 is the /24 broadcast"
  },
{
    "id": "f-089",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "order",
    "difficulty": "hard",
    "prompt": "Order these subnetting steps for a host address and mask.",
    "orderItems": [
      "Find the block size",
      "Find the subnet the address falls in",
      "Identify the network and broadcast",
      "List the usable host range"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: Find the block size \u2192 Find the subnet the address falls in \u2192 Identify the network and broadcast \u2192 List the usable host range. Block size locates the subnet, then the usable range sits between network and broadcast. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "f-091",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the prefix length of mask 255.255.255.192?",
    "choices": [
      "/25",
      "/27",
      "/24",
      "/26"
    ],
    "answer": 3,
    "explain": "Correct: /26 leaves 6 host bits, so the mask ends in 192. Distractors: \"/25\" is wrong because /25 ends in 128. \"/27\" is wrong because /27 ends in 224. \"/24\" is wrong because /24 ends in 0."
  },
{
    "id": "f-092",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "How many /30 subnets fit in one /24?",
    "choices": [
      "16",
      "128",
      "64",
      "32"
    ],
    "answer": 2,
    "explain": "Correct: A /24 has 256 addresses and each /30 uses 4, so 64 subnets fit. Distractors: \"16\" is wrong because 16 is too few. \"128\" is wrong because 128 would be /31-sized pairs. \"32\" is wrong because 32 would be /29-sized groups of 8."
  },
{
    "id": "f-093",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which port does HTTPS use?",
    "choices": [
      "UDP 53",
      "TCP 443",
      "TCP 80",
      "TCP 22"
    ],
    "answer": 1,
    "explain": "Correct: HTTPS is TCP 443. Distractors: \"UDP 53\" is wrong because DNS commonly uses port 53. \"TCP 80\" is wrong because HTTP is TCP 80. \"TCP 22\" is wrong because SSH is TCP 22."
  },
{
    "id": "f-094",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which port does HTTP use?",
    "choices": [
      "TCP 80",
      "TCP 443",
      "TCP 23",
      "UDP 67"
    ],
    "answer": 0,
    "explain": "Correct: HTTP is TCP 80. Distractors: \"TCP 443\" is wrong because HTTPS is TCP 443. \"TCP 23\" is wrong because Telnet is TCP 23. \"UDP 67\" is wrong because DHCP server uses UDP 67."
  },
{
    "id": "f-097",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A port is down/down. Which cause is most likely?",
    "choices": [
      "A long hostname",
      "No cable, bad cable, or the remote side is down",
      "A wrong OSPF router ID",
      "A missing DNS record"
    ],
    "answer": 1,
    "explain": "Correct: down/down is a Layer 1 or remote-side problem. Distractors: \"A long hostname\" is wrong because The hostname does not control link state. \"A wrong OSPF router ID\" is wrong because OSPF does not set the physical line protocol by itself. \"A missing DNS record\" is wrong because DNS does not control link state."
  },
{
    "id": "f-098",
    "domain": "fundamentals",
    "topic": "1.8",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the IPv6 loopback address?",
    "choices": [
      "::1",
      "127.0.0.1",
      "fe80::1",
      "ff02::1"
    ],
    "answer": 0,
    "explain": "Correct: ::1 is IPv6 loopback. Distractors: \"127.0.0.1\" is wrong because 127.0.0.1 is IPv4 loopback. \"fe80::1\" is wrong because fe80::1 is link-local. \"ff02::1\" is wrong because ff02::1 is multicast."
  },
{
    "id": "f-099",
    "domain": "fundamentals",
    "topic": "1.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which topology connects every site to every other site?",
    "choices": [
      "Hub and spoke",
      "Star with one switch only",
      "Bus",
      "Full mesh"
    ],
    "answer": 3,
    "explain": "Correct: Full mesh has a link between each pair of sites. Distractors: \"Hub and spoke\" is wrong because Hub and spoke connects sites through a central site. \"Star with one switch only\" is wrong because A single switch star is not a site-to-site full mesh. \"Bus\" is wrong because A bus is a shared segment."
  },
{
    "id": "f-100",
    "domain": "fundamentals",
    "topic": "1.11",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why use nonoverlapping channels on nearby APs?",
    "choices": [
      "To reduce co-channel interference",
      "To increase the native VLAN",
      "To disable DHCP",
      "To elect an OSPF DR"
    ],
    "answer": 0,
    "explain": "Correct: Nonoverlapping channels reduce interference between nearby cells. Distractors: \"To increase the native VLAN\" is wrong because Channels do not set the native VLAN. \"To disable DHCP\" is wrong because Channels do not disable DHCP. \"To elect an OSPF DR\" is wrong because OSPF DR election is unrelated."
  },
{
    "id": "f-101",
    "domain": "fundamentals",
    "topic": "1.10",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which value is the DNS server?",
    "exhibit": "IPv4 Address: 10.1.1.50\nDefault Gateway: 10.1.1.1\nDNS Servers: 10.1.1.53",
    "choices": [
      "10.1.1.53",
      "10.1.1.50",
      "10.1.1.1",
      "255.255.255.0"
    ],
    "answer": 0,
    "explain": "Correct: The DNS server line shows 10.1.1.53. Distractors: \"10.1.1.50\" is wrong because 10.1.1.50 is the host address. \"10.1.1.1\" is wrong because 10.1.1.1 is the gateway. \"255.255.255.0\" is wrong because The mask is not shown as the DNS server."
  },
{
    "id": "f-110",
    "domain": "fundamentals",
    "topic": "1.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which device operates mainly at Layer 2 and forwards frames by MAC address?",
    "choices": [
      "Router",
      "Firewall only",
      "Wireless LAN controller only",
      "Switch"
    ],
    "answer": 3,
    "explain": "Correct: A switch forwards frames using the MAC table. Distractors: \"Router\" is wrong because a router forwards packets by IP \"Firewall only\" is wrong because a firewall filters traffic and is not the basic Layer 2 forwarder \"Wireless LAN controller only\" is wrong because a WLC manages APs"
  },
{
    "id": "f-112",
    "domain": "fundamentals",
    "topic": "1.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which fiber type is used for longer runs?",
    "choices": [
      "Coax only",
      "Single-mode",
      "Multimode",
      "Cat5 copper"
    ],
    "answer": 1,
    "explain": "Correct: Single-mode fiber supports longer distances. Distractors: \"Coax only\" is wrong because coax is not the usual long campus fiber choice \"Multimode\" is wrong because multimode is for shorter runs \"Cat5 copper\" is wrong because copper Ethernet is limited to about 100 meters"
  },
{
    "id": "f-113",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does administratively down mean?",
    "choices": [
      "The interface is shut down",
      "The cable is unplugged",
      "OSPF is down",
      "The VLAN is missing"
    ],
    "answer": 0,
    "explain": "Correct: administratively down means shutdown is configured. Distractors: \"The cable is unplugged\" is wrong because an unplugged cable usually shows down/down, not administratively down \"OSPF is down\" is wrong because OSPF does not set that interface status \"The VLAN is missing\" is wrong because a missing VLAN is a different problem"
  },
{
    "id": "f-114",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which protocol provides reliable, ordered delivery?",
    "choices": [
      "UDP",
      "ICMP",
      "ARP",
      "TCP"
    ],
    "answer": 3,
    "explain": "Correct: TCP is connection-oriented and reliable. Distractors: \"UDP\" is wrong because UDP does not guarantee delivery \"ICMP\" is wrong because ICMP reports errors and reachability \"ARP\" is wrong because ARP resolves IP to MAC"
  },
{
    "id": "f-120",
    "domain": "fundamentals",
    "topic": "1.10",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which Windows command shows the IPv4 address, mask, gateway, and DNS servers?",
    "choices": [
      "show ip interface brief",
      "ifconfig only",
      "ipconfig /all",
      "ip address"
    ],
    "answer": 2,
    "explain": "Correct: ipconfig /all shows the full Windows IP configuration. Distractors: \"show ip interface brief\" is wrong because show ip interface brief is Cisco IOS \"ifconfig only\" is wrong because ifconfig is a Unix command and is not the Windows command \"ip address\" is wrong because ip address is Linux"
  },
{
    "id": "f-122",
    "domain": "fundamentals",
    "topic": "1.12",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does a hypervisor do?",
    "choices": [
      "Runs and manages virtual machines",
      "Assigns MAC addresses to physical switches",
      "Replaces IP routing",
      "Encrypts OSPF"
    ],
    "answer": 0,
    "explain": "Correct: A hypervisor hosts VMs. Distractors: \"Assigns MAC addresses to physical switches\" is wrong because switches learn MACs themselves \"Replaces IP routing\" is wrong because routing still uses IP \"Encrypts OSPF\" is wrong because OSPF authentication is separate"
  },
{
    "id": "f-123",
    "domain": "fundamentals",
    "topic": "1.13",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A switch receives a frame whose destination MAC is not in the table. What does it do?",
    "choices": [
      "Drops the frame",
      "Sends it only to the default gateway",
      "Routes it to another subnet",
      "Floods the frame within the VLAN"
    ],
    "answer": 3,
    "explain": "Correct: Unknown unicasts are flooded in the VLAN. Distractors: \"Drops the frame\" is wrong because the switch does not drop unknown unicasts by default \"Sends it only to the default gateway\" is wrong because the gateway receives a copy only as one member of the VLAN \"Routes it to another subnet\" is wrong because a Layer 2 switch does not route"
  },
{
    "id": "f-124",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A port is up/down. Which layer is the most likely problem?",
    "choices": [
      "A wrong default gateway on a PC",
      "An empty DHCP pool",
      "Layer 2, such as encapsulation or keepalive mismatch",
      "A missing DNS record"
    ],
    "answer": 2,
    "explain": "Correct: up/down means Layer 1 is up and Layer 2 is not. Distractors: \"A wrong default gateway on a PC\" is wrong because a PC gateway does not set router line protocol \"An empty DHCP pool\" is wrong because DHCP pool state does not set line protocol \"A missing DNS record\" is wrong because DNS does not control line protocol"
  },
{
    "id": "f-125",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "192.168.10.70/26 belongs to which subnet?",
    "choices": [
      "192.168.10.70/26",
      "192.168.10.64/26",
      "192.168.10.0/26",
      "192.168.10.128/26"
    ],
    "answer": 1,
    "explain": "Correct: /26 block size is 64, so 70 falls in 64-127. Distractors: \"192.168.10.70/26\" is wrong because 70 is a host address, not the network address \"192.168.10.0/26\" is wrong because 0-63 is the previous subnet \"192.168.10.128/26\" is wrong because 128-191 is the next subnet"
  },
{
    "id": "f-126",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which transport protocol is used by DNS queries in the common case?",
    "choices": [
      "UDP",
      "TCP only",
      "ICMP",
      "ARP"
    ],
    "answer": 0,
    "explain": "Correct: DNS queries commonly use UDP port 53. TCP is used for larger transfers such as zone transfers. Distractors: \"TCP only\" is wrong because TCP is not the only DNS transport, and queries usually start with UDP \"ICMP\" is wrong because ICMP is not DNS \"ARP\" is wrong because ARP is not DNS"
  },
{
    "id": "f-127",
    "domain": "fundamentals",
    "topic": "1.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which statement about IPv6 is true?",
    "choices": [
      "IPv6 uses ARP broadcasts",
      "IPv6 addresses are 32 bits",
      "IPv6 requires NAT for every LAN",
      "IPv6 has no broadcast address"
    ],
    "answer": 3,
    "explain": "Correct: IPv6 uses multicast instead of broadcast. Distractors: \"IPv6 uses ARP broadcasts\" is wrong because IPv6 uses Neighbor Discovery, not ARP broadcasts \"IPv6 addresses are 32 bits\" is wrong because IPv6 is 128 bits \"IPv6 requires NAT for every LAN\" is wrong because NAT is not required for IPv6 LAN addressing"
  },
{
    "id": "f-128",
    "domain": "fundamentals",
    "topic": "1.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the main job of a next-generation firewall beyond simple port filtering?",
    "choices": [
      "Assign VLANs to every frame",
      "Elect the STP root",
      "Inspect applications and users, not only ports and addresses",
      "Replace the need for IP addresses"
    ],
    "answer": 2,
    "explain": "Correct: NGFW features include application awareness and deeper inspection. Distractors: \"Assign VLANs to every frame\" is wrong because VLAN assignment is a switch function \"Elect the STP root\" is wrong because STP is a switch function \"Replace the need for IP addresses\" is wrong because IP addressing remains necessary"
  },
{
    "id": "f-129",
    "domain": "fundamentals",
    "topic": "1.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A fiber link stays down after both optics are replaced with the wrong type. What should match?",
    "choices": [
      "The DHCP pool name",
      "The optic standard and fiber type on both ends",
      "The OSPF process ID",
      "The native VLAN name"
    ],
    "answer": 1,
    "explain": "Correct: Optics must match the fiber and the remote optic. Distractors: \"The DHCP pool name\" is wrong because DHCP names do not light the fiber \"The OSPF process ID\" is wrong because OSPF does not bring a fiber link up \"The native VLAN name\" is wrong because VLAN names do not light the fiber"
  },
{
    "id": "f-130",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two addresses are usable hosts in 10.1.1.0/30? Choose two.",
    "choices": [
      "10.1.1.1",
      "10.1.1.2",
      "10.1.1.0",
      "10.1.1.3"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: The usable hosts are .1 and .2. .0 is the network and .3 is the broadcast. Distractors: \"10.1.1.0\" is wrong because 10.1.1.0 is the network address. \"10.1.1.3\" is wrong because 10.1.1.3 is the broadcast address."
  },
{
    "id": "f-131",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "order",
    "difficulty": "easy",
    "prompt": "Order TCP teardown in the usual four-step close.",
    "orderItems": [
      "FIN",
      "ACK",
      "FIN",
      "ACK"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: FIN \u2192 ACK \u2192 FIN \u2192 ACK. Each side sends a FIN, and each FIN is acknowledged. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "f-132",
    "domain": "fundamentals",
    "topic": "1.9",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each IPv6 address type to an example.",
    "matchLeft": [
      "Link-local",
      "Unique local",
      "Multicast"
    ],
    "matchRight": [
      "fd00::1",
      "ff02::1",
      "fe80::1"
    ],
    "matchAnswer": [
      2,
      0,
      1
    ],
    "explain": "fe80::1 is link-local, fd00::1 is unique local, and ff02::1 is multicast."
  },
{
    "id": "f-133",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. What is the interface state?",
    "exhibit": "GigabitEthernet0/1 is administratively down, line protocol is down",
    "choices": [
      "The interface is shut down",
      "The cable is the only possible cause",
      "OSPF is down",
      "The VLAN name is wrong"
    ],
    "answer": 0,
    "explain": "Correct: administratively down means the interface is shut down. Distractors: \"The cable is the only possible cause\" is wrong because a cable fault usually shows down/down, not administratively down \"OSPF is down\" is wrong because OSPF does not set this status \"The VLAN name is wrong\" is wrong because a VLAN name does not shut the interface"
  },
{
    "id": "f-140",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the last usable host in 192.168.1.0/26?",
    "choices": [
      "192.168.1.62",
      "192.168.1.63",
      "192.168.1.64",
      "192.168.1.1"
    ],
    "answer": 0,
    "explain": "Correct: The /26 subnet ends at broadcast .63, so the last host is .62. Distractors: \"192.168.1.63\" is wrong because .63 is the broadcast \"192.168.1.64\" is wrong because .64 is the next subnet \"192.168.1.1\" is wrong because .1 is the first host"
  },
{
    "id": "f-141",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "How many /26 subnets can be carved from 10.0.0.0/24?",
    "choices": [
      "2",
      "8",
      "16",
      "4"
    ],
    "answer": 3,
    "explain": "Correct: A /24 has 256 addresses and each /26 has 64, so 4 subnets fit. Distractors: \"2\" is wrong because 2 would be /25 \"8\" is wrong because 8 would be /27 \"16\" is wrong because 16 would be /28"
  },
{
    "id": "f-142",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which mask matches prefix /28?",
    "choices": [
      "255.255.255.248",
      "255.255.255.192",
      "255.255.255.240",
      "255.255.255.224"
    ],
    "answer": 2,
    "explain": "Correct: /28 is 240 in the last octet. Distractors: \"255.255.255.248\" is wrong because 248 is /29 \"255.255.255.192\" is wrong because 192 is /26 \"255.255.255.224\" is wrong because 224 is /27"
  },
{
    "id": "f-143",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Late collisions often indicate what?",
    "choices": [
      "An empty ACL",
      "A duplex mismatch or a cable that is too long",
      "A missing DNS server",
      "A wrong SSID"
    ],
    "answer": 1,
    "explain": "Correct: Late collisions are a duplex or distance symptom. Distractors: \"An empty ACL\" is wrong because an ACL does not create collisions \"A missing DNS server\" is wrong because DNS does not cause collisions \"A wrong SSID\" is wrong because SSID is wireless"
  },
{
    "id": "f-144",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which field in a TCP header identifies the application?",
    "choices": [
      "Port number",
      "TTL",
      "MAC address",
      "VLAN ID"
    ],
    "answer": 0,
    "explain": "Correct: TCP ports identify the application. Distractors: \"TTL\" is wrong because TTL is in the IP header \"MAC address\" is wrong because MAC is Layer 2 \"VLAN ID\" is wrong because VLAN ID is in the Ethernet tag"
  },
{
    "id": "f-145",
    "domain": "fundamentals",
    "topic": "1.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the shortened form of 2001:0db8:0000:0000:0000:0000:0000:0001?",
    "choices": [
      "2001:db8:0:1",
      "2001:db8::0:1",
      "2001:0db8::0001:0",
      "2001:db8::1"
    ],
    "answer": 3,
    "explain": "Correct: Leading zeros are dropped and one run of zero hextets becomes ::. Distractors: \"2001:db8:0:1\" is wrong because that form drops the middle zeros incorrectly \"2001:db8::0:1\" is wrong because that form leaves an extra zero \"2001:0db8::0001:0\" is wrong because that form does not compress correctly"
  },
{
    "id": "f-146",
    "domain": "fundamentals",
    "topic": "1.9",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Modified EUI-64 inserts which value into a MAC address?",
    "choices": [
      "0000",
      "FE80",
      "FFFE",
      "FFFF"
    ],
    "answer": 2,
    "explain": "Correct: EUI-64 inserts FFFE and flips the universal/local bit. Distractors: \"0000\" is wrong because 0000 is not the inserted value \"FE80\" is wrong because FE80 is the link-local prefix \"FFFF\" is wrong because FFFF is not the inserted value"
  },
{
    "id": "f-148",
    "domain": "fundamentals",
    "topic": "1.12",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is a VRF?",
    "choices": [
      "A separate routing table on the same device",
      "A wireless channel",
      "A spanning-tree state",
      "A JSON array"
    ],
    "answer": 0,
    "explain": "Correct: Virtual routing and forwarding isolates routes. Distractors: \"A wireless channel\" is wrong because a channel is RF \"A spanning-tree state\" is wrong because STP state is switching \"A JSON array\" is wrong because JSON is data encoding"
  },
{
    "id": "f-149",
    "domain": "fundamentals",
    "topic": "1.13",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does a switch learn from?",
    "choices": [
      "The destination MAC only",
      "The TCP port",
      "The OSPF cost",
      "The source MAC address of incoming frames"
    ],
    "answer": 3,
    "explain": "Correct: Learning uses the source MAC and the ingress port. Distractors: \"The destination MAC only\" is wrong because the destination is used for forwarding \"The TCP port\" is wrong because TCP ports are Layer 4 \"The OSPF cost\" is wrong because OSPF cost is routing"
  },
{
    "id": "f-150",
    "domain": "fundamentals",
    "topic": "1.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A multilayer switch can do which extra job compared with a Layer 2 switch?",
    "choices": [
      "Replace IP addresses with names",
      "Disable Ethernet",
      "Assign SSIDs",
      "Route between VLANs"
    ],
    "answer": 3,
    "explain": "Correct: A multilayer switch can route. Distractors: \"Replace IP addresses with names\" is wrong because DNS resolves names \"Disable Ethernet\" is wrong because Ethernet remains \"Assign SSIDs\" is wrong because SSIDs are wireless"
  },
{
    "id": "f-151",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "What is the broadcast address of 172.16.8.0/22?",
    "choices": [
      "172.16.9.255",
      "172.16.15.255",
      "172.16.11.255",
      "172.16.8.255"
    ],
    "answer": 2,
    "explain": "Correct: A /22 covers 172.16.8.0 through 172.16.11.255. Distractors: \"172.16.9.255\" is wrong because .9.255 is inside the subnet \"172.16.15.255\" is wrong because .15.255 would be a /20 boundary \"172.16.8.255\" is wrong because .8.255 is not the end of the /22"
  },
{
    "id": "f-152",
    "domain": "fundamentals",
    "topic": "1.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the maximum planned length of a copper Ethernet access link?",
    "choices": [
      "2 kilometers",
      "100 meters",
      "10 meters",
      "500 meters"
    ],
    "answer": 1,
    "explain": "Correct: Copper access links are planned to 100 meters. Distractors: \"2 kilometers\" is wrong because 2 kilometers is a fiber distance \"10 meters\" is wrong because 10 meters is too short as the standard limit \"500 meters\" is wrong because 500 meters exceeds copper Ethernet"
  },
{
    "id": "f-153",
    "domain": "fundamentals",
    "topic": "1.10",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "On macOS, which command can show the IP address of an interface?",
    "choices": [
      "ifconfig",
      "ipconfig /all",
      "show vlan brief",
      "copy run start"
    ],
    "answer": 0,
    "explain": "Correct: macOS can use ifconfig or networksetup. Distractors: \"ipconfig /all\" is wrong because ipconfig is Windows \"show vlan brief\" is wrong because show vlan brief is Cisco \"copy run start\" is wrong because copy run start saves a Cisco config"
  },
{
    "id": "f-154",
    "domain": "fundamentals",
    "topic": "1.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which range is shared address space used by CGNAT?",
    "choices": [
      "10.0.0.0/8",
      "192.168.0.0/16",
      "169.254.0.0/16",
      "100.64.0.0/10"
    ],
    "answer": 3,
    "explain": "Correct: 100.64.0.0/10 is shared address space. Distractors: \"10.0.0.0/8\" is wrong because 10/8 is RFC 1918 \"192.168.0.0/16\" is wrong because 192.168/16 is RFC 1918 \"169.254.0.0/16\" is wrong because 169.254/16 is link-local"
  },
{
    "id": "f-155",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "multi",
    "difficulty": "easy",
    "prompt": "Which two protocols use TCP? Choose two.",
    "choices": [
      "HTTP",
      "SSH",
      "DHCP",
      "TFTP"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: HTTP and SSH use TCP. DHCP and TFTP use UDP. Distractors: \"DHCP\" is wrong because DHCP uses UDP 67 and 68. \"TFTP\" is wrong because TFTP uses UDP 69."
  },
{
    "id": "f-156",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "order",
    "difficulty": "hard",
    "prompt": "Order the steps to find the subnet of a host address.",
    "orderItems": [
      "Convert the prefix to a mask",
      "Find the block size",
      "Find the subnet boundary at or below the host octet",
      "Write the network address"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: Convert the prefix to a mask \u2192 Find the block size \u2192 Find the subnet boundary at or below the host octet \u2192 Write the network address. The mask gives the block size, and the boundary gives the network address. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "f-157",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each prefix to its usable host count.",
    "matchLeft": [
      "/30",
      "/29",
      "/28"
    ],
    "matchRight": [
      "6",
      "14",
      "2"
    ],
    "matchAnswer": [
      2,
      0,
      1
    ],
    "explain": "A /30 has 2 hosts, a /29 has 6, and a /28 has 14."
  },
{
    "id": "f-158",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which prefix is configured?",
    "exhibit": "Internet address is 192.168.10.70/26",
    "choices": [
      "/26",
      "/24",
      "/25",
      "/30"
    ],
    "answer": 0,
    "explain": "Correct: The prefix length in the exhibit is /26. Distractors: \"/24\" is wrong because /24 is not shown \"/25\" is wrong because /25 is not shown \"/30\" is wrong because /30 is not shown"
  },
{
    "id": "f-159",
    "domain": "fundamentals",
    "topic": "1.10",
    "kind": "simlet",
    "difficulty": "easy",
    "prompt": "Refer to the exhibit. What is the default gateway?",
    "exhibit": "IPv4 Address. . . . . . . . . . . : 192.168.10.50\nSubnet Mask . . . . . . . . . . . : 255.255.255.0\nDefault Gateway . . . . . . . . . : 192.168.10.1",
    "choices": [
      "192.168.10.1",
      "192.168.10.50",
      "255.255.255.0",
      "192.168.10.0"
    ],
    "answer": 0,
    "explain": "Correct: The default gateway line shows 192.168.10.1. Distractors: \"192.168.10.50\" is wrong because 192.168.10.50 is the host address \"255.255.255.0\" is wrong because the mask is not the gateway \"192.168.10.0\" is wrong because 192.168.10.0 is the network address"
  },
{
    "id": "f-160",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the first usable host in 10.10.10.32/27?",
    "choices": [
      "10.10.10.31",
      "10.10.10.63",
      "10.10.10.33",
      "10.10.10.32"
    ],
    "answer": 2,
    "explain": "Correct: The network is .32, so the first host is .33. Distractors: \"10.10.10.31\" is wrong because .31 is in the previous subnet \"10.10.10.63\" is wrong because .63 is the broadcast \"10.10.10.32\" is wrong because .32 is the network"
  },
{
    "id": "f-161",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which prefix gives at least 100 usable hosts with the least waste?",
    "choices": [
      "/27",
      "/25",
      "/24",
      "/26"
    ],
    "answer": 1,
    "explain": "Correct: /25 gives 126 hosts. /26 gives only 62. Distractors: \"/27\" is wrong because /27 is too small \"/24\" is wrong because /24 gives 254 and wastes more \"/26\" is wrong because /26 is too small"
  },
{
    "id": "f-162",
    "domain": "fundamentals",
    "topic": "1.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does a duplex mismatch often cause?",
    "choices": [
      "Late collisions and poor throughput",
      "A new OSPF area",
      "A deleted VLAN",
      "A changed hostname"
    ],
    "answer": 0,
    "explain": "Correct: Duplex mismatch degrades the link. Distractors: \"A new OSPF area\" is wrong because OSPF area is unrelated \"A deleted VLAN\" is wrong because VLANs are not deleted by duplex \"A changed hostname\" is wrong because hostname is unrelated"
  },
{
    "id": "f-163",
    "domain": "fundamentals",
    "topic": "1.9",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which address is the IPv6 all-nodes multicast address?",
    "choices": [
      "ff02::2",
      "fe80::1",
      "::1",
      "ff02::1"
    ],
    "answer": 3,
    "explain": "Correct: ff02::1 reaches all nodes on the link. Distractors: \"ff02::2\" is wrong because ff02::2 is all routers \"fe80::1\" is wrong because fe80::1 is link-local unicast \"::1\" is wrong because ::1 is loopback"
  },
{
    "id": "f-164",
    "domain": "fundamentals",
    "topic": "1.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which TCP flag starts connection teardown?",
    "choices": [
      "ACK only",
      "RST only",
      "FIN",
      "SYN"
    ],
    "answer": 2,
    "explain": "Correct: A normal close starts with FIN. Distractors: \"ACK only\" is wrong because ACK acknowledges \"RST only\" is wrong because RST aborts a connection \"SYN\" is wrong because SYN starts a connection"
  },
{
    "id": "f-165",
    "domain": "fundamentals",
    "topic": "1.11",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does RSSI measure?",
    "choices": [
      "DHCP lease time",
      "Received signal strength",
      "VLAN count",
      "OSPF cost"
    ],
    "answer": 1,
    "explain": "Correct: RSSI is a wireless signal measurement. Distractors: \"DHCP lease time\" is wrong because lease time is DHCP \"VLAN count\" is wrong because VLAN count is switching \"OSPF cost\" is wrong because OSPF cost is routing"
  },
{
    "id": "f-166",
    "domain": "fundamentals",
    "topic": "1.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which topology connects each remote site to a central site?",
    "choices": [
      "Hub and spoke",
      "Full mesh",
      "Bus",
      "Ring only"
    ],
    "answer": 0,
    "explain": "Correct: Hub and spoke uses a central site. Distractors: \"Full mesh\" is wrong because full mesh connects every site to every other \"Bus\" is wrong because bus is a shared segment \"Ring only\" is wrong because a ring is a different topology"
  },
{
    "id": "f-167",
    "domain": "fundamentals",
    "topic": "1.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "How many hextets are in a full IPv6 address?",
    "choices": [
      "4",
      "6",
      "16",
      "8"
    ],
    "answer": 3,
    "explain": "Correct: An IPv6 address has eight 16-bit hextets. Distractors: \"4\" is wrong because 4 is too few \"6\" is wrong because 6 is too few \"16\" is wrong because 16 would be the byte count, not the hextet count"
  },
{
    "id": "f-168",
    "domain": "fundamentals",
    "topic": "1.6",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. What is the network address?",
    "exhibit": "Host 10.4.4.200 mask 255.255.255.192",
    "choices": [
      "10.4.4.192",
      "10.4.4.200",
      "10.4.4.128",
      "10.4.4.0"
    ],
    "answer": 0,
    "explain": "Correct: Mask 255.255.255.192 is /26, block size 64. 200 falls in 192-255. Distractors: \"10.4.4.200\" is wrong because 200 is the host address \"10.4.4.128\" is wrong because 128 is the previous subnet \"10.4.4.0\" is wrong because 0 is the first subnet"
  },
{
    "id": "k-001",
    "domain": "security",
    "topic": "5.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is a vulnerability?",
    "choices": [
      "The attacker tool itself",
      "The security policy document",
      "A successful mitigation",
      "A weakness that can be exploited"
    ],
    "answer": 3,
    "explain": "Correct: A vulnerability is a weakness. An exploit uses it. Distractors: \"The attacker tool itself\" is wrong because the tool or technique is the exploit \"The security policy document\" is wrong because a policy is not the weakness \"A successful mitigation\" is wrong because a mitigation reduces risk"
  },
{
    "id": "k-002",
    "domain": "security",
    "topic": "5.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which control is a technical control?",
    "choices": [
      "A hiring policy",
      "A visitor sign-in sheet",
      "A firewall rule",
      "A security awareness poster"
    ],
    "answer": 2,
    "explain": "Correct: Technical controls are implemented in systems, such as firewalls and ACLs. Distractors: \"A hiring policy\" is wrong because hiring policy is administrative \"A visitor sign-in sheet\" is wrong because a sign-in sheet is a physical or administrative record \"A security awareness poster\" is wrong because a poster is an administrative or awareness control"
  },
{
    "id": "k-003",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "enable secret and enable password are both configured. Which one is used?",
    "choices": [
      "Neither",
      "enable secret",
      "enable password",
      "Both equally"
    ],
    "answer": 1,
    "explain": "Correct: enable secret overrides enable password. Distractors: \"Neither\" is wrong because one of them is used \"enable password\" is wrong because enable password is ignored when the secret exists \"Both equally\" is wrong because they are not equal"
  },
{
    "id": "k-004",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which command encrypts current plaintext passwords in the configuration?",
    "choices": [
      "service password-encryption",
      "enable secret",
      "login local",
      "transport input ssh"
    ],
    "answer": 0,
    "explain": "Correct: service password-encryption applies Type 7 encryption to plaintext passwords. Distractors: \"enable secret\" is wrong because enable secret stores a hash and does not encrypt other plaintext passwords \"login local\" is wrong because login local selects the user database \"transport input ssh\" is wrong because transport input ssh restricts VTY protocols"
  },
{
    "id": "k-005",
    "domain": "security",
    "topic": "5.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which item is a password alternative named on the CCNA blueprint?",
    "choices": [
      "A longer native VLAN",
      "Disabling syslog",
      "A larger MTU",
      "Multifactor authentication"
    ],
    "answer": 3,
    "explain": "Correct: MFA, certificates, and biometrics are the named alternatives. Distractors: \"A longer native VLAN\" is wrong because a VLAN ID is not an authentication factor \"Disabling syslog\" is wrong because syslog is logging \"A larger MTU\" is wrong because MTU is a packet size"
  },
{
    "id": "k-006",
    "domain": "security",
    "topic": "5.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A remote employee laptop builds an encrypted tunnel to the company. Which VPN type is that?",
    "choices": [
      "Native VLAN",
      "EtherChannel",
      "Remote-access VPN",
      "Site-to-site VPN"
    ],
    "answer": 2,
    "explain": "Correct: Remote-access VPNs connect a user device. Distractors: \"Native VLAN\" is wrong because a native VLAN is a trunk setting \"EtherChannel\" is wrong because EtherChannel bundles links \"Site-to-site VPN\" is wrong because site-to-site connects networks"
  },
{
    "id": "k-007",
    "domain": "security",
    "topic": "5.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which VPN type connects two office networks through a tunnel between gateways?",
    "choices": [
      "A GRE tunnel that is always encrypted by default",
      "Site-to-site VPN",
      "Remote-access VPN for one laptop",
      "Clientless SSL only for one browser tab"
    ],
    "answer": 1,
    "explain": "Correct: Site-to-site VPNs connect networks. Distractors: \"A GRE tunnel that is always encrypted by default\" is wrong because GRE by itself is not encrypted \"Remote-access VPN for one laptop\" is wrong because remote access is for a user device \"Clientless SSL only for one browser tab\" is wrong because clientless SSL is a remote-access style"
  },
{
    "id": "k-008",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What happens to a packet that matches no ACE in an ACL?",
    "choices": [
      "It is dropped by the implicit deny",
      "It is permitted",
      "It is logged and forwarded",
      "It is sent to the default gateway"
    ],
    "answer": 0,
    "explain": "Correct: Every ACL ends with an implicit deny. Distractors: \"It is permitted\" is wrong because unmatched packets are not permitted \"It is logged and forwarded\" is wrong because logging does not override the implicit deny \"It is sent to the default gateway\" is wrong because the gateway does not override an ACL drop"
  },
{
    "id": "k-010",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Where should an extended ACL usually be placed?",
    "choices": [
      "Close to the destination",
      "Only on the DHCP server",
      "Only on a wireless SSID",
      "Close to the source"
    ],
    "answer": 3,
    "explain": "Correct: Extended ACLs can match source, destination, and ports, so they can drop unwanted traffic early. Distractors: \"Close to the destination\" is wrong because placing them only near the destination lets unwanted traffic cross the network first \"Only on the DHCP server\" is wrong because DHCP servers are not the placement rule \"Only on a wireless SSID\" is wrong because an SSID is not an ACL interface"
  },
{
    "id": "k-012",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Port security maximum is 1 and the violation mode is the default. A second MAC appears. What happens?",
    "choices": [
      "OSPF reconverges",
      "The port is err-disabled",
      "The port stays up and learns both MACs",
      "The VLAN is deleted"
    ],
    "answer": 1,
    "explain": "Correct: The default violation mode is shutdown, which err-disables the port. Distractors: \"OSPF reconverges\" is wrong because OSPF is unrelated \"The port stays up and learns both MACs\" is wrong because the default mode does not keep forwarding both MACs \"The VLAN is deleted\" is wrong because port security does not delete the VLAN"
  },
{
    "id": "k-014",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which DHCP snooping port should be trusted?",
    "choices": [
      "Every user access port",
      "The unused ports only",
      "The console port",
      "The uplink toward the real DHCP server"
    ],
    "answer": 3,
    "explain": "Correct: Server messages are accepted on trusted ports and dropped on untrusted ports. Distractors: \"Every user access port\" is wrong because user ports should stay untrusted \"The unused ports only\" is wrong because unused ports are not the server path \"The console port\" is wrong because the console is not a DHCP snooping data port"
  },
{
    "id": "k-015",
    "domain": "security",
    "topic": "5.8",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which AAA function answers 'Who are you?'",
    "choices": [
      "Accounting",
      "Auditing as a routing protocol",
      "Authentication",
      "Authorization"
    ],
    "answer": 2,
    "explain": "Correct: Authentication proves identity. Distractors: \"Accounting\" is wrong because accounting records what happened \"Auditing as a routing protocol\" is wrong because auditing is not a routing protocol \"Authorization\" is wrong because authorization decides what the identity may do"
  },
{
    "id": "k-016",
    "domain": "security",
    "topic": "5.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which AAA function records commands a user ran?",
    "choices": [
      "Encapsulation",
      "Accounting",
      "Authentication",
      "Authorization"
    ],
    "answer": 1,
    "explain": "Correct: Accounting is the record of activity. Distractors: \"Encapsulation\" is wrong because encapsulation is not AAA \"Authentication\" is wrong because authentication is identity \"Authorization\" is wrong because authorization is permission"
  },
{
    "id": "k-017",
    "domain": "security",
    "topic": "5.9",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which wireless security method is obsolete and broken?",
    "choices": [
      "WEP",
      "WPA2",
      "WPA3",
      "802.1X"
    ],
    "answer": 0,
    "explain": "Correct: WEP is broken and should not be used. Distractors: \"WPA2\" is wrong because WPA2 with AES is an accepted modern method \"WPA3\" is wrong because WPA3 is the newer personal and enterprise method \"802.1X\" is wrong because 802.1X is enterprise authentication"
  },
{
    "id": "k-018",
    "domain": "security",
    "topic": "5.9",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "WPA3-Personal replaces the WPA2 pre-shared key handshake with which method?",
    "choices": [
      "WEP shared key",
      "TKIP only",
      "Open authentication",
      "SAE"
    ],
    "answer": 3,
    "explain": "Correct: WPA3-Personal uses Simultaneous Authentication of Equals. Distractors: \"WEP shared key\" is wrong because WEP is obsolete \"TKIP only\" is wrong because TKIP is the older WPA cipher \"Open authentication\" is wrong because open authentication has no wireless encryption"
  },
{
    "id": "k-019",
    "domain": "security",
    "topic": "5.10",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A WPA2 PSK WLAN needs which client credential?",
    "choices": [
      "An OSPF key",
      "A native VLAN number",
      "The pre-shared key",
      "A RADIUS username only"
    ],
    "answer": 2,
    "explain": "Correct: WPA2-Personal authenticates with the pre-shared key. Distractors: \"An OSPF key\" is wrong because OSPF keys are routing authentication \"A native VLAN number\" is wrong because a VLAN number is not the WLAN passphrase \"A RADIUS username only\" is wrong because RADIUS is used by WPA2-Enterprise"
  },
{
    "id": "k-020",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An ACL has deny ip any any above permit tcp host 10.1.1.8 any eq 443. What happens to that HTTPS flow?",
    "choices": [
      "It skips the ACL",
      "It is translated by NAT first and then permitted",
      "It is denied by the first match",
      "It is permitted by the later line"
    ],
    "answer": 2,
    "explain": "Correct: ACL processing stops at the first match. The deny any matches first. Distractors: \"It skips the ACL\" is wrong because an applied ACL is not skipped \"It is translated by NAT first and then permitted\" is wrong because NAT order does not rewrite ACL first-match behavior \"It is permitted by the later line\" is wrong because a later permit is never reached"
  },
{
    "id": "k-025",
    "domain": "security",
    "topic": "5.6",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. What happens to traffic from 10.1.1.8?",
    "exhibit": "Standard IP access list 10\n    10 deny any\n    20 permit 10.1.1.8",
    "choices": [
      "It is permitted by line 20",
      "It is denied by line 10",
      "It is denied only by the implicit deny",
      "The ACL is ignored"
    ],
    "answer": 1,
    "explain": "Correct: Line 10 deny any matches first, so the later permit is never reached. Distractors: \"It is permitted by line 20\" is wrong because line 20 is below the first match \"It is denied only by the implicit deny\" is wrong because the packet matches line 10, so it does not reach the implicit deny \"The ACL is ignored\" is wrong because an applied ACL is processed"
  },
{
    "id": "k-027",
    "domain": "security",
    "topic": "5.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is an exploit?",
    "choices": [
      "A backup configuration",
      "A VLAN name",
      "A routing metric",
      "A technique or tool that uses a vulnerability"
    ],
    "answer": 3,
    "explain": "Correct: An exploit takes advantage of a weakness. Distractors: \"A backup configuration\" is wrong because a backup is not an exploit \"A VLAN name\" is wrong because a VLAN name is a label \"A routing metric\" is wrong because a metric is a routing value"
  },
{
    "id": "k-028",
    "domain": "security",
    "topic": "5.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which element is part of a security program?",
    "choices": [
      "A longer native VLAN",
      "A higher OSPF cost",
      "User awareness training",
      "A larger MTU"
    ],
    "answer": 2,
    "explain": "Correct: Awareness training is a program element. Distractors: \"A longer native VLAN\" is wrong because VLAN length is not a program element \"A higher OSPF cost\" is wrong because OSPF cost is a routing metric \"A larger MTU\" is wrong because MTU is a packet size"
  },
{
    "id": "k-029",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does login local on the console require?",
    "choices": [
      "Only a native VLAN",
      "A local username and secret or password",
      "Only the enable secret",
      "Only an OSPF process"
    ],
    "answer": 1,
    "explain": "Correct: login local authenticates against the local user database. Distractors: \"Only a native VLAN\" is wrong because the native VLAN is unrelated \"Only the enable secret\" is wrong because enable secret protects privileged mode, not console username login by itself \"Only an OSPF process\" is wrong because OSPF is unrelated"
  },
{
    "id": "k-031",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Port security violation protect is configured. A violating frame arrives. What happens?",
    "choices": [
      "The frame is dropped, and no log or err-disable occurs",
      "The port err-disables",
      "The frame is forwarded",
      "The VLAN is deleted"
    ],
    "answer": 0,
    "explain": "Correct: Protect drops silently. Restrict drops and logs. Shutdown err-disables. Distractors: \"The port err-disables\" is wrong because err-disable is the shutdown mode \"The frame is forwarded\" is wrong because the violating frame is not forwarded \"The VLAN is deleted\" is wrong because the VLAN stays"
  },
{
    "id": "k-032",
    "domain": "security",
    "topic": "5.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "RADIUS is used for network device administration. What does it provide?",
    "choices": [
      "A replacement for IP routing",
      "A native VLAN",
      "An EtherChannel protocol",
      "Centralized AAA for administrators"
    ],
    "answer": 3,
    "explain": "Correct: RADIUS can authenticate and authorize admin access centrally. Distractors: \"A replacement for IP routing\" is wrong because routing still uses the routing table \"A native VLAN\" is wrong because RADIUS does not set the native VLAN \"An EtherChannel protocol\" is wrong because RADIUS does not bundle links"
  },
{
    "id": "k-033",
    "domain": "security",
    "topic": "5.9",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "WPA2-Enterprise uses which authentication model?",
    "choices": [
      "Open authentication only",
      "OSPF MD5 only",
      "802.1X with a RADIUS server",
      "A shared WEP key"
    ],
    "answer": 2,
    "explain": "Correct: Enterprise wireless uses 802.1X and usually RADIUS. Distractors: \"Open authentication only\" is wrong because open authentication has no enterprise login \"OSPF MD5 only\" is wrong because OSPF authentication is unrelated to WLAN login \"A shared WEP key\" is wrong because WEP is obsolete"
  },
{
    "id": "k-034",
    "domain": "security",
    "topic": "5.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "IPsec is used in many VPNs to provide what?",
    "choices": [
      "A new native VLAN",
      "Confidentiality and integrity for the tunnel traffic",
      "A larger MTU",
      "A lower OSPF cost"
    ],
    "answer": 1,
    "explain": "Correct: IPsec protects packets with encryption and integrity checks. Distractors: \"A new native VLAN\" is wrong because VLAN IDs are unrelated \"A larger MTU\" is wrong because IPsec can reduce effective MTU \"A lower OSPF cost\" is wrong because OSPF cost is unrelated"
  },
{
    "id": "k-035",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A standard ACL is applied inbound on the destination LAN interface. What can it filter?",
    "choices": [
      "Source addresses entering that interface",
      "TCP ports only",
      "Destination MAC addresses only",
      "OSPF areas"
    ],
    "answer": 0,
    "explain": "Correct: Standard ACLs match source IP addresses. Distractors: \"TCP ports only\" is wrong because port matching needs an extended ACL \"Destination MAC addresses only\" is wrong because MAC filtering is not a standard IP ACL \"OSPF areas\" is wrong because OSPF areas are not ACL fields"
  },
{
    "id": "k-036",
    "domain": "security",
    "topic": "5.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why are certificates used as a password alternative?",
    "choices": [
      "They increase the native VLAN",
      "They disable logging",
      "They replace IP addresses",
      "They can prove identity without sending a reusable password"
    ],
    "answer": 3,
    "explain": "Correct: Certificates support authentication without a shared password. Distractors: \"They increase the native VLAN\" is wrong because certificates do not change VLANs \"They disable logging\" is wrong because certificates do not disable logging \"They replace IP addresses\" is wrong because devices still use IP addresses"
  },
{
    "id": "k-037",
    "domain": "security",
    "topic": "5.7",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. What is the port state?",
    "exhibit": "Port    Name   Status       Vlan\nGi0/3          err-disabled 10",
    "choices": [
      "The port is forwarding normally",
      "The port is err-disabled",
      "The port is a trunk",
      "The port is administratively shut only"
    ],
    "answer": 1,
    "explain": "Correct: show interfaces status lists Gi0/3 as err-disabled. Distractors: \"The port is forwarding normally\" is wrong because err-disabled is not normal forwarding \"The port is a trunk\" is wrong because the exhibit does not show trunk status \"The port is administratively shut only\" is wrong because err-disabled is a different state from a configured shutdown"
  },
{
    "id": "k-038",
    "domain": "security",
    "topic": "5.6",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which traffic is permitted first?",
    "exhibit": "Extended IP access list WEB\n    10 permit tcp 192.168.10.0 0.0.0.255 any eq 443\n    20 deny ip any any",
    "choices": [
      "HTTPS from 192.168.10.0/24",
      "All IP traffic",
      "SSH from any source",
      "No traffic, because the ACL is empty"
    ],
    "answer": 0,
    "explain": "Correct: Line 10 permits TCP 443 from the LAN. Other traffic hits the deny. Distractors: \"All IP traffic\" is wrong because line 20 denies other IP traffic \"SSH from any source\" is wrong because SSH is TCP 22 and is not permitted by line 10 \"No traffic, because the ACL is empty\" is wrong because the ACL has two lines"
  },
{
    "id": "k-041",
    "domain": "security",
    "topic": "5.9",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each wireless method to its trait.",
    "matchLeft": [
      "WEP",
      "WPA2",
      "WPA3 Personal"
    ],
    "matchRight": [
      "AES-CCMP",
      "Broken and obsolete",
      "SAE"
    ],
    "matchAnswer": [
      1,
      0,
      2
    ],
    "explain": "WEP is broken, WPA2 uses AES, and WPA3 Personal uses SAE."
  },
{
    "id": "k-042",
    "domain": "security",
    "topic": "5.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is a threat?",
    "choices": [
      "A routing metric",
      "A VLAN name",
      "A potential danger that could exploit a vulnerability",
      "A completed patch"
    ],
    "answer": 2,
    "explain": "Correct: A threat is a potential cause of harm. Distractors: \"A routing metric\" is wrong because A metric is a routing value. \"A VLAN name\" is wrong because A VLAN name is a label. \"A completed patch\" is wrong because A patch reduces risk."
  },
{
    "id": "k-043",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command sets a hashed privileged-mode secret?",
    "choices": [
      "username only",
      "enable secret",
      "enable password",
      "service password-encryption only"
    ],
    "answer": 1,
    "explain": "Correct: enable secret stores a hash and overrides enable password. Distractors: \"username only\" is wrong because username creates a user, not the enable secret. \"enable password\" is wrong because enable password is weaker and is overridden by the secret. \"service password-encryption only\" is wrong because service password-encryption does not create the secret."
  },
{
    "id": "k-044",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "How are ACL entries processed?",
    "choices": [
      "Top to bottom until the first match",
      "Bottom to top",
      "Randomly",
      "By alphabetical order"
    ],
    "answer": 0,
    "explain": "Correct: The first matching ACE wins. Distractors: \"Bottom to top\" is wrong because ACLs are not processed from the bottom. \"Randomly\" is wrong because Processing is ordered. \"By alphabetical order\" is wrong because Alphabetical order is not used."
  },
{
    "id": "k-045",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Port security requires which switchport mode?",
    "choices": [
      "Trunk mode only",
      "Dynamic auto only",
      "Routed mode",
      "Access mode"
    ],
    "answer": 3,
    "explain": "Correct: Port security is configured on access ports. Distractors: \"Trunk mode only\" is wrong because Trunk ports are not the normal port-security target on CCNA. \"Dynamic auto only\" is wrong because Dynamic auto is not the required mode. \"Routed mode\" is wrong because Routed mode is not an access port."
  },
{
    "id": "k-047",
    "domain": "security",
    "topic": "5.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which VPN type is used between two sites' gateways?",
    "choices": [
      "An EtherChannel",
      "Site-to-site",
      "Remote-access for one laptop",
      "A native VLAN"
    ],
    "answer": 1,
    "explain": "Correct: Site-to-site connects networks. Distractors: \"An EtherChannel\" is wrong because EtherChannel is link bundling. \"Remote-access for one laptop\" is wrong because Remote-access is for a user device. \"A native VLAN\" is wrong because A native VLAN is not a VPN."
  },
{
    "id": "k-048",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which wildcard mask matches the subnet 192.168.10.0/24?",
    "choices": [
      "0.0.0.255",
      "255.255.255.0",
      "0.0.0.0",
      "0.0.255.255"
    ],
    "answer": 0,
    "explain": "Correct: The wildcard is the inverse of the subnet mask. Distractors: \"255.255.255.0\" is wrong because 255.255.255.0 is the subnet mask, not the wildcard. \"0.0.0.0\" is wrong because 0.0.0.0 matches one host. \"0.0.255.255\" is wrong because 0.0.255.255 matches a /16."
  },
{
    "id": "k-049",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "DHCP snooping drops DHCP server messages on which ports by default?",
    "choices": [
      "Trusted ports",
      "The console",
      "The management SVI only",
      "Untrusted ports"
    ],
    "answer": 3,
    "explain": "Correct: Only trusted ports may send server messages. Distractors: \"Trusted ports\" is wrong because Trusted ports are allowed to receive server messages. \"The console\" is wrong because The console is not a DHCP data port. \"The management SVI only\" is wrong because The SVI is not the snooping trust boundary."
  },
{
    "id": "k-050",
    "domain": "security",
    "topic": "5.9",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which wireless method should replace WEP?",
    "choices": [
      "Open authentication",
      "WEP with a longer key only",
      "MAC filtering alone",
      "WPA2 or WPA3"
    ],
    "answer": 3,
    "explain": "Correct: WPA2 and WPA3 are the modern replacements. Distractors: \"Open authentication\" is wrong because Open authentication has no encryption. \"WEP with a longer key only\" is wrong because WEP remains broken even with a longer key. \"MAC filtering alone\" is wrong because MAC filtering is easily bypassed and is not encryption."
  },
{
    "id": "k-051",
    "domain": "security",
    "topic": "5.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does MFA require?",
    "choices": [
      "A higher MTU",
      "A lower OSPF cost",
      "More than one authentication factor",
      "A longer VLAN name"
    ],
    "answer": 2,
    "explain": "Correct: MFA combines factors such as a password and a token. Distractors: \"A higher MTU\" is wrong because MTU is packet size. \"A lower OSPF cost\" is wrong because OSPF cost is a metric. \"A longer VLAN name\" is wrong because A VLAN name is not a factor."
  },
{
    "id": "k-052",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An extended ACL should deny Telnet from 10.1.1.0/24 to host 10.2.2.8. Where should it be placed?",
    "choices": [
      "On the DHCP server",
      "Inbound on the interface closest to the source subnet",
      "Outbound on the destination only as the only correct choice",
      "On the VTY lines of every switch"
    ],
    "answer": 1,
    "explain": "Correct: Extended ACLs are placed close to the source. Distractors: \"On the DHCP server\" is wrong because The DHCP server is not the placement point. \"Outbound on the destination only as the only correct choice\" is wrong because Destination placement is the standard-ACL guideline. \"On the VTY lines of every switch\" is wrong because VTY ACLs protect management access, not this transit flow."
  },
{
    "id": "k-053",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "DAI needs DHCP snooping bindings for dynamic hosts. What does DAI inspect?",
    "choices": [
      "ARP packets",
      "OSPF hellos",
      "STP BPDUs",
      "DNS queries"
    ],
    "answer": 0,
    "explain": "Correct: Dynamic ARP Inspection checks ARP against the binding table. Distractors: \"OSPF hellos\" is wrong because OSPF hellos are not ARP. \"STP BPDUs\" is wrong because BPDUs are spanning tree. \"DNS queries\" is wrong because DNS is name resolution."
  },
{
    "id": "k-054",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why configure a login banner?",
    "choices": [
      "To encrypt SSH",
      "To elect the STP root",
      "To assign IP addresses",
      "To warn that access is restricted"
    ],
    "answer": 3,
    "explain": "Correct: A banner provides a legal or policy notice. Distractors: \"To encrypt SSH\" is wrong because SSH encryption comes from keys and SSH. \"To elect the STP root\" is wrong because STP election is unrelated. \"To assign IP addresses\" is wrong because Addressing is unrelated."
  },
{
    "id": "k-055",
    "domain": "security",
    "topic": "5.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "TACACS+ is often used for what on Cisco devices?",
    "choices": [
      "Assigning native VLANs",
      "Bundling EtherChannels",
      "Device administration AAA",
      "Replacing Ethernet"
    ],
    "answer": 2,
    "explain": "Correct: TACACS+ is commonly used for administrative AAA. Distractors: \"Assigning native VLANs\" is wrong because It does not assign VLANs. \"Bundling EtherChannels\" is wrong because It does not bundle links. \"Replacing Ethernet\" is wrong because It does not replace Ethernet."
  },
{
    "id": "k-056",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does the ACL keyword host 10.1.1.8 match?",
    "choices": [
      "The broadcast address only",
      "Only that one address",
      "The entire /24",
      "Any address"
    ],
    "answer": 1,
    "explain": "Correct: host is equivalent to wildcard 0.0.0.0. Distractors: \"The broadcast address only\" is wrong because host matches one unicast address. \"The entire /24\" is wrong because A /24 needs a wildcard such as 0.0.0.255. \"Any address\" is wrong because any matches every address."
  },
{
    "id": "k-057",
    "domain": "security",
    "topic": "5.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is a mitigation?",
    "choices": [
      "A control that reduces risk",
      "A new vulnerability",
      "An exploit",
      "A threat actor"
    ],
    "answer": 0,
    "explain": "Correct: Mitigation lowers the chance or impact of an attack. Distractors: \"A new vulnerability\" is wrong because A vulnerability is a weakness. \"An exploit\" is wrong because An exploit uses a weakness. \"A threat actor\" is wrong because A threat actor is the attacker."
  },
{
    "id": "k-058",
    "domain": "security",
    "topic": "5.10",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "When building a WPA2 PSK WLAN, what must the client and WLAN share?",
    "choices": [
      "The same OSPF router ID",
      "The same native VLAN on the Internet",
      "The same syslog facility",
      "The same pre-shared key"
    ],
    "answer": 3,
    "explain": "Correct: WPA2-Personal uses a matching pre-shared key. Distractors: \"The same OSPF router ID\" is wrong because OSPF IDs are unrelated. \"The same native VLAN on the Internet\" is wrong because The Internet native VLAN is unrelated. \"The same syslog facility\" is wrong because Syslog facility is unrelated."
  },
{
    "id": "k-059",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Sticky MAC learning on a port-security port does what?",
    "choices": [
      "Disables the port permanently on the first frame",
      "Changes the native VLAN",
      "Learns the MAC and adds it to the running configuration",
      "Deletes the VLAN"
    ],
    "answer": 2,
    "explain": "Correct: Sticky learning stores the learned MAC in the running config. Distractors: \"Disables the port permanently on the first frame\" is wrong because The first valid MAC is learned, not a permanent disable. \"Changes the native VLAN\" is wrong because The native VLAN stays. \"Deletes the VLAN\" is wrong because The VLAN stays."
  },
{
    "id": "k-060",
    "domain": "security",
    "topic": "5.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A site-to-site VPN protects traffic between which endpoints?",
    "choices": [
      "Only two switch access ports",
      "Only the console ports",
      "The two VPN gateways, on behalf of the local networks",
      "Only one laptop and a website"
    ],
    "answer": 2,
    "explain": "Correct: Site-to-site tunnels carry site networks between gateways. Distractors: \"Only two switch access ports\" is wrong because Access ports are not VPN gateways. \"Only the console ports\" is wrong because Console ports are local management. \"Only one laptop and a website\" is wrong because A laptop tunnel is remote access."
  },
{
    "id": "k-061",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An ACL is applied to an interface, but the ACL has no permit lines. What happens to transit traffic that the ACL filters?",
    "choices": [
      "It bypasses the empty ACL",
      "It is denied by the implicit deny",
      "It is permitted",
      "It is logged and forwarded"
    ],
    "answer": 1,
    "explain": "Correct: An empty or deny-only ACL drops unmatched traffic. Distractors: \"It bypasses the empty ACL\" is wrong because An applied ACL is not bypassed. \"It is permitted\" is wrong because There is no implicit permit. \"It is logged and forwarded\" is wrong because Logging does not create a permit."
  },
{
    "id": "k-062",
    "domain": "security",
    "topic": "5.7",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. How many MAC addresses are allowed?",
    "exhibit": "Port Security : Enabled\nMaximum MAC Addresses : 2\nViolation Mode : Shutdown",
    "choices": [
      "1",
      "2",
      "3",
      "Unlimited"
    ],
    "answer": 1,
    "explain": "Correct: The maximum is 2. Distractors: \"1\" is wrong because The exhibit says 2, not 1. \"3\" is wrong because The exhibit says 2, not 3. \"Unlimited\" is wrong because A maximum is configured, so it is not unlimited."
  },
{
    "id": "k-063",
    "domain": "security",
    "topic": "5.6",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two ACL facts are true? Choose two.",
    "choices": [
      "The first match wins",
      "An implicit deny ends the list",
      "Standard ACLs match destination ports",
      "Later matches override the first match"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: First match wins, and unmatched packets are denied. Distractors: \"Standard ACLs match destination ports\" is wrong because Standard ACLs match source addresses only. \"Later matches override the first match\" is wrong because Later lines are not reached after a match."
  },
{
    "id": "k-073",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which password is stored with a stronger hash by default?",
    "choices": [
      "line console password",
      "vty password",
      "enable secret",
      "enable password"
    ],
    "answer": 2,
    "explain": "Correct: enable secret uses a hash and overrides enable password. Distractors: \"line console password\" is wrong because a console password is not the privileged secret \"vty password\" is wrong because a vty password is not the privileged secret \"enable password\" is wrong because enable password is weaker"
  },
{
    "id": "k-074",
    "domain": "security",
    "topic": "5.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What makes a password stronger?",
    "choices": [
      "Using the word cisco",
      "Length and a mix of character types",
      "Using the hostname",
      "Using the VLAN number"
    ],
    "answer": 1,
    "explain": "Correct: Longer, less predictable passwords are stronger. Distractors: \"Using the word cisco\" is wrong because cisco is a well-known weak password \"Using the hostname\" is wrong because the hostname is easy to guess \"Using the VLAN number\" is wrong because a VLAN number is easy to guess"
  },
{
    "id": "k-075",
    "domain": "security",
    "topic": "5.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a remote-access VPN protect?",
    "choices": [
      "Traffic from a user device to the VPN gateway",
      "Only traffic between two switch access ports",
      "Only console sessions",
      "Only CDP advertisements"
    ],
    "answer": 0,
    "explain": "Correct: Remote access connects one user device. Distractors: \"Only traffic between two switch access ports\" is wrong because access ports are not the VPN endpoints \"Only console sessions\" is wrong because console sessions are local \"Only CDP advertisements\" is wrong because CDP is not a VPN"
  },
{
    "id": "k-076",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which ACL type matches only the source address?",
    "choices": [
      "Extended ACL",
      "Named MAC ACL only",
      "VLAN ACL only",
      "Standard ACL"
    ],
    "answer": 3,
    "explain": "Correct: Standard ACLs match source addresses. Distractors: \"Extended ACL\" is wrong because extended ACLs can match protocol, source, destination, and ports \"Named MAC ACL only\" is wrong because a MAC ACL matches Layer 2 addresses, not only the IPv4 source \"VLAN ACL only\" is wrong because a VLAN ACL filters VLAN traffic and is not a standard IPv4 ACL"
  },
{
    "id": "k-078",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "An extended ACL permits TCP to port 443 and then denies IP any any. A ping arrives. What happens?",
    "choices": [
      "The ping becomes HTTPS",
      "The ping is denied",
      "The ping is permitted",
      "The ping skips the ACL"
    ],
    "answer": 1,
    "explain": "Correct: ICMP does not match the TCP 443 permit, so the deny matches. Distractors: \"The ping becomes HTTPS\" is wrong because the ACL does not rewrite the protocol \"The ping is permitted\" is wrong because the permit is only for TCP 443 \"The ping skips the ACL\" is wrong because an applied ACL is not skipped"
  },
{
    "id": "k-079",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the default port-security violation mode?",
    "choices": [
      "Shutdown",
      "Restrict",
      "Protect",
      "Monitor"
    ],
    "answer": 0,
    "explain": "Correct: The default violation mode is shutdown. Distractors: \"Restrict\" is wrong because restrict is an optional mode that drops and logs \"Protect\" is wrong because protect is an optional mode that drops silently \"Monitor\" is wrong because monitor is not the default violation mode"
  },
{
    "id": "k-081",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "DAI drops an ARP reply. What is the most likely reason on a dynamic port?",
    "choices": [
      "OSPF is disabled",
      "The native VLAN name is short",
      "NTP is unsynchronized",
      "The ARP packet does not match a DHCP snooping binding"
    ],
    "answer": 3,
    "explain": "Correct: DAI checks ARP against the binding table. Distractors: \"OSPF is disabled\" is wrong because OSPF does not validate ARP \"The native VLAN name is short\" is wrong because VLAN names do not validate ARP \"NTP is unsynchronized\" is wrong because NTP does not validate ARP"
  },
{
    "id": "k-082",
    "domain": "security",
    "topic": "5.8",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does authentication answer?",
    "choices": [
      "What did you do?",
      "Which VLAN is native?",
      "Who are you?",
      "What may you do?"
    ],
    "answer": 2,
    "explain": "Correct: Authentication verifies identity. Distractors: \"What did you do?\" is wrong because the activity record is accounting \"Which VLAN is native?\" is wrong because the native VLAN is unrelated \"What may you do?\" is wrong because permission is authorization"
  },
{
    "id": "k-083",
    "domain": "security",
    "topic": "5.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "RADIUS is commonly used for what?",
    "choices": [
      "Electing the STP root",
      "Network access AAA",
      "Replacing Ethernet",
      "Bundling EtherChannels"
    ],
    "answer": 1,
    "explain": "Correct: RADIUS is an AAA protocol for network access. Distractors: \"Electing the STP root\" is wrong because it does not elect the STP root \"Replacing Ethernet\" is wrong because it does not replace Ethernet \"Bundling EtherChannels\" is wrong because it does not bundle links"
  },
{
    "id": "k-084",
    "domain": "security",
    "topic": "5.9",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which wireless security method is stronger than WPA2-Personal?",
    "choices": [
      "WPA3",
      "WEP",
      "Open authentication",
      "MAC filtering alone"
    ],
    "answer": 0,
    "explain": "Correct: WPA3 improves on WPA2. Distractors: \"WEP\" is wrong because WEP is broken \"Open authentication\" is wrong because open authentication has no encryption \"MAC filtering alone\" is wrong because MAC filtering is not encryption"
  },
{
    "id": "k-085",
    "domain": "security",
    "topic": "5.10",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "WPA2-PSK requires what on the client?",
    "choices": [
      "The switch enable secret",
      "The OSPF router ID",
      "The native VLAN number",
      "The same pre-shared key configured on the WLAN"
    ],
    "answer": 3,
    "explain": "Correct: The client must use the WLAN pre-shared key. Distractors: \"The switch enable secret\" is wrong because the enable secret is a device password \"The OSPF router ID\" is wrong because the router ID is an OSPF value \"The native VLAN number\" is wrong because the native VLAN is not the WPA2 key"
  },
{
    "id": "k-086",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does the ACL keyword any match?",
    "choices": [
      "One subnet only",
      "No addresses",
      "Every address",
      "One host"
    ],
    "answer": 2,
    "explain": "Correct: any matches any source or destination address. Distractors: \"One subnet only\" is wrong because a subnet needs an address and wildcard \"No addresses\" is wrong because any is not an empty match \"One host\" is wrong because host matches one address"
  },
{
    "id": "k-087",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "service password-encryption is configured. What does it do?",
    "choices": [
      "It disables Telnet",
      "It obscures plaintext passwords in the configuration",
      "It replaces enable secret",
      "It encrypts user data on the wire"
    ],
    "answer": 1,
    "explain": "Correct: The service encrypts passwords in the config with a weak reversible cipher. It is not a substitute for enable secret. Distractors: \"It disables Telnet\" is wrong because Telnet is controlled by transport input \"It replaces enable secret\" is wrong because enable secret remains the stronger privileged secret \"It encrypts user data on the wire\" is wrong because data-plane encryption is separate"
  },
{
    "id": "k-088",
    "domain": "security",
    "topic": "5.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "IPsec protects traffic by providing which services?",
    "choices": [
      "Confidentiality, integrity, and authentication of the protected packets",
      "VLAN tagging",
      "MAC learning",
      "STP root election"
    ],
    "answer": 0,
    "explain": "Correct: IPsec can encrypt and authenticate packets. Distractors: \"VLAN tagging\" is wrong because VLAN tags are Layer 2 \"MAC learning\" is wrong because MAC learning is switching \"STP root election\" is wrong because STP is switching"
  },
{
    "id": "k-089",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Port security maximum is 1 and a second MAC arrives in shutdown mode. What happens?",
    "choices": [
      "The second MAC is always allowed",
      "The VLAN is deleted",
      "OSPF restarts",
      "The port goes err-disabled"
    ],
    "answer": 3,
    "explain": "Correct: A shutdown violation err-disables the port. Distractors: \"The second MAC is always allowed\" is wrong because the maximum is 1 \"The VLAN is deleted\" is wrong because the VLAN stays \"OSPF restarts\" is wrong because OSPF is unrelated"
  },
{
    "id": "k-090",
    "domain": "security",
    "topic": "5.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A phishing email tricks a user into revealing a password. Which term fits the email?",
    "choices": [
      "A routing loop",
      "A native VLAN mismatch",
      "An MTU mismatch",
      "Social engineering"
    ],
    "answer": 3,
    "explain": "Correct: Phishing is social engineering. Distractors: \"A routing loop\" is wrong because a routing loop is a forwarding problem \"A native VLAN mismatch\" is wrong because native VLAN mismatch is a trunk problem \"An MTU mismatch\" is wrong because MTU mismatch is a packet-size problem"
  },
{
    "id": "k-091",
    "domain": "security",
    "topic": "5.7",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two settings are part of DHCP snooping? Choose two.",
    "choices": [
      "Enable snooping globally",
      "Trust the uplink toward the DHCP server",
      "Set the native VLAN to 99",
      "Enable PortFast on the uplink"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Snooping must be enabled, and the server path must be trusted. Distractors: \"Set the native VLAN to 99\" is wrong because Native VLAN is unrelated. \"Enable PortFast on the uplink\" is wrong because PortFast is an STP edge feature."
  },
{
    "id": "k-092",
    "domain": "security",
    "topic": "5.7",
    "kind": "order",
    "difficulty": "hard",
    "prompt": "Order a basic port-security recovery after a shutdown violation.",
    "orderItems": [
      "Fix the cause of the violation",
      "Shut down the interface",
      "Bring the interface back up",
      "Confirm the port is no longer err-disabled"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: Fix the cause of the violation \u2192 Shut down the interface \u2192 Bring the interface back up \u2192 Confirm the port is no longer err-disabled. The violation cause must be fixed, then the port is bounced and verified. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "k-093",
    "domain": "security",
    "topic": "5.6",
    "kind": "match",
    "difficulty": "hard",
    "prompt": "Match each ACL wildcard to the addresses it matches.",
    "matchLeft": [
      "0.0.0.0",
      "0.0.0.255",
      "255.255.255.255"
    ],
    "matchRight": [
      "Any address",
      "One host",
      "A /24 range"
    ],
    "matchAnswer": [
      1,
      2,
      0
    ],
    "explain": "0.0.0.0 matches one host, 0.0.0.255 matches a /24, and 255.255.255.255 matches any."
  },
{
    "id": "k-095",
    "domain": "security",
    "topic": "5.6",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Which entry matches first for host 10.1.1.8?",
    "exhibit": "Standard IP access list 10\n    10 deny any\n    20 permit 10.1.1.8",
    "choices": [
      "deny any",
      "permit 10.1.1.8",
      "implicit permit",
      "the last line only"
    ],
    "answer": 0,
    "explain": "Correct: ACL 10 is processed top to bottom, so deny any matches first. Distractors: \"permit 10.1.1.8\" is wrong because the permit is below the deny and is never reached \"implicit permit\" is wrong because there is no implicit permit \"the last line only\" is wrong because the last line is not reached after the first match"
  },
{
    "id": "k-100",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which numbered range is reserved for standard ACLs?",
    "choices": [
      "100-199",
      "200-299",
      "2700-2799",
      "1-99 and 1300-1999"
    ],
    "answer": 3,
    "explain": "Correct: Standard IPv4 ACLs use 1-99 and 1300-1999. Distractors: \"100-199\" is wrong because 100-199 and 2000-2699 are extended \"200-299\" is wrong because 200-299 is not the standard range \"2700-2799\" is wrong because 2700-2799 is not the standard range"
  },
{
    "id": "k-101",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which numbered range is reserved for extended ACLs?",
    "choices": [
      "1300-1399",
      "10-20",
      "100-199 and 2000-2699",
      "1-99"
    ],
    "answer": 2,
    "explain": "Correct: Extended IPv4 ACLs use 100-199 and 2000-2699. Distractors: \"1300-1399\" is wrong because 1300-1399 is standard \"10-20\" is wrong because 10-20 is inside the standard range \"1-99\" is wrong because 1-99 is standard"
  },
{
    "id": "k-102",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command requires a password on the console?",
    "choices": [
      "ip domain-name",
      "login",
      "enable secret",
      "transport input ssh"
    ],
    "answer": 1,
    "explain": "Correct: login makes the console check the line password. Distractors: \"ip domain-name\" is wrong because domain name is used for SSH keys \"enable secret\" is wrong because enable secret protects privileged mode \"transport input ssh\" is wrong because transport input ssh applies to VTY"
  },
{
    "id": "k-103",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which violation mode drops offending traffic and sends a log message without err-disabling the port?",
    "choices": [
      "Restrict",
      "Shutdown",
      "Protect",
      "None"
    ],
    "answer": 0,
    "explain": "Correct: Restrict drops and logs. Distractors: \"Shutdown\" is wrong because shutdown err-disables the port \"Protect\" is wrong because protect drops without logging \"None\" is wrong because a mode must be chosen"
  },
{
    "id": "k-104",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which violation mode drops offending traffic and does not log or err-disable?",
    "choices": [
      "Restrict",
      "Shutdown",
      "Errdisable recovery",
      "Protect"
    ],
    "answer": 3,
    "explain": "Correct: Protect drops silently. Distractors: \"Restrict\" is wrong because restrict logs \"Shutdown\" is wrong because shutdown err-disables \"Errdisable recovery\" is wrong because recovery is not a violation mode"
  },
{
    "id": "k-105",
    "domain": "security",
    "topic": "5.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is multifactor authentication?",
    "choices": [
      "A second VLAN",
      "A lower MTU",
      "Authentication that uses more than one factor",
      "A longer hostname"
    ],
    "answer": 2,
    "explain": "Correct: MFA combines factors such as something you know and something you have. Distractors: \"A second VLAN\" is wrong because a second VLAN is not authentication \"A lower MTU\" is wrong because MTU is packet size \"A longer hostname\" is wrong because hostname length is not a factor"
  },
{
    "id": "k-106",
    "domain": "security",
    "topic": "5.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "TACACS+ separates authentication and authorization, and it encrypts what?",
    "choices": [
      "Nothing",
      "The entire packet body",
      "Only the password",
      "Only the username"
    ],
    "answer": 1,
    "explain": "Correct: TACACS+ encrypts the full body. Distractors: \"Nothing\" is wrong because TACACS+ does encrypt \"Only the password\" is wrong because RADIUS encrypts only the password \"Only the username\" is wrong because the username is not the only protected field"
  },
{
    "id": "k-108",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A named ACL is preferred when what is needed?",
    "choices": [
      "A different implicit deny",
      "Bottom-up processing",
      "Matching only MAC addresses",
      "Easier editing and descriptive names"
    ],
    "answer": 3,
    "explain": "Correct: Named ACLs are easier to read and edit. Processing rules stay the same. Distractors: \"A different implicit deny\" is wrong because named ACLs still end with implicit deny \"Bottom-up processing\" is wrong because they are still top-down \"Matching only MAC addresses\" is wrong because named IP ACLs match IP fields"
  },
{
    "id": "k-109",
    "domain": "security",
    "topic": "5.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the difference between a threat and a vulnerability?",
    "choices": [
      "A vulnerability is the attacker",
      "A threat is a patch",
      "A threat is a potential danger; a vulnerability is a weakness",
      "They are the same thing"
    ],
    "answer": 2,
    "explain": "Correct: Threats can exploit vulnerabilities. Distractors: \"A vulnerability is the attacker\" is wrong because the attacker is a threat actor \"A threat is a patch\" is wrong because a patch is a mitigation \"They are the same thing\" is wrong because the terms are distinct"
  },
{
    "id": "k-110",
    "domain": "security",
    "topic": "5.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does a site-to-site VPN usually protect?",
    "choices": [
      "Only the console",
      "Only CDP",
      "Traffic between two networks",
      "Only one laptop"
    ],
    "answer": 2,
    "explain": "Correct: Site-to-site connects networks. Distractors: \"Only the console\" is wrong because console is local \"Only CDP\" is wrong because CDP is discovery \"Only one laptop\" is wrong because one laptop is remote access"
  },
{
    "id": "k-111",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Port security is configured on which ports?",
    "choices": [
      "Loopbacks",
      "Access ports",
      "Routed ports",
      "SVIs"
    ],
    "answer": 1,
    "explain": "Correct: Port security applies to access switchports. Distractors: \"Loopbacks\" is wrong because loopbacks are virtual \"Routed ports\" is wrong because routed ports are Layer 3 \"SVIs\" is wrong because SVIs are VLAN interfaces"
  },
{
    "id": "k-112",
    "domain": "security",
    "topic": "5.10",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A WPA2 PSK WLAN fails for one client. The SSID is visible. What should you check first?",
    "choices": [
      "That the client uses the same pre-shared key",
      "The OSPF area",
      "The native VLAN name on a distant router",
      "The syslog facility"
    ],
    "answer": 0,
    "explain": "Correct: A key mismatch prevents association even when the SSID is visible. Distractors: \"The OSPF area\" is wrong because OSPF is unrelated \"The native VLAN name on a distant router\" is wrong because a distant native VLAN name is unrelated \"The syslog facility\" is wrong because syslog facility is unrelated"
  },
{
    "id": "k-113",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does an ACL remark do?",
    "choices": [
      "Permits all traffic",
      "Changes the processing order",
      "Disables the ACL",
      "Adds a comment to the ACL"
    ],
    "answer": 3,
    "explain": "Correct: A remark is documentation. Distractors: \"Permits all traffic\" is wrong because remarks do not permit traffic \"Changes the processing order\" is wrong because order stays top to bottom \"Disables the ACL\" is wrong because the ACL stays active"
  },
{
    "id": "k-114",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "login local is set on VTY lines, but no username exists. What happens?",
    "choices": [
      "The hostname changes",
      "The native VLAN changes",
      "Local login fails because there is no user to authenticate",
      "The enable secret is ignored"
    ],
    "answer": 2,
    "explain": "Correct: login local needs a local username. Distractors: \"The hostname changes\" is wrong because hostname stays \"The native VLAN changes\" is wrong because VLAN stays \"The enable secret is ignored\" is wrong because enable secret is separate"
  },
{
    "id": "k-115",
    "domain": "security",
    "topic": "5.8",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two functions are part of AAA? Choose two.",
    "choices": [
      "Authentication",
      "Accounting",
      "Address translation",
      "VLAN tagging"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: AAA is authentication, authorization, and accounting. Distractors: \"Address translation\" is wrong because NAT translates addresses. \"VLAN tagging\" is wrong because VLAN tagging is Layer 2."
  },
{
    "id": "k-116",
    "domain": "security",
    "topic": "5.6",
    "kind": "order",
    "difficulty": "medium",
    "prompt": "Order extended ACL placement and verification.",
    "orderItems": [
      "Write the ACL with the specific permit first",
      "Apply it inbound near the source",
      "Verify with show access-lists and a traffic test"
    ],
    "orderAnswer": [
      0,
      1,
      2
    ],
    "explain": "Correct order: Write the ACL with the specific permit first \u2192 Apply it inbound near the source \u2192 Verify with show access-lists and a traffic test. The ACL is built, applied in the correct direction, and then verified. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "k-117",
    "domain": "security",
    "topic": "5.7",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each violation mode to its behavior.",
    "matchLeft": [
      "Shutdown",
      "Restrict",
      "Protect"
    ],
    "matchRight": [
      "Drop and log",
      "Drop silently",
      "Err-disable the port"
    ],
    "matchAnswer": [
      2,
      0,
      1
    ],
    "explain": "Shutdown err-disables, restrict drops and logs, and protect drops silently."
  },
{
    "id": "k-118",
    "domain": "security",
    "topic": "5.7",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. How many secure MAC addresses are allowed?",
    "exhibit": "Port Security : Enabled\nPort Status : Secure-shutdown\nViolation Mode : Shutdown\nMaximum MAC Addresses : 1\nTotal MAC Addresses : 1",
    "choices": [
      "1",
      "2",
      "3",
      "Unlimited"
    ],
    "answer": 0,
    "explain": "Correct: The maximum is 1, and the port is in secure-shutdown. Distractors: \"2\" is wrong because the exhibit says 1, not 2 \"3\" is wrong because the exhibit says 1, not 3 \"Unlimited\" is wrong because a maximum is configured"
  },
{
    "id": "k-119",
    "domain": "security",
    "topic": "5.6",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which traffic is permitted?",
    "exhibit": "Extended IP access list WEB\n    10 permit tcp 192.168.10.0 0.0.0.255 any eq 443\n    20 deny ip any any",
    "choices": [
      "HTTPS from 192.168.10.0/24",
      "All IP traffic",
      "Telnet from any source",
      "ICMP from any source"
    ],
    "answer": 0,
    "explain": "Correct: The permit matches TCP port 443 from 192.168.10.0/24. Everything else hits the deny. Distractors: \"All IP traffic\" is wrong because the deny stops other IP traffic \"Telnet from any source\" is wrong because Telnet is TCP 23 and is not permitted \"ICMP from any source\" is wrong because ICMP is not permitted"
  },
{
    "id": "k-121",
    "domain": "security",
    "topic": "5.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command enables port security on an access port?",
    "choices": [
      "switchport port-security",
      "ip dhcp snooping",
      "ip arp inspection vlan 10",
      "switchport mode trunk"
    ],
    "answer": 0,
    "explain": "Correct: Port security is enabled with switchport port-security. Distractors: \"ip dhcp snooping\" is wrong because snooping is a separate feature \"ip arp inspection vlan 10\" is wrong because DAI is a separate feature \"switchport mode trunk\" is wrong because trunk mode is not the port-security mode"
  },
{
    "id": "k-122",
    "domain": "security",
    "topic": "5.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command sets the privileged-mode secret to C1sco123!?",
    "choices": [
      "enable password C1sco123!",
      "username C1sco123!",
      "banner motd C1sco123!",
      "enable secret C1sco123!"
    ],
    "answer": 3,
    "explain": "Correct: enable secret sets the privileged secret. Distractors: \"enable password C1sco123!\" is wrong because enable password is the weaker command \"username C1sco123!\" is wrong because username creates a user \"banner motd C1sco123!\" is wrong because banner sets a message"
  },
{
    "id": "k-123",
    "domain": "security",
    "topic": "5.8",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does accounting record?",
    "choices": [
      "What the user may do",
      "Which VLAN is native",
      "What the user did",
      "Who the user is"
    ],
    "answer": 2,
    "explain": "Correct: Accounting records activity. Distractors: \"What the user may do\" is wrong because permission is authorization \"Which VLAN is native\" is wrong because native VLAN is unrelated \"Who the user is\" is wrong because identity is authentication"
  },
{
    "id": "k-124",
    "domain": "security",
    "topic": "5.9",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "WPA3-Personal uses which handshake improvement over WPA2-Personal?",
    "choices": [
      "TKIP only",
      "SAE",
      "WEP keys",
      "Open authentication"
    ],
    "answer": 1,
    "explain": "Correct: WPA3-Personal uses Simultaneous Authentication of Equals. Distractors: \"TKIP only\" is wrong because TKIP is an older WPA method \"WEP keys\" is wrong because WEP is obsolete \"Open authentication\" is wrong because open authentication has no encryption"
  },
{
    "id": "k-125",
    "domain": "security",
    "topic": "5.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "An ACL is applied outbound on an interface. Which traffic does it filter?",
    "choices": [
      "Traffic leaving the router through that interface",
      "Traffic entering the router on that interface",
      "Traffic on every interface",
      "Only console traffic"
    ],
    "answer": 0,
    "explain": "Correct: Outbound means leaving the router. Distractors: \"Traffic entering the router on that interface\" is wrong because inbound filters arriving traffic \"Traffic on every interface\" is wrong because the ACL is tied to one interface and direction \"Only console traffic\" is wrong because console traffic is not the outbound data path"
  },
{
    "id": "k-126",
    "domain": "security",
    "topic": "5.3",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which command created the stronger privileged secret?",
    "exhibit": "enable secret 9 $9$abc\nenable password 7 0822455D0A16",
    "choices": [
      "enable secret",
      "enable password",
      "service password-encryption",
      "login"
    ],
    "answer": 0,
    "explain": "Correct: enable secret is the stronger privileged secret and overrides enable password. Distractors: \"enable password\" is wrong because enable password is weaker \"service password-encryption\" is wrong because service password-encryption only obscures plaintext passwords \"login\" is wrong because login enables line authentication"
  },
{
    "id": "s-001",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which NAT term is the public address that represents an inside host?",
    "choices": [
      "Inside local",
      "Outside local",
      "Outside global only as a VLAN name",
      "Inside global"
    ],
    "answer": 3,
    "explain": "Correct: Inside global is the translated public address of the inside host. Distractors: \"Inside local\" is wrong because inside local is the original private address \"Outside local\" is wrong because outside local is how the outside host appears to the inside \"Outside global only as a VLAN name\" is wrong because outside global is the real address of the outside host"
  },
{
    "id": "s-002",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "PAT lets many inside hosts share one public address. What distinguishes the sessions?",
    "choices": [
      "OSPF process IDs",
      "Native VLAN IDs",
      "Port numbers",
      "VLAN names"
    ],
    "answer": 2,
    "explain": "Correct: PAT, or NAT overload, uses unique ports. Distractors: \"OSPF process IDs\" is wrong because OSPF process IDs are local routing identifiers \"Native VLAN IDs\" is wrong because native VLAN IDs are trunk settings \"VLAN names\" is wrong because VLAN names do not distinguish NAT sessions"
  },
{
    "id": "s-003",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Static NAT maps 192.168.10.10 to 203.0.113.10. Which command does that?",
    "choices": [
      "ip route 192.168.10.10 255.255.255.255 203.0.113.10",
      "ip nat inside source static 192.168.10.10 203.0.113.10",
      "ip nat inside source list 1 interface gi0/1 overload",
      "ip nat pool PUBLIC 192.168.10.10 192.168.10.10"
    ],
    "answer": 1,
    "explain": "Correct: Static NAT is a one-to-one inside source mapping. Distractors: \"ip route 192.168.10.10 255.255.255.255 203.0.113.10\" is wrong because a static route does not translate addresses \"ip nat inside source list 1 interface gi0/1 overload\" is wrong because that command is PAT overload \"ip nat pool PUBLIC 192.168.10.10 192.168.10.10\" is wrong because a pool defines addresses but does not by itself create the static mapping"
  },
{
    "id": "s-004",
    "domain": "services",
    "topic": "4.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command points a router at NTP server 192.0.2.10?",
    "choices": [
      "ntp server 192.0.2.10",
      "ntp master",
      "clock timezone only",
      "sntp disable"
    ],
    "answer": 0,
    "explain": "Correct: ntp server sets the NTP peer or server address. Distractors: \"ntp master\" is wrong because ntp master makes the local device a time source \"clock timezone only\" is wrong because a timezone does not select the NTP server \"sntp disable\" is wrong because that is not the IOS client command"
  },
{
    "id": "s-005",
    "domain": "services",
    "topic": "4.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "show ntp status says the clock is synchronized, stratum 3. What does stratum 3 mean?",
    "choices": [
      "The clock is unsynchronized",
      "NTP is disabled",
      "The device is the root time source",
      "The device is three NTP hops from the reference clock"
    ],
    "answer": 3,
    "explain": "Correct: Stratum counts hops from the reference. Stratum 3 is synchronized and not the root. Distractors: \"The clock is unsynchronized\" is wrong because unsynchronized clocks do not report a normal synchronized stratum \"NTP is disabled\" is wrong because the status line says synchronized \"The device is the root time source\" is wrong because the root reference is stratum 1, or stratum 0 for the clock itself"
  },
{
    "id": "s-006",
    "domain": "services",
    "topic": "4.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which protocol assigns an IP address, mask, gateway, and DNS server to a client?",
    "choices": [
      "NTP",
      "SNMP",
      "DHCP",
      "DNS"
    ],
    "answer": 2,
    "explain": "Correct: DHCP leases addressing parameters to clients. Distractors: \"NTP\" is wrong because NTP synchronizes time \"SNMP\" is wrong because SNMP manages devices \"DNS\" is wrong because DNS resolves names"
  },
{
    "id": "s-007",
    "domain": "services",
    "topic": "4.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which DNS record maps a hostname to an IPv4 address?",
    "choices": [
      "PTR only for IPv4 hosts",
      "A",
      "AAAA",
      "MX"
    ],
    "answer": 1,
    "explain": "Correct: An A record is an IPv4 host mapping. Distractors: \"PTR only for IPv4 hosts\" is wrong because PTR maps an address back to a name \"AAAA\" is wrong because AAAA maps to IPv6 \"MX\" is wrong because MX identifies a mail exchanger"
  },
{
    "id": "s-008",
    "domain": "services",
    "topic": "4.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which SNMP message is sent by the agent without a poll?",
    "choices": [
      "Trap",
      "Get",
      "GetNext",
      "Set"
    ],
    "answer": 0,
    "explain": "Correct: A trap is an unsolicited agent notification. Distractors: \"Get\" is wrong because Get is a manager poll \"GetNext\" is wrong because GetNext walks the next object \"Set\" is wrong because Set changes a value"
  },
{
    "id": "s-009",
    "domain": "services",
    "topic": "4.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Why is SNMPv3 preferred over SNMPv2c?",
    "choices": [
      "SNMPv3 uses community strings only",
      "SNMPv3 disables all traps",
      "SNMPv3 replaces syslog",
      "SNMPv3 can authenticate and encrypt"
    ],
    "answer": 3,
    "explain": "Correct: SNMPv3 adds authentication and optional encryption. Distractors: \"SNMPv3 uses community strings only\" is wrong because community strings are the SNMPv1/v2c model \"SNMPv3 disables all traps\" is wrong because SNMPv3 still supports notifications \"SNMPv3 replaces syslog\" is wrong because syslog is a separate logging service"
  },
{
    "id": "s-010",
    "domain": "services",
    "topic": "4.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which syslog severity number is debugging?",
    "choices": [
      "0",
      "3",
      "5",
      "7"
    ],
    "answer": 3,
    "explain": "Correct: Debugging is level 7. Emergency is 0. Distractors: \"0\" is wrong because 0 is emergency \"3\" is wrong because 3 is error \"5\" is wrong because 5 is notification"
  },
{
    "id": "s-011",
    "domain": "services",
    "topic": "4.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "In %LINK-3-UPDOWN, what does the 3 mean?",
    "choices": [
      "The interface number",
      "The VLAN ID",
      "Severity error",
      "Facility LINK"
    ],
    "answer": 2,
    "explain": "Correct: The middle field is the severity. 3 is error. Distractors: \"The interface number\" is wrong because the interface is named later in the message \"The VLAN ID\" is wrong because the VLAN is not the severity field \"Facility LINK\" is wrong because LINK is the facility"
  },
{
    "id": "s-012",
    "domain": "services",
    "topic": "4.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A client broadcasts DHCP Discover on a remote subnet. What must the local router interface have?",
    "choices": [
      "PortFast",
      "ip helper-address pointing at the DHCP server",
      "A standard ACL only",
      "NAT overload only"
    ],
    "answer": 1,
    "explain": "Correct: The helper relays the broadcast to the server as a unicast. Distractors: \"PortFast\" is wrong because PortFast is an STP edge feature \"A standard ACL only\" is wrong because an ACL does not relay DHCP \"NAT overload only\" is wrong because NAT does not replace DHCP relay"
  },
{
    "id": "s-014",
    "domain": "services",
    "topic": "4.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which QoS action buffers excess traffic and sends it later?",
    "choices": [
      "Policing",
      "Classification only",
      "Marking only",
      "Shaping"
    ],
    "answer": 3,
    "explain": "Correct: Shaping queues excess traffic. Policing drops or remarks it. Distractors: \"Policing\" is wrong because policing drops or remarks rather than buffering for later \"Classification only\" is wrong because classification identifies traffic \"Marking only\" is wrong because marking writes DSCP or CoS"
  },
{
    "id": "s-015",
    "domain": "services",
    "topic": "4.7",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which marking is used in the Layer 3 IP header?",
    "choices": [
      "802.1Q VLAN ID",
      "TCP window",
      "DSCP",
      "CoS"
    ],
    "answer": 2,
    "explain": "Correct: DSCP is the Layer 3 QoS marking. CoS is the Layer 2 802.1p marking. Distractors: \"802.1Q VLAN ID\" is wrong because the VLAN ID identifies a VLAN, not a QoS class by itself \"TCP window\" is wrong because the TCP window controls flow, not QoS marking \"CoS\" is wrong because CoS is a Layer 2 marking"
  },
{
    "id": "s-016",
    "domain": "services",
    "topic": "4.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which two items must exist before SSH can be enabled, and which command creates the keys?",
    "choices": [
      "A trunk, then a native VLAN",
      "A domain name, then crypto key generate rsa",
      "OSPF, then a voice VLAN",
      "NAT, then PortFast"
    ],
    "answer": 1,
    "explain": "Correct: RSA keys need a hostname and domain name. Distractors: \"A trunk, then a native VLAN\" is wrong because trunk settings do not generate RSA keys \"OSPF, then a voice VLAN\" is wrong because OSPF and voice VLANs are unrelated to SSH keys \"NAT, then PortFast\" is wrong because NAT and PortFast do not create SSH keys"
  },
{
    "id": "s-017",
    "domain": "services",
    "topic": "4.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Which VTY commands require local usernames and allow only SSH?",
    "choices": [
      "login local and transport input ssh",
      "login and transport input telnet",
      "no login and transport input all",
      "password only with no transport change"
    ],
    "answer": 0,
    "explain": "Correct: login local uses the local user database, and transport input ssh blocks Telnet. Distractors: \"login and transport input telnet\" is wrong because Telnet is the cleartext protocol SSH replaces \"no login and transport input all\" is wrong because no login leaves the lines open \"password only with no transport change\" is wrong because a line password alone does not restrict transport to SSH"
  },
{
    "id": "s-018",
    "domain": "services",
    "topic": "4.9",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which protocol is commonly used to copy an IOS image with no authentication?",
    "choices": [
      "SFTP",
      "SCP",
      "HTTPS with certificates",
      "TFTP"
    ],
    "answer": 3,
    "explain": "Correct: Classic TFTP has no authentication. SFTP and SCP are secure. Distractors: \"SFTP\" is wrong because SFTP is SSH file transfer \"SCP\" is wrong because SCP is secure copy \"HTTPS with certificates\" is wrong because HTTPS is not the classic unauthenticated image protocol"
  },
{
    "id": "s-019",
    "domain": "services",
    "topic": "4.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A DHCP pool must hand out a gateway. Which pool command sets it?",
    "choices": [
      "network only",
      "ip helper-address",
      "default-router",
      "dns-server"
    ],
    "answer": 2,
    "explain": "Correct: default-router sets the client gateway in the DHCP pool. Distractors: \"network only\" is wrong because network sets the pool subnet \"ip helper-address\" is wrong because helper-address is a relay command on an interface \"dns-server\" is wrong because dns-server sets DNS"
  },
{
    "id": "s-020",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Inside and outside NAT roles are reversed. What is the usual result?",
    "choices": [
      "The native VLAN changes",
      "STP disables PortFast",
      "Translation does not occur for the intended inside-to-outside flow",
      "OSPF elects a new DR"
    ],
    "answer": 2,
    "explain": "Correct: NAT translates only when the packet crosses correctly marked inside and outside interfaces. Distractors: \"The native VLAN changes\" is wrong because NAT roles do not change the native VLAN \"STP disables PortFast\" is wrong because NAT roles do not control PortFast \"OSPF elects a new DR\" is wrong because NAT roles do not elect the OSPF DR"
  },
{
    "id": "s-021",
    "domain": "services",
    "topic": "4.1",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two commands mark NAT roles on interfaces? Choose two.",
    "choices": [
      "ip nat inside",
      "ip nat outside",
      "switchport mode trunk",
      "standby 1 ip"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: NAT needs inside and outside interface roles. Distractors: \"switchport mode trunk\" is wrong because trunk mode is a switchport setting \"standby 1 ip\" is wrong because standby configures HSRP"
  },
{
    "id": "s-027",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which interface role should face the private LAN for inside source NAT?",
    "choices": [
      "ip nat outside",
      "switchport mode trunk",
      "standby 1 priority",
      "ip nat inside"
    ],
    "answer": 3,
    "explain": "Correct: The private LAN interface is NAT inside. Distractors: \"ip nat outside\" is wrong because outside faces the public side \"switchport mode trunk\" is wrong because trunk mode is unrelated \"standby 1 priority\" is wrong because HSRP priority is unrelated"
  },
{
    "id": "s-028",
    "domain": "services",
    "topic": "4.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which DHCP message is the client's first broadcast?",
    "choices": [
      "Request",
      "Acknowledge",
      "Discover",
      "Offer"
    ],
    "answer": 2,
    "explain": "Correct: DORA starts with Discover. Distractors: \"Request\" is wrong because Request follows the offer \"Acknowledge\" is wrong because Acknowledge finishes the lease \"Offer\" is wrong because Offer comes from the server"
  },
{
    "id": "s-029",
    "domain": "services",
    "topic": "4.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A DNS AAAA record maps a name to what?",
    "choices": [
      "A name server only",
      "An IPv6 address",
      "An IPv4 address",
      "A mail server"
    ],
    "answer": 1,
    "explain": "Correct: AAAA is the IPv6 host record. Distractors: \"A name server only\" is wrong because NS identifies a name server \"An IPv4 address\" is wrong because A is the IPv4 record \"A mail server\" is wrong because MX is mail"
  },
{
    "id": "s-030",
    "domain": "services",
    "topic": "4.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "logging trap warnings sends which messages to the syslog server?",
    "choices": [
      "Only interface counters",
      "Severity 4 and numerically lower, more severe levels",
      "Only debugging",
      "Only level 7"
    ],
    "answer": 1,
    "explain": "Correct: A trap level includes that severity and all more severe messages. Warnings is 4, and lower numbers are more severe. Distractors: \"Only interface counters\" is wrong because interface counters are not syslog severity \"Only debugging\" is wrong because debugging is level 7 and is less severe \"Only level 7\" is wrong because level 7 is debugging only if that level is selected"
  },
{
    "id": "s-031",
    "domain": "services",
    "topic": "4.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why must ip domain-name be set before RSA key generation?",
    "choices": [
      "The key name is hostname.domain",
      "The domain sets the OSPF area",
      "The domain sets the native VLAN",
      "The domain assigns DHCP addresses"
    ],
    "answer": 0,
    "explain": "Correct: IOS names the RSA key with the hostname and domain. Distractors: \"The domain sets the OSPF area\" is wrong because the domain does not set an OSPF area \"The domain sets the native VLAN\" is wrong because the domain does not set a native VLAN \"The domain assigns DHCP addresses\" is wrong because the domain does not create a DHCP pool"
  },
{
    "id": "s-032",
    "domain": "services",
    "topic": "4.9",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which protocol transfers files over SSH?",
    "choices": [
      "TFTP",
      "FTP without encryption",
      "CDP",
      "SFTP or SCP"
    ],
    "answer": 3,
    "explain": "Correct: SFTP and SCP use SSH. TFTP and classic FTP do not. Distractors: \"TFTP\" is wrong because TFTP has no SSH \"FTP without encryption\" is wrong because classic FTP is cleartext \"CDP\" is wrong because CDP is discovery"
  },
{
    "id": "s-033",
    "domain": "services",
    "topic": "4.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A router interface uses ip address dhcp. What is that interface doing?",
    "choices": [
      "Relaying DHCP only",
      "Disabling IP",
      "Acting as a DHCP client",
      "Acting as a DHCP server"
    ],
    "answer": 2,
    "explain": "Correct: ip address dhcp makes the interface request a lease. Distractors: \"Relaying DHCP only\" is wrong because relay uses helper-address \"Disabling IP\" is wrong because the interface is enabling IP, not disabling it \"Acting as a DHCP server\" is wrong because a server uses a DHCP pool"
  },
{
    "id": "s-034",
    "domain": "services",
    "topic": "4.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which SNMP version uses community strings?",
    "choices": [
      "HTTPS",
      "SNMPv2c",
      "SNMPv3",
      "SSH"
    ],
    "answer": 1,
    "explain": "Correct: SNMPv1 and SNMPv2c use community strings. Distractors: \"HTTPS\" is wrong because HTTPS is web management \"SNMPv3\" is wrong because SNMPv3 uses users and optional encryption \"SSH\" is wrong because SSH is remote login"
  },
{
    "id": "s-035",
    "domain": "services",
    "topic": "4.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the purpose of QoS classification?",
    "choices": [
      "To identify traffic so later actions can treat classes differently",
      "To assign MAC addresses",
      "To elect the STP root",
      "To create VLANs"
    ],
    "answer": 0,
    "explain": "Correct: Classification sorts traffic into classes. Distractors: \"To assign MAC addresses\" is wrong because MAC assignment is not QoS \"To elect the STP root\" is wrong because STP election is not QoS \"To create VLANs\" is wrong because VLAN creation is not QoS"
  },
{
    "id": "s-036",
    "domain": "services",
    "topic": "4.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "ntp master is configured on a router with no upstream server. What stratum does that router typically advertise?",
    "choices": [
      "1 always",
      "0",
      "16 as synchronized",
      "8 by default"
    ],
    "answer": 3,
    "explain": "Correct: A local NTP master defaults to stratum 8 unless another stratum is set. Distractors: \"1 always\" is wrong because stratum 1 is a primary reference \"0\" is wrong because stratum 0 is the reference clock itself \"16 as synchronized\" is wrong because stratum 16 means unsynchronized"
  },
{
    "id": "s-037",
    "domain": "services",
    "topic": "4.1",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Which NAT role is wrong for a private LAN on Gi0/0?",
    "exhibit": "interface Gi0/0\n ip nat outside\ninterface Gi0/1\n ip nat inside\nip nat inside source list 1 interface Gi0/1 overload",
    "choices": [
      "Gi0/0 is marked outside and Gi0/1 is marked inside",
      "The overload keyword is missing",
      "The ACL is missing",
      "No interfaces have NAT roles"
    ],
    "answer": 0,
    "explain": "Correct: The private LAN should be inside and the ISP interface should be outside. The exhibit reverses those roles. Distractors: \"The overload keyword is missing\" is wrong because overload is present \"The ACL is missing\" is wrong because the list keyword shows an ACL is referenced \"No interfaces have NAT roles\" is wrong because both interfaces have NAT roles"
  },
{
    "id": "s-038",
    "domain": "services",
    "topic": "4.8",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which transport is allowed?",
    "exhibit": "line vty 0 4\n login local\n transport input ssh",
    "choices": [
      "Telnet only",
      "SSH only",
      "HTTP only",
      "All protocols"
    ],
    "answer": 1,
    "explain": "Correct: transport input ssh allows only SSH. Distractors: \"Telnet only\" is wrong because Telnet is not listed \"HTTP only\" is wrong because HTTP is not a VTY transport in this exhibit \"All protocols\" is wrong because all would be transport input all"
  },
{
    "id": "s-042",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command shows NAT translations?",
    "choices": [
      "show vlan brief",
      "show cdp neighbors",
      "show ip nat translations",
      "show ip route"
    ],
    "answer": 2,
    "explain": "Correct: That command lists active translations. Distractors: \"show vlan brief\" is wrong because show vlan brief shows VLANs. \"show cdp neighbors\" is wrong because show cdp neighbors shows neighbors. \"show ip route\" is wrong because show ip route shows routes."
  },
{
    "id": "s-043",
    "domain": "services",
    "topic": "4.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which UDP ports does DHCP use?",
    "choices": [
      "80 and 443",
      "67 and 68",
      "53 and 54",
      "22 and 23"
    ],
    "answer": 1,
    "explain": "Correct: DHCP servers use 67 and clients use 68. Distractors: \"80 and 443\" is wrong because 80 and 443 are HTTP and HTTPS. \"53 and 54\" is wrong because 53 is DNS. \"22 and 23\" is wrong because 22 and 23 are SSH and Telnet."
  },
{
    "id": "s-045",
    "domain": "services",
    "topic": "4.8",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which command restricts VTY lines to SSH?",
    "choices": [
      "transport input telnet",
      "login local only",
      "ip ssh version 2 only",
      "transport input ssh"
    ],
    "answer": 3,
    "explain": "Correct: transport input ssh allows SSH and blocks Telnet. Distractors: \"transport input telnet\" is wrong because That command allows Telnet. \"login local only\" is wrong because login local sets authentication, not the transport. \"ip ssh version 2 only\" is wrong because Version 2 is useful but does not by itself block Telnet."
  },
{
    "id": "s-046",
    "domain": "services",
    "topic": "4.5",
    "kind": "simlet",
    "difficulty": "easy",
    "prompt": "Refer to the exhibit. What is the severity?",
    "exhibit": "%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0, changed state to up",
    "choices": [
      "5",
      "LINEPROTO",
      "UPDOWN",
      "GigabitEthernet0/0"
    ],
    "answer": 0,
    "explain": "Correct: The severity field in facility-severity-mnemonic is 5. Distractors: \"LINEPROTO\" is wrong because LINEPROTO is the facility. \"UPDOWN\" is wrong because UPDOWN is the mnemonic. \"GigabitEthernet0/0\" is wrong because The interface name is not the severity."
  },
{
    "id": "s-047",
    "domain": "services",
    "topic": "4.1",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each NAT term to its meaning.",
    "matchLeft": [
      "Inside local",
      "Inside global",
      "Outside global"
    ],
    "matchRight": [
      "Public address of the inside host",
      "Real address of the outside host",
      "Private address of the inside host"
    ],
    "matchAnswer": [
      2,
      0,
      1
    ],
    "explain": "Inside local is private, inside global is the translated public address, and outside global is the real outside address."
  },
{
    "id": "s-050",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which NAT type maps many inside hosts to one public address?",
    "choices": [
      "Static NAT only",
      "Dynamic NAT without overload",
      "No translation",
      "PAT"
    ],
    "answer": 3,
    "explain": "Correct: PAT, or NAT overload, shares one public address with many sessions. Distractors: \"Static NAT only\" is wrong because static NAT is one-to-one \"Dynamic NAT without overload\" is wrong because dynamic NAT without overload uses a pool one-to-one \"No translation\" is wrong because no translation leaves private addresses unchanged"
  },
{
    "id": "s-051",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is inside local?",
    "choices": [
      "The real address of the outside host",
      "The NAT pool name",
      "The private address of the inside host",
      "The public address of the inside host"
    ],
    "answer": 2,
    "explain": "Correct: Inside local is the original inside address. Distractors: \"The real address of the outside host\" is wrong because outside global is the outside host's real address \"The NAT pool name\" is wrong because the pool name is not an address role \"The public address of the inside host\" is wrong because inside global is the translated public address"
  },
{
    "id": "s-052",
    "domain": "services",
    "topic": "4.2",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What does NTP synchronize?",
    "choices": [
      "OSPF costs",
      "Device clocks",
      "MAC tables",
      "VLAN databases"
    ],
    "answer": 1,
    "explain": "Correct: NTP sets the clock. Distractors: \"OSPF costs\" is wrong because OSPF cost comes from bandwidth \"MAC tables\" is wrong because MAC tables are learned from frames \"VLAN databases\" is wrong because VLAN databases are configured"
  },
{
    "id": "s-053",
    "domain": "services",
    "topic": "4.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does DNS do?",
    "choices": [
      "Resolves names to IP addresses",
      "Assigns default gateways",
      "Elects the STP root",
      "Encrypts SSH"
    ],
    "answer": 0,
    "explain": "Correct: DNS maps names to addresses. Distractors: \"Assigns default gateways\" is wrong because DHCP can assign gateways \"Elects the STP root\" is wrong because STP elects the root \"Encrypts SSH\" is wrong because SSH encryption uses keys"
  },
{
    "id": "s-054",
    "domain": "services",
    "topic": "4.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which SNMP version adds authentication and encryption?",
    "choices": [
      "SNMPv1",
      "SNMPv2c",
      "Syslog",
      "SNMPv3"
    ],
    "answer": 3,
    "explain": "Correct: SNMPv3 supports auth and privacy. Distractors: \"SNMPv1\" is wrong because SNMPv1 uses community strings and has no encryption \"SNMPv2c\" is wrong because SNMPv2c uses community strings and has no encryption \"Syslog\" is wrong because syslog is a logging protocol, not an SNMP version"
  },
{
    "id": "s-055",
    "domain": "services",
    "topic": "4.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A logging trap level of informational includes which messages?",
    "choices": [
      "Only emergencies",
      "Only level 7",
      "Informational and all more severe levels",
      "Only debugging"
    ],
    "answer": 2,
    "explain": "Correct: A trap level includes that level and everything more severe. Distractors: \"Only emergencies\" is wrong because emergencies are included, but not only emergencies \"Only level 7\" is wrong because level 7 is debugging \"Only debugging\" is wrong because debugging is less severe than informational"
  },
{
    "id": "s-057",
    "domain": "services",
    "topic": "4.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does QoS marking do?",
    "choices": [
      "Classifies traffic so later devices can treat it differently",
      "Assigns IP addresses",
      "Elects the DR",
      "Creates VLANs"
    ],
    "answer": 0,
    "explain": "Correct: Marking labels packets for per-hop treatment. Distractors: \"Assigns IP addresses\" is wrong because DHCP assigns addresses \"Elects the DR\" is wrong because OSPF elects the DR \"Creates VLANs\" is wrong because switches create VLANs"
  },
{
    "id": "s-058",
    "domain": "services",
    "topic": "4.8",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command generates RSA keys for SSH?",
    "choices": [
      "ip ssh version 2",
      "transport input ssh",
      "username admin secret",
      "crypto key generate rsa"
    ],
    "answer": 3,
    "explain": "Correct: RSA keys are generated with crypto key generate rsa. Distractors: \"ip ssh version 2\" is wrong because version 2 selects SSH version \"transport input ssh\" is wrong because transport input allows SSH \"username admin secret\" is wrong because the username creates a login"
  },
{
    "id": "s-060",
    "domain": "services",
    "topic": "4.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A router is an NTP client of 192.0.2.10. Which command configures that?",
    "choices": [
      "clock set",
      "sntp disable",
      "ntp server 192.0.2.10",
      "ntp master"
    ],
    "answer": 2,
    "explain": "Correct: ntp server points the client at the time source. Distractors: \"clock set\" is wrong because clock set sets the time manually \"sntp disable\" is wrong because sntp disable is not the client command \"ntp master\" is wrong because ntp master makes the device a server"
  },
{
    "id": "s-061",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Static NAT maps 192.168.10.10 to 203.0.113.10. Which address is inside global?",
    "choices": [
      "The default gateway",
      "203.0.113.10",
      "192.168.10.10",
      "The outside host address"
    ],
    "answer": 1,
    "explain": "Correct: Inside global is the public address that represents the inside host. Distractors: \"The default gateway\" is wrong because the gateway is not the translated address \"192.168.10.10\" is wrong because 192.168.10.10 is inside local \"The outside host address\" is wrong because the outside host is outside global"
  },
{
    "id": "s-062",
    "domain": "services",
    "topic": "4.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A client receives 169.254.10.20. The DHCP server is on another subnet. What is a likely missing piece?",
    "choices": [
      "ip helper-address on the client gateway",
      "A native VLAN name",
      "An OSPF router ID",
      "An EtherChannel"
    ],
    "answer": 0,
    "explain": "Correct: APIPA means DHCP failed. A remote server needs a relay. Distractors: \"A native VLAN name\" is wrong because a VLAN name does not relay DHCP \"An OSPF router ID\" is wrong because OSPF is not required for the relay itself \"An EtherChannel\" is wrong because EtherChannel is unrelated"
  },
{
    "id": "s-063",
    "domain": "services",
    "topic": "4.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which syslog level number is debugging?",
    "choices": [
      "0",
      "5",
      "6",
      "7"
    ],
    "answer": 3,
    "explain": "Correct: Debugging is level 7. Distractors: \"0\" is wrong because 0 is emergency \"5\" is wrong because 5 is notification \"6\" is wrong because 6 is informational"
  },
{
    "id": "s-064",
    "domain": "services",
    "topic": "4.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A DHCP pool must give clients a gateway. Which pool command sets it?",
    "choices": [
      "dns-server only",
      "network only",
      "default-router",
      "ip helper-address"
    ],
    "answer": 2,
    "explain": "Correct: default-router sets the gateway option. Distractors: \"dns-server only\" is wrong because dns-server sets DNS \"network only\" is wrong because network defines the subnet \"ip helper-address\" is wrong because helper-address is a relay command"
  },
{
    "id": "s-065",
    "domain": "services",
    "topic": "4.1",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two interface roles are required for inside-source NAT? Choose two.",
    "choices": [
      "ip nat inside",
      "ip nat outside",
      "switchport mode trunk",
      "standby 1 ip"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: NAT needs an inside interface and an outside interface. Distractors: \"switchport mode trunk\" is wrong because A trunk is not a NAT role. \"standby 1 ip\" is wrong because HSRP is not a NAT role."
  },
{
    "id": "s-066",
    "domain": "services",
    "topic": "4.8",
    "kind": "order",
    "difficulty": "medium",
    "prompt": "Order the SSH prerequisites before a user can log in.",
    "orderItems": [
      "Configure a hostname and domain name",
      "Generate RSA keys",
      "Create a local user",
      "Enable SSH on the VTY lines"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: Configure a hostname and domain name \u2192 Generate RSA keys \u2192 Create a local user \u2192 Enable SSH on the VTY lines. Keys require a name and domain. The user and VTY settings complete the login path. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "s-067",
    "domain": "services",
    "topic": "4.5",
    "kind": "match",
    "difficulty": "easy",
    "prompt": "Match each syslog level to its number.",
    "matchLeft": [
      "Emergency",
      "Warning",
      "Debugging"
    ],
    "matchRight": [
      "4",
      "0",
      "7"
    ],
    "matchAnswer": [
      1,
      0,
      2
    ],
    "explain": "Emergency is 0, warning is 4, and debugging is 7."
  },
{
    "id": "s-068",
    "domain": "services",
    "topic": "4.1",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Which NAT role is wrong for a LAN on Gi0/0 and an ISP on Gi0/1?",
    "exhibit": "interface GigabitEthernet0/0\n ip nat outside\ninterface GigabitEthernet0/1\n ip nat inside",
    "choices": [
      "Inside and outside are reversed",
      "NAT is missing",
      "The interfaces have no names",
      "PAT cannot use an interface"
    ],
    "answer": 0,
    "explain": "Correct: Gi0/0 should be inside and Gi0/1 should be outside. Distractors: \"NAT is missing\" is wrong because NAT roles are present, but reversed \"The interfaces have no names\" is wrong because the interface names are shown \"PAT cannot use an interface\" is wrong because PAT can overload on an outside interface"
  },
{
    "id": "s-069",
    "domain": "services",
    "topic": "4.6",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. What is missing for remote DHCP clients?",
    "exhibit": "interface GigabitEthernet0/0\n ip address 192.168.20.1 255.255.255.0\n!\nThe DHCP server is 10.1.1.1 on another subnet.",
    "choices": [
      "ip helper-address 10.1.1.1",
      "a native VLAN",
      "an OSPF router ID",
      "a port-security maximum"
    ],
    "answer": 0,
    "explain": "Correct: The client interface has no helper address, so broadcasts are not relayed. Distractors: \"a native VLAN\" is wrong because a native VLAN does not relay DHCP \"an OSPF router ID\" is wrong because OSPF is not the relay mechanism \"a port-security maximum\" is wrong because port security is unrelated"
  },
{
    "id": "s-070",
    "domain": "services",
    "topic": "4.7",
    "kind": "multi",
    "difficulty": "hard",
    "prompt": "Which two QoS actions can a device take on marked traffic? Choose two.",
    "choices": [
      "Queuing",
      "Policing",
      "Changing the native VLAN",
      "Electing a new DR"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: QoS can queue, shape, police, and mark traffic. Distractors: \"Changing the native VLAN\" is wrong because Native VLAN is not a QoS action. \"Electing a new DR\" is wrong because DR election is OSPF."
  },
{
    "id": "s-071",
    "domain": "services",
    "topic": "4.1",
    "kind": "order",
    "difficulty": "medium",
    "prompt": "Order inside-source PAT configuration.",
    "orderItems": [
      "Mark the inside interface",
      "Mark the outside interface",
      "Create an ACL for inside sources",
      "Configure overload on the outside interface"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: Mark the inside interface \u2192 Mark the outside interface \u2192 Create an ACL for inside sources \u2192 Configure overload on the outside interface. Interfaces are marked, sources are matched, and PAT overloads on the outside interface. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "s-072",
    "domain": "services",
    "topic": "4.7",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each QoS model to its idea.",
    "matchLeft": [
      "Best effort",
      "IntServ",
      "DiffServ"
    ],
    "matchRight": [
      "Per-flow reservation",
      "No special treatment",
      "Per-hop treatment of marked classes"
    ],
    "matchAnswer": [
      1,
      2,
      0
    ],
    "explain": "Best effort does not differentiate, IntServ reserves per flow, and DiffServ marks classes for per-hop behavior."
  },
{
    "id": "s-074",
    "domain": "services",
    "topic": "4.5",
    "kind": "simlet",
    "difficulty": "easy",
    "prompt": "Refer to the exhibit. What is the mnemonic?",
    "exhibit": "%LINK-3-UPDOWN: Interface GigabitEthernet0/0, changed state to down",
    "choices": [
      "UPDOWN",
      "LINK",
      "3",
      "GigabitEthernet0/0"
    ],
    "answer": 0,
    "explain": "Correct: The mnemonic is UPDOWN. LINK is the facility and 3 is the severity. Distractors: \"LINK\" is wrong because LINK is the facility \"3\" is wrong because 3 is the severity \"GigabitEthernet0/0\" is wrong because the interface name is not the mnemonic"
  },
{
    "id": "s-080",
    "domain": "services",
    "topic": "4.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which command shows the NAT inside and outside interfaces?",
    "choices": [
      "show ip nat statistics",
      "show ip route",
      "show vlan brief",
      "show cdp neighbors"
    ],
    "answer": 0,
    "explain": "Correct: NAT statistics lists inside and outside interfaces. Distractors: \"show ip route\" is wrong because show ip route shows routes \"show vlan brief\" is wrong because vlan brief shows VLANs \"show cdp neighbors\" is wrong because CDP shows neighbors"
  },
{
    "id": "s-081",
    "domain": "services",
    "topic": "4.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which device assigns IP addresses to clients?",
    "choices": [
      "DNS server",
      "NTP server",
      "Syslog server",
      "DHCP server"
    ],
    "answer": 3,
    "explain": "Correct: DHCP assigns addresses. Distractors: \"DNS server\" is wrong because DNS resolves names \"NTP server\" is wrong because NTP sets clocks \"Syslog server\" is wrong because syslog stores logs"
  },
{
    "id": "s-082",
    "domain": "services",
    "topic": "4.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which SNMP operation does a manager use to read a value?",
    "choices": [
      "TRAP only",
      "INFORM only",
      "GET",
      "SET only"
    ],
    "answer": 2,
    "explain": "Correct: GET reads a value. SET writes. TRAP and INFORM are notifications. Distractors: \"TRAP only\" is wrong because TRAP is sent by the agent \"INFORM only\" is wrong because INFORM is a notification \"SET only\" is wrong because SET changes a value"
  },
{
    "id": "s-083",
    "domain": "services",
    "topic": "4.8",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "SSH version 2 is preferred because it is stronger than version 1. Which command sets version 2?",
    "choices": [
      "login local",
      "ip ssh version 2",
      "transport input ssh",
      "crypto key generate rsa"
    ],
    "answer": 1,
    "explain": "Correct: ip ssh version 2 selects SSH version 2. Distractors: \"login local\" is wrong because login local selects local authentication \"transport input ssh\" is wrong because transport input allows SSH \"crypto key generate rsa\" is wrong because crypto key generates keys"
  },
{
    "id": "s-084",
    "domain": "services",
    "topic": "4.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A router interface uses ip address dhcp. What is the router doing?",
    "choices": [
      "Acting as a DHCP client on that interface",
      "Acting as a DHCP server",
      "Relaying DHCP",
      "Disabling DHCP"
    ],
    "answer": 0,
    "explain": "Correct: ip address dhcp requests an address. Distractors: \"Acting as a DHCP server\" is wrong because a server uses a pool \"Relaying DHCP\" is wrong because relay uses helper-address \"Disabling DHCP\" is wrong because the command enables client addressing"
  },
{
    "id": "s-085",
    "domain": "services",
    "topic": "4.1",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Which interface is NAT outside?",
    "exhibit": "Inside interfaces:\n  GigabitEthernet0/0\nOutside interfaces:\n  GigabitEthernet0/1",
    "choices": [
      "GigabitEthernet0/1",
      "GigabitEthernet0/0",
      "Both",
      "Neither"
    ],
    "answer": 0,
    "explain": "Correct: The outside interface is Gi0/1. Distractors: \"GigabitEthernet0/0\" is wrong because Gi0/0 is inside \"Both\" is wrong because only one interface is listed as outside \"Neither\" is wrong because an outside interface is listed"
  },
{
    "id": "u-001",
    "domain": "automation",
    "topic": "6.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is a main operational benefit of network automation?",
    "choices": [
      "A larger collision domain",
      "Consistent changes across many devices with less manual CLI work",
      "Elimination of IP addressing",
      "Removal of all routing protocols"
    ],
    "answer": 1,
    "explain": "Correct: Automation applies the same intended change repeatedly and consistently. Distractors: \"A larger collision domain\" is wrong because automation does not enlarge collision domains \"Elimination of IP addressing\" is wrong because devices still need addresses \"Removal of all routing protocols\" is wrong because routing protocols still forward traffic"
  },
{
    "id": "u-002",
    "domain": "automation",
    "topic": "6.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "In controller-based networking, where does the control plane often move?",
    "choices": [
      "To the controller",
      "To each PC",
      "To the DNS server only",
      "To the native VLAN"
    ],
    "answer": 0,
    "explain": "Correct: SDN controllers centralize control-plane decisions. Distractors: \"To each PC\" is wrong because PCs do not become the network control plane \"To the DNS server only\" is wrong because DNS resolves names \"To the native VLAN\" is wrong because the native VLAN is a trunk setting"
  },
{
    "id": "u-004",
    "domain": "automation",
    "topic": "6.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which API direction faces network devices?",
    "choices": [
      "The management GUI only",
      "Syslog",
      "Southbound",
      "Northbound"
    ],
    "answer": 2,
    "explain": "Correct: Southbound APIs program or monitor devices. Distractors: \"The management GUI only\" is wrong because a GUI is not the southbound API \"Syslog\" is wrong because syslog is logging \"Northbound\" is wrong because northbound faces applications"
  },
{
    "id": "u-005",
    "domain": "automation",
    "topic": "6.4",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which AI category creates new content such as text or configs from a prompt?",
    "choices": [
      "A spanning-tree root",
      "Generative AI",
      "Predictive AI only",
      "A static ACL"
    ],
    "answer": 1,
    "explain": "Correct: Generative AI produces new content. Distractors: \"A spanning-tree root\" is wrong because STP elects a root bridge \"Predictive AI only\" is wrong because predictive AI forecasts outcomes from data \"A static ACL\" is wrong because an ACL filters packets"
  },
{
    "id": "u-006",
    "domain": "automation",
    "topic": "6.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which AI category forecasts a future value, such as likely interface congestion?",
    "choices": [
      "Predictive AI",
      "Generative AI only",
      "A VLAN name",
      "A default route"
    ],
    "answer": 0,
    "explain": "Correct: Predictive AI estimates future outcomes from historical data. Distractors: \"Generative AI only\" is wrong because generative AI creates content \"A VLAN name\" is wrong because a VLAN name is a label \"A default route\" is wrong because a default route forwards unmatched destinations"
  },
{
    "id": "u-007",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which HTTP verb reads a REST resource?",
    "choices": [
      "POST",
      "PUT",
      "DELETE",
      "GET"
    ],
    "answer": 3,
    "explain": "Correct: GET retrieves a resource. Distractors: \"POST\" is wrong because POST creates \"PUT\" is wrong because PUT replaces \"DELETE\" is wrong because DELETE removes"
  },
{
    "id": "u-008",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which HTTP status means the request succeeded?",
    "choices": [
      "404",
      "500",
      "200",
      "401"
    ],
    "answer": 2,
    "explain": "Correct: 200 OK means success. Distractors: \"404\" is wrong because 404 means not found \"500\" is wrong because 500 means a server error \"401\" is wrong because 401 means unauthenticated"
  },
{
    "id": "u-009",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A REST call returns 401. What should you check first?",
    "choices": [
      "The cable pinout only",
      "Authentication credentials or token",
      "The OSPF area",
      "The native VLAN"
    ],
    "answer": 1,
    "explain": "Correct: 401 Unauthorized means authentication failed or was missing. Distractors: \"The cable pinout only\" is wrong because a cable fault usually prevents the HTTP response entirely \"The OSPF area\" is wrong because OSPF area does not produce HTTP 401 \"The native VLAN\" is wrong because the native VLAN does not produce HTTP 401"
  },
{
    "id": "u-010",
    "domain": "automation",
    "topic": "6.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which tool uses agentless YAML playbooks and SSH to configure devices?",
    "choices": [
      "A Layer 2 switch",
      "Ansible",
      "Puppet",
      "Chef"
    ],
    "answer": 1,
    "explain": "Correct: Ansible is agentless and uses playbooks. Distractors: \"A Layer 2 switch\" is wrong because a switch is the device being managed \"Puppet\" is wrong because Puppet uses agents \"Chef\" is wrong because Chef uses agents"
  },
{
    "id": "u-011",
    "domain": "automation",
    "topic": "6.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which tool is commonly used for declarative infrastructure as code?",
    "choices": [
      "Terraform",
      "OSPF",
      "HSRP",
      "CDP"
    ],
    "answer": 0,
    "explain": "Correct: Terraform declares desired infrastructure. Distractors: \"OSPF\" is wrong because OSPF is a routing protocol \"HSRP\" is wrong because HSRP is a first-hop redundancy protocol \"CDP\" is wrong because CDP discovers neighbors"
  },
{
    "id": "u-013",
    "domain": "automation",
    "topic": "6.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "In JSON, which symbol wraps an array?",
    "choices": [
      "Parentheses",
      "Angle brackets",
      "Square brackets",
      "Curly braces"
    ],
    "answer": 2,
    "explain": "Correct: Arrays use [ ]. Objects use { }. Distractors: \"Parentheses\" is wrong because parentheses are not JSON array syntax \"Angle brackets\" is wrong because angle brackets are not JSON syntax \"Curly braces\" is wrong because curly braces wrap objects"
  },
{
    "id": "u-014",
    "domain": "automation",
    "topic": "6.3",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "What is the underlay in an SDN fabric?",
    "choices": [
      "The syslog severity",
      "The physical IP network that carries the overlay tunnels",
      "The GUI theme",
      "The wireless SSID only"
    ],
    "answer": 1,
    "explain": "Correct: The underlay is the routed physical network. The overlay is the virtual network built on top. Distractors: \"The syslog severity\" is wrong because syslog severity is a logging level \"The GUI theme\" is wrong because a GUI theme is not the underlay \"The wireless SSID only\" is wrong because an SSID is a wireless network name"
  },
{
    "id": "u-015",
    "domain": "automation",
    "topic": "6.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "What does a controller provide that a purely device-by-device CLI workflow does not?",
    "choices": [
      "A central point to program and monitor many devices",
      "A replacement for all cabling",
      "A larger native VLAN",
      "An automatic fiber optic"
    ],
    "answer": 0,
    "explain": "Correct: Controllers centralize policy and visibility. Distractors: \"A replacement for all cabling\" is wrong because cabling is still required \"A larger native VLAN\" is wrong because VLAN size is unrelated \"An automatic fiber optic\" is wrong because optics are physical hardware"
  },
{
    "id": "u-016",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which data format is the usual REST payload on the CCNA blueprint?",
    "choices": [
      "A raw OSPF LSA",
      "A CDP frame",
      "An STP BPDU",
      "JSON"
    ],
    "answer": 3,
    "explain": "Correct: REST APIs commonly encode data as JSON. Distractors: \"A raw OSPF LSA\" is wrong because an LSA is an OSPF advertisement \"A CDP frame\" is wrong because CDP is a discovery protocol \"An STP BPDU\" is wrong because a BPDU is a spanning-tree message"
  },
{
    "id": "u-017",
    "domain": "automation",
    "topic": "6.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Why keep device configurations in a version-controlled repository?",
    "choices": [
      "The native VLAN becomes optional",
      "CRC errors disappear",
      "Changes can be reviewed, compared, and rolled back",
      "OSPF will elect a better DR"
    ],
    "answer": 2,
    "explain": "Correct: Version control records who changed what and supports rollback. Distractors: \"The native VLAN becomes optional\" is wrong because the native VLAN is still a trunk setting \"CRC errors disappear\" is wrong because CRC errors are a physical-layer issue \"OSPF will elect a better DR\" is wrong because DR election is an OSPF process"
  },
{
    "id": "u-018",
    "domain": "automation",
    "topic": "6.7",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A JSON value is true without quotes. What type is it?",
    "choices": [
      "Array",
      "Boolean",
      "String",
      "Object"
    ],
    "answer": 1,
    "explain": "Correct: true and false are JSON booleans. \"true\" would be a string. Distractors: \"Array\" is wrong because an array uses brackets \"String\" is wrong because a string would be quoted \"Object\" is wrong because an object uses braces"
  },
{
    "id": "u-019",
    "domain": "automation",
    "topic": "6.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Puppet and Chef differ from Ansible in which common CCNA comparison?",
    "choices": [
      "Puppet and Chef use agents; Ansible is agentless",
      "Puppet and Chef cannot manage servers",
      "Ansible requires a proprietary agent on every switch",
      "All three are routing protocols"
    ],
    "answer": 0,
    "explain": "Correct: The usual comparison is agent-based versus agentless. Distractors: \"Puppet and Chef cannot manage servers\" is wrong because Puppet and Chef do manage systems \"Ansible requires a proprietary agent on every switch\" is wrong because Ansible does not require a device agent \"All three are routing protocols\" is wrong because none of them is a routing protocol"
  },
{
    "id": "u-020",
    "domain": "automation",
    "topic": "6.4",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Machine learning in network operations is used to do what?",
    "choices": [
      "Find patterns in operational data and support predictions or classification",
      "Replace IP routing",
      "Assign native VLANs automatically as a Layer 1 function",
      "Increase CRC errors"
    ],
    "answer": 0,
    "explain": "Correct: ML uses data to classify events or predict behavior. Distractors: \"Replace IP routing\" is wrong because routing still forwards packets \"Assign native VLANs automatically as a Layer 1 function\" is wrong because VLAN assignment is a configuration task, not a Layer 1 ML function \"Increase CRC errors\" is wrong because ML does not create CRC errors"
  },
{
    "id": "u-026",
    "domain": "automation",
    "topic": "6.1",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A controller pushes the same VLAN change to 40 switches. What risk of manual CLI does that reduce?",
    "choices": [
      "The speed of light in fiber",
      "The size of a MAC address",
      "Inconsistent per-device configuration",
      "The need for IP addresses"
    ],
    "answer": 2,
    "explain": "Correct: Automation reduces human variation across devices. Distractors: \"The speed of light in fiber\" is wrong because physics does not change \"The size of a MAC address\" is wrong because MAC length stays 48 bits \"The need for IP addresses\" is wrong because addresses are still required"
  },
{
    "id": "u-027",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which HTTP verb deletes a REST resource?",
    "choices": [
      "PATCH",
      "DELETE",
      "GET",
      "POST"
    ],
    "answer": 1,
    "explain": "Correct: DELETE removes the resource. Distractors: \"PATCH\" is wrong because PATCH partially updates \"GET\" is wrong because GET reads \"POST\" is wrong because POST creates"
  },
{
    "id": "u-028",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A REST response is 404. What does that mean?",
    "choices": [
      "The requested resource was not found",
      "Authentication failed",
      "The server crashed",
      "The change was created"
    ],
    "answer": 0,
    "explain": "Correct: 404 Not Found means the URI does not match a resource. Distractors: \"Authentication failed\" is wrong because authentication failure is 401 \"The server crashed\" is wrong because a server crash is often 500 \"The change was created\" is wrong because creation is often 201"
  },
{
    "id": "u-029",
    "domain": "automation",
    "topic": "6.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which JSON value represents an ordered list?",
    "choices": [
      "An object",
      "A boolean",
      "A single number only",
      "An array"
    ],
    "answer": 3,
    "explain": "Correct: A JSON array is an ordered list in square brackets. Distractors: \"An object\" is wrong because an object is a set of key-value pairs \"A boolean\" is wrong because a boolean is true or false \"A single number only\" is wrong because a number is a scalar"
  },
{
    "id": "u-030",
    "domain": "automation",
    "topic": "6.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is an overlay network?",
    "choices": [
      "The copper cable itself",
      "The console cable",
      "The power supply",
      "A virtual network built on top of the underlay"
    ],
    "answer": 3,
    "explain": "Correct: Overlays such as VXLAN ride on the physical underlay. Distractors: \"The copper cable itself\" is wrong because the cable is part of the physical plant \"The console cable\" is wrong because a console cable is management access \"The power supply\" is wrong because power is not an overlay"
  },
{
    "id": "u-031",
    "domain": "automation",
    "topic": "6.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Terraform state is used to do what?",
    "choices": [
      "Assign DHCP leases",
      "Learn MAC addresses",
      "Record the managed infrastructure so later plans can compare desired and current state",
      "Elect the STP root"
    ],
    "answer": 2,
    "explain": "Correct: State lets Terraform know what it already manages. Distractors: \"Assign DHCP leases\" is wrong because DHCP assigns addresses \"Learn MAC addresses\" is wrong because MAC learning is a switch function \"Elect the STP root\" is wrong because STP is a switching protocol"
  },
{
    "id": "u-032",
    "domain": "automation",
    "topic": "6.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Traditional networking configures the control plane where?",
    "choices": [
      "Only in the native VLAN",
      "On each device",
      "Only on the DNS server",
      "Only on the WLC for every router"
    ],
    "answer": 1,
    "explain": "Correct: Traditional devices each run their own control plane. Distractors: \"Only in the native VLAN\" is wrong because the native VLAN is not the control plane \"Only on the DNS server\" is wrong because DNS does not hold every device control plane \"Only on the WLC for every router\" is wrong because a WLC does not program every router"
  },
{
    "id": "u-033",
    "domain": "automation",
    "topic": "6.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "A model labels interface logs as normal or anomalous. Which AI use is that?",
    "choices": [
      "Classification with machine learning",
      "A static default route",
      "A native VLAN change",
      "A fiber splice"
    ],
    "answer": 0,
    "explain": "Correct: Classification assigns labels to data. Distractors: \"A static default route\" is wrong because a default route is routing \"A native VLAN change\" is wrong because a VLAN change is configuration \"A fiber splice\" is wrong because a splice is physical work"
  },
{
    "id": "u-034",
    "domain": "automation",
    "topic": "6.7",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Why is a trailing comma invalid in JSON?",
    "choices": [
      "JSON requires trailing commas",
      "JSON forbids all commas",
      "JSON uses semicolons instead",
      "JSON syntax does not allow a comma after the last value"
    ],
    "answer": 3,
    "explain": "Correct: The last item in an object or array must not be followed by a comma. Distractors: \"JSON requires trailing commas\" is wrong because JSON forbids the trailing comma \"JSON forbids all commas\" is wrong because commas separate items \"JSON uses semicolons instead\" is wrong because semicolons are not JSON separators"
  },
{
    "id": "u-035",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "REST uses which style of resource identification?",
    "choices": [
      "Native VLAN numbers",
      "STP bridge priorities",
      "URIs",
      "OSPF router IDs"
    ],
    "answer": 2,
    "explain": "Correct: A REST resource is identified by a URI. Distractors: \"Native VLAN numbers\" is wrong because VLAN numbers identify VLANs \"STP bridge priorities\" is wrong because bridge priority is an STP value \"OSPF router IDs\" is wrong because router IDs identify OSPF routers"
  },
{
    "id": "u-036",
    "domain": "automation",
    "topic": "6.7",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. Is Gi0/1 enabled?",
    "exhibit": "{ \"interfaces\": [ { \"name\": \"Gi0/0\", \"enabled\": true }, { \"name\": \"Gi0/1\", \"enabled\": false } ] }",
    "choices": [
      "Yes",
      "No",
      "The key is missing",
      "The value is a string"
    ],
    "answer": 1,
    "explain": "Correct: The second interface object has enabled false. Distractors: \"Yes\" is wrong because false means disabled \"The key is missing\" is wrong because the enabled key is present \"The value is a string\" is wrong because false is a boolean, not a string"
  },
{
    "id": "u-038",
    "domain": "automation",
    "topic": "6.6",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each tool to its recognition point.",
    "matchLeft": [
      "Ansible",
      "Terraform",
      "Puppet"
    ],
    "matchRight": [
      "Declarative infrastructure as code",
      "Agent-based configuration management",
      "Agentless YAML playbooks"
    ],
    "matchAnswer": [
      2,
      0,
      1
    ],
    "explain": "Ansible is agentless, Terraform declares infrastructure, and Puppet uses agents."
  },
{
    "id": "u-039",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which HTTP status means a resource was created?",
    "choices": [
      "401",
      "404",
      "201",
      "200 only"
    ],
    "answer": 2,
    "explain": "Correct: 201 Created is the usual success code for creation. Distractors: \"401\" is wrong because 401 is unauthenticated. \"404\" is wrong because 404 is not found. \"200 only\" is wrong because 200 means success but creation often returns 201."
  },
{
    "id": "u-040",
    "domain": "automation",
    "topic": "6.7",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which JSON type is written without quotes?",
    "choices": [
      "An object key",
      "The word hostname used as a string",
      "A number such as 10",
      "A string"
    ],
    "answer": 2,
    "explain": "Correct: JSON numbers are unquoted. Distractors: \"An object key\" is wrong because Object keys use double quotes. \"The word hostname used as a string\" is wrong because A hostname string must be quoted. \"A string\" is wrong because Strings use double quotes."
  },
{
    "id": "u-041",
    "domain": "automation",
    "topic": "6.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is a controller's role in controller-based networking?",
    "choices": [
      "Elect the STP root on every VLAN by default",
      "Centralize control and policy for many devices",
      "Replace all cabling",
      "Assign MAC addresses to PCs"
    ],
    "answer": 1,
    "explain": "Correct: The controller centralizes management and control. Distractors: \"Elect the STP root on every VLAN by default\" is wrong because STP remains a switch function unless the design says otherwise. \"Replace all cabling\" is wrong because Cabling remains. \"Assign MAC addresses to PCs\" is wrong because PCs keep their MACs."
  },
{
    "id": "u-042",
    "domain": "automation",
    "topic": "6.5",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. What does the status mean?",
    "exhibit": "HTTP/1.1 404 Not Found",
    "choices": [
      "The resource was not found",
      "The request succeeded",
      "Authentication failed",
      "The server created the object"
    ],
    "answer": 0,
    "explain": "Correct: 404 means the resource was not found. Distractors: \"The request succeeded\" is wrong because Success is 200 or 201. \"Authentication failed\" is wrong because Authentication failure is 401. \"The server created the object\" is wrong because Creation is 201."
  },
{
    "id": "u-050",
    "domain": "automation",
    "topic": "6.1",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is a benefit of network automation?",
    "choices": [
      "A guarantee that no ACL is needed",
      "Consistent changes across many devices",
      "Elimination of IP addressing",
      "Removal of all routing protocols"
    ],
    "answer": 1,
    "explain": "Correct: Automation applies the same intent repeatedly. Distractors: \"A guarantee that no ACL is needed\" is wrong because security policy remains \"Elimination of IP addressing\" is wrong because addressing remains necessary \"Removal of all routing protocols\" is wrong because routing protocols remain"
  },
{
    "id": "u-051",
    "domain": "automation",
    "topic": "6.2",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "In controller-based networking, where does much of the control logic live?",
    "choices": [
      "On the controller",
      "Only on each client PC",
      "Only in the DNS server",
      "Only in the syslog server"
    ],
    "answer": 0,
    "explain": "Correct: The controller centralizes control. Distractors: \"Only on each client PC\" is wrong because clients do not hold the network control plane \"Only in the DNS server\" is wrong because DNS resolves names \"Only in the syslog server\" is wrong because syslog stores logs"
  },
{
    "id": "u-052",
    "domain": "automation",
    "topic": "6.3",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "What is the southbound interface?",
    "choices": [
      "The interface toward applications",
      "The native VLAN",
      "The console password",
      "The controller's interface toward network devices"
    ],
    "answer": 3,
    "explain": "Correct: Southbound faces the devices. Distractors: \"The interface toward applications\" is wrong because northbound faces applications \"The native VLAN\" is wrong because native VLAN is Layer 2 \"The console password\" is wrong because the console password is device access"
  },
{
    "id": "u-053",
    "domain": "automation",
    "topic": "6.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is the northbound interface?",
    "choices": [
      "The OSPF neighbor",
      "The STP root port",
      "The controller API used by applications",
      "The cable to an access switch"
    ],
    "answer": 2,
    "explain": "Correct: Northbound APIs let applications use the controller. Distractors: \"The OSPF neighbor\" is wrong because OSPF neighbors are routing adjacencies \"The STP root port\" is wrong because root port is STP \"The cable to an access switch\" is wrong because the device-facing side is southbound"
  },
{
    "id": "u-054",
    "domain": "automation",
    "topic": "6.4",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is a typical use of machine learning in network operations?",
    "choices": [
      "Assigning native VLANs",
      "Finding anomalies against a learned baseline",
      "Replacing IP addresses",
      "Disabling all ACLs"
    ],
    "answer": 1,
    "explain": "Correct: ML can flag behavior that differs from normal. Distractors: \"Assigning native VLANs\" is wrong because VLAN assignment is configuration \"Replacing IP addresses\" is wrong because addressing remains \"Disabling all ACLs\" is wrong because ACLs remain useful"
  },
{
    "id": "u-057",
    "domain": "automation",
    "topic": "6.6",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which tool is agentless and uses SSH for many network devices?",
    "choices": [
      "HSRP",
      "STP",
      "Ansible",
      "OSPF"
    ],
    "answer": 2,
    "explain": "Correct: Ansible commonly manages network devices over SSH without a permanent agent. Distractors: \"HSRP\" is wrong because HSRP is a first-hop redundancy protocol \"STP\" is wrong because STP is a loop-prevention protocol \"OSPF\" is wrong because OSPF is a routing protocol"
  },
{
    "id": "u-058",
    "domain": "automation",
    "topic": "6.6",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Terraform is mainly used for what?",
    "choices": [
      "Assigning DHCP leases",
      "Declaring and provisioning infrastructure",
      "Electing the STP root",
      "Learning MAC addresses"
    ],
    "answer": 1,
    "explain": "Correct: Terraform is infrastructure as code. Distractors: \"Assigning DHCP leases\" is wrong because DHCP assigns addresses \"Electing the STP root\" is wrong because STP elects a loop-free topology \"Learning MAC addresses\" is wrong because MAC learning is a switch function"
  },
{
    "id": "u-059",
    "domain": "automation",
    "topic": "6.7",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which character starts a JSON object?",
    "choices": [
      "{",
      "[",
      "(",
      "<"
    ],
    "answer": 0,
    "explain": "Correct: Objects use curly braces. Distractors: \"[\" is wrong because square brackets start a JSON array \"(\" is wrong because parentheses do not start a JSON object \"<\" is wrong because angle brackets do not start a JSON object"
  },
{
    "id": "u-060",
    "domain": "automation",
    "topic": "6.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "In JSON, how is a string written?",
    "choices": [
      "In double quotes",
      "In single quotes",
      "With no quotes",
      "In angle brackets"
    ],
    "answer": 0,
    "explain": "Correct: JSON strings use double quotes. Distractors: \"In single quotes\" is wrong because single quotes are invalid \"With no quotes\" is wrong because unquoted text is invalid \"In angle brackets\" is wrong because angle brackets are not JSON"
  },
{
    "id": "u-061",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "A REST call returns 403. What does that mean?",
    "choices": [
      "The resource was created",
      "The server is down",
      "The JSON is an array",
      "The caller is authenticated but not allowed to perform the action"
    ],
    "answer": 3,
    "explain": "Correct: 403 Forbidden is an authorization failure. Distractors: \"The resource was created\" is wrong because creation is 201 \"The server is down\" is wrong because server failure is 5xx \"The JSON is an array\" is wrong because 403 is not a JSON type"
  },
{
    "id": "u-062",
    "domain": "automation",
    "topic": "6.2",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "What does a fabric underlay provide?",
    "choices": [
      "The wireless SSID only",
      "The syslog severity only",
      "IP connectivity between fabric devices",
      "The user-facing overlay policy only"
    ],
    "answer": 2,
    "explain": "Correct: The underlay is the routed network that carries the overlay. Distractors: \"The wireless SSID only\" is wrong because SSID is wireless \"The syslog severity only\" is wrong because severity is syslog \"The user-facing overlay policy only\" is wrong because overlay policy rides on top of the underlay"
  },
{
    "id": "u-063",
    "domain": "automation",
    "topic": "6.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Puppet and Chef are described as which kind of tools?",
    "choices": [
      "VLAN tagging",
      "Configuration management",
      "Routing protocols",
      "First-hop redundancy"
    ],
    "answer": 1,
    "explain": "Correct: They manage device or server configuration. Distractors: \"VLAN tagging\" is wrong because they do not insert 802.1Q tags \"Routing protocols\" is wrong because they are not routing protocols \"First-hop redundancy\" is wrong because they are not FHRPs"
  },
{
    "id": "u-064",
    "domain": "automation",
    "topic": "6.5",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two HTTP status codes indicate failure? Choose two.",
    "choices": [
      "404",
      "500",
      "200",
      "201"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: 404 and 500 are failures. 200 and 201 are success codes. Distractors: \"200\" is wrong because 200 means success. \"201\" is wrong because 201 means created."
  },
{
    "id": "u-065",
    "domain": "automation",
    "topic": "6.5",
    "kind": "order",
    "difficulty": "medium",
    "prompt": "Order a typical REST read of a device hostname.",
    "orderItems": [
      "Authenticate to the API",
      "Send GET to the resource",
      "Receive a success status and JSON body",
      "Read the hostname field"
    ],
    "orderAnswer": [
      0,
      1,
      2,
      3
    ],
    "explain": "Correct order: Authenticate to the API \u2192 Send GET to the resource \u2192 Receive a success status and JSON body \u2192 Read the hostname field. The client authenticates, requests the resource, and parses the returned JSON. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "u-066",
    "domain": "automation",
    "topic": "6.3",
    "kind": "match",
    "difficulty": "medium",
    "prompt": "Match each SDN term to its meaning.",
    "matchLeft": [
      "Northbound",
      "Southbound",
      "Underlay"
    ],
    "matchRight": [
      "Device-facing controller interface",
      "Routed network between fabric nodes",
      "Application-facing controller API"
    ],
    "matchAnswer": [
      2,
      0,
      1
    ],
    "explain": "Northbound faces applications, southbound faces devices, and the underlay carries the fabric."
  },
{
    "id": "u-070",
    "domain": "automation",
    "topic": "6.6",
    "kind": "multi",
    "difficulty": "medium",
    "prompt": "Which two tools use a declarative model? Choose two.",
    "choices": [
      "Ansible",
      "Terraform",
      "A manual console session",
      "A one-time ping"
    ],
    "answer": [
      0,
      1
    ],
    "explain": "Correct: Ansible and Terraform describe the desired state. Distractors: \"A manual console session\" is wrong because A console session is manual. \"A one-time ping\" is wrong because Ping is a connectivity test."
  },
{
    "id": "u-071",
    "domain": "automation",
    "topic": "6.7",
    "kind": "order",
    "difficulty": "easy",
    "prompt": "Order these JSON values from the outer object to the nested hostname.",
    "orderItems": [
      "Opening brace",
      "Key hostname",
      "String value"
    ],
    "orderAnswer": [
      0,
      1,
      2
    ],
    "explain": "Correct order: Opening brace \u2192 Key hostname \u2192 String value. The object starts with a brace, then the key, then the quoted value. Any other order breaks the protocol sequence or the dependency between steps."
  },
{
    "id": "u-072",
    "domain": "automation",
    "topic": "6.5",
    "kind": "match",
    "difficulty": "easy",
    "prompt": "Match each HTTP status to its meaning.",
    "matchLeft": [
      "200",
      "201",
      "404"
    ],
    "matchRight": [
      "Created",
      "Not found",
      "Success"
    ],
    "matchAnswer": [
      2,
      0,
      1
    ],
    "explain": "200 is success, 201 is created, and 404 is not found."
  },
{
    "id": "u-073",
    "domain": "automation",
    "topic": "6.5",
    "kind": "simlet",
    "difficulty": "medium",
    "prompt": "Refer to the exhibit. What does 201 mean?",
    "exhibit": "HTTP/1.1 201 Created",
    "choices": [
      "The resource was created",
      "The resource was not found",
      "Authentication failed",
      "The server crashed"
    ],
    "answer": 0,
    "explain": "Correct: 201 Created means the resource was created. Distractors: \"The resource was not found\" is wrong because not found is 404 \"Authentication failed\" is wrong because authentication failure is 401 \"The server crashed\" is wrong because a crash is 5xx"
  },
{
    "id": "u-074",
    "domain": "automation",
    "topic": "6.7",
    "kind": "simlet",
    "difficulty": "hard",
    "prompt": "Refer to the exhibit. Which value is a boolean?",
    "exhibit": "{\"hostname\":\"SW1\",\"enabled\":true,\"vlans\":[10,20]}",
    "choices": [
      "true",
      "SW1",
      "vlans",
      "10"
    ],
    "answer": 0,
    "explain": "Correct: true is a JSON boolean. SW1 is a string, and 10 is a number. Distractors: \"SW1\" is wrong because SW1 is a string \"vlans\" is wrong because vlans is a key \"10\" is wrong because 10 is a number"
  },
{
    "id": "u-080",
    "domain": "automation",
    "topic": "6.1",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What is a controller's northbound API used for?",
    "choices": [
      "Assigning MAC addresses",
      "Electing the STP root",
      "Applications and orchestration tools",
      "Connecting directly to switch ASICs only"
    ],
    "answer": 2,
    "explain": "Correct: Northbound APIs expose the controller to applications. Distractors: \"Assigning MAC addresses\" is wrong because MAC learning stays on switches \"Electing the STP root\" is wrong because STP stays on switches \"Connecting directly to switch ASICs only\" is wrong because device control is southbound"
  },
{
    "id": "u-081",
    "domain": "automation",
    "topic": "6.5",
    "kind": "single",
    "difficulty": "easy",
    "prompt": "Which data format is commonly returned by REST APIs on the CCNA blueprint?",
    "choices": [
      "CDP frames",
      "JSON",
      "OSPF LSAs",
      "STP BPDUs"
    ],
    "answer": 1,
    "explain": "Correct: REST APIs commonly use JSON. Distractors: \"CDP frames\" is wrong because CDP is discovery \"OSPF LSAs\" is wrong because LSAs are OSPF \"STP BPDUs\" is wrong because BPDUs are STP"
  },
{
    "id": "u-082",
    "domain": "automation",
    "topic": "6.6",
    "kind": "single",
    "difficulty": "hard",
    "prompt": "Ansible playbooks are written in which format?",
    "choices": [
      "YAML",
      "JSON only",
      "XML only",
      "CSV only"
    ],
    "answer": 0,
    "explain": "Correct: Ansible playbooks use YAML. Distractors: \"JSON only\" is wrong because JSON is not the playbook format \"XML only\" is wrong because XML is not the playbook format \"CSV only\" is wrong because CSV is not the playbook format"
  },
{
    "id": "u-083",
    "domain": "automation",
    "topic": "6.3",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "What does an overlay network do in a fabric?",
    "choices": [
      "It replaces IP routing",
      "It disables the underlay",
      "It assigns native VLANs",
      "It carries virtual networks on top of the underlay"
    ],
    "answer": 3,
    "explain": "Correct: The overlay is the virtual network built on the underlay. Distractors: \"It replaces IP routing\" is wrong because the underlay still routes \"It disables the underlay\" is wrong because the underlay remains \"It assigns native VLANs\" is wrong because native VLAN is a trunk setting"
  },
{
    "id": "u-084",
    "domain": "automation",
    "topic": "6.7",
    "kind": "single",
    "difficulty": "medium",
    "prompt": "Which JSON value is an array?",
    "choices": [
      "\"10\"",
      "true",
      "[10, 20]",
      "{\"vlan\": 10}"
    ],
    "answer": 2,
    "explain": "Correct: Square brackets denote an array. Distractors: \"\"10\"\" is wrong because quotes denote a string \"true\" is wrong because true is a boolean \"{\"vlan\": 10}\" is wrong because braces denote an object"
  },
{
    "id": "u-085",
    "domain": "automation",
    "topic": "6.6",
    "kind": "simlet",
    "difficulty": "easy",
    "prompt": "Refer to the exhibit. Which tool does this playbook belong to?",
    "exhibit": "- hosts: routers\n  tasks:\n    - name: Set hostname\n      cisco.ios.ios_hostname:\n        config:\n          hostname: R1",
    "choices": [
      "Ansible",
      "Terraform",
      "OSPF",
      "STP"
    ],
    "answer": 0,
    "explain": "Correct: The YAML play with hosts and tasks is an Ansible playbook. Distractors: \"Terraform\" is wrong because Terraform uses HCL or JSON configuration \"OSPF\" is wrong because OSPF is a routing protocol \"STP\" is wrong because STP is spanning tree"
  }
]
