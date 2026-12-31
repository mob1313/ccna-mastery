import type { Block, Lesson } from '../types'
import { cli, h, note, p, table, ul } from './kit'

const deeper: Record<string, Block> = {
  stp: {
    type: 'deeper',
    title: 'STP and RSTP internals and convergence',
    blocks: [
      p('This section is beyond the CCNA exam. The exam expects roles, PortFast, BPDU Guard, and root placement. The details below explain why those features work.'),
      h('Bridge ID and the election'),
      p('A bridge ID is priority, then the extended system ID, then the MAC address. Rapid PVST+ adds the VLAN ID to the priority, so VLAN 10 with priority 32768 is displayed as 32778. The lowest bridge ID becomes root. Every other switch chooses one root port: the port with the lowest root path cost, then the lowest upstream bridge ID, then the lowest upstream port ID.'),
      h('Classic timers and RSTP handshake'),
      table(['Mechanism', 'Classic STP', 'RSTP'], [
        ['Hello', '2 seconds', '2 seconds'],
        ['Failure detection', 'Max age, 20 seconds', 'Three missed hellos, about 6 seconds'],
        ['Listening and learning', 'Forward delay, 15 seconds each', 'Replaced by proposal and agreement on point-to-point links'],
        ['Edge port', 'PortFast skips the delays', 'An edge port still moves to forwarding immediately'],
      ]),
      p('RSTP marks a point-to-point link when the port is full duplex. The designated port sends a proposal. The downstream switch blocks its non-edge designated ports and replies with an agreement. That handshake is why RSTP can converge in well under a second on a healthy point-to-point link. A half-duplex or shared segment falls back to timer-based behavior.'),
      h('Why the root belongs at distribution'),
      ul([
        'The root should sit where the Layer 3 gateway and the most stable uplinks live.',
        'spanning-tree vlan X root primary sets priority 24576, or 4096 below the current root if that root is already 24576 or lower. root secondary sets 28672.',
        'Root Guard on a designated port that must not face a new root puts the port into root-inconsistent state if a superior BPDU arrives.',
        'Loop Guard protects a root or alternate port that stops receiving BPDUs, which can happen on a unidirectional fiber fault.',
      ]),
      note('warn', 'Beyond exam', 'Do not enable Loop Guard and Root Guard on the same port. They defend opposite roles.'),
    ],
  },
  ospf: {
    type: 'deeper',
    title: 'OSPF LSA types, DR election, and SPF',
    blocks: [
      p('This section is beyond the CCNA exam. The exam expects single-area neighbors, router ID, passive interfaces, and DR/BDR basics.'),
      h('LSA types you will meet later'),
      table(['Type', 'Name', 'Who originates it', 'Scope'], [
        ['1', 'Router LSA', 'Every router', 'One area'],
        ['2', 'Network LSA', 'The DR', 'One area'],
        ['3', 'Summary LSA', 'An ABR', 'Between areas'],
        ['4', 'ASBR summary', 'An ABR', 'The area where that ABR advertises the path to the ASBR'],
        ['5', 'External LSA', 'An ASBR', 'The OSPF domain, except stub areas'],
      ]),
      p('Inside one area, every router floods type 1 LSAs. On a broadcast segment the DR also floods a type 2 LSA that lists the attached routers. SPF then runs Dijkstra on that database and installs the lowest-cost paths.'),
      h('DR election is not preemptive'),
      ul([
        'Highest interface priority wins. The default priority is 1. Priority 0 cannot be DR or BDR.',
        'If priorities tie, the highest router ID wins.',
        'A new router with a better priority does not take the DR role until the current DR and BDR are gone.',
        'DROther routers stay 2-Way with each other and form Full adjacencies with the DR and BDR.',
      ]),
      h('SPF in one paragraph'),
      p('Each router places itself at the root of the tree. It examines type 1 and type 2 LSAs, adds the cost of each link, and keeps the lowest-cost path to every prefix. A cost change, a neighbor loss, or a new LSA triggers a new SPF run. The exam only asks you to read the resulting route and the neighbor state.'),
      cli('R1# show ip ospf database\nR1# show ip ospf neighbor\nR1# show ip ospf interface gi0/0\nR1# debug ip ospf adj', 'Useful beyond the minimum exam commands'),
    ],
  },
  ipv4: {
    type: 'deeper',
    title: 'Subnetting speed techniques',
    blocks: [
      p('This section is beyond the minimum exam wording. The exam still requires accurate subnetting, and speed comes from a repeatable method.'),
      h('Magic number'),
      p('Subtract the interesting mask octet from 256. A /26 mask is 255.255.255.192, so the magic number is 64. Subnets start at 0, 64, 128, and 192. The host 192.168.10.70 falls in 64-127, so the network is 192.168.10.64 and the broadcast is 192.168.10.127.'),
      h('Powers of two'),
      table(['Prefix', 'Mask', 'Block size', 'Usable hosts'], [
        ['/24', '255.255.255.0', '256', '254'],
        ['/25', '255.255.255.128', '128', '126'],
        ['/26', '255.255.255.192', '64', '62'],
        ['/27', '255.255.255.224', '32', '30'],
        ['/28', '255.255.255.240', '16', '14'],
        ['/29', '255.255.255.248', '8', '6'],
        ['/30', '255.255.255.252', '4', '2'],
      ]),
      ul([
        'Find the interesting octet: the first mask octet that is not 255.',
        'The block size is 256 minus that octet.',
        'The network is the host octet rounded down to a multiple of the block size.',
        'The broadcast is the next network minus 1.',
        'Usable hosts are block size minus 2, except /31 and /32.',
      ]),
      note('tip', 'Beyond exam', 'For VLSM, allocate the largest subnet first. A /26, then a /27, then a /30 fit in one /24 only if you start at the correct boundaries.'),
    ],
  },
  vlsm: {
    type: 'deeper',
    title: 'VLSM allocation order',
    blocks: [
      p('This section is beyond the exam checklist. Allocate from the largest host requirement to the smallest, and keep every subnet on its own block boundary. A /26 must start on a multiple of 64. A /30 must start on a multiple of 4. If a smaller subnet is placed first in the middle of a larger block, the larger subnet may no longer fit.'),
      p('Summarization is the reverse skill. 10.1.0.0/24 through 10.1.3.0/24 share the first 22 bits, so the summary is 10.1.0.0/22. A summary that is too short advertises addresses you do not own.'),
    ],
  },
  acls: {
    type: 'deeper',
    title: 'ACL design beyond the first match',
    blocks: [
      p('This section is beyond the exam. The exam expects standard versus extended matching, wildcard masks, placement, and the implicit deny.'),
      ul([
        'Write the most specific permit or deny first. A deny any above a host permit makes the permit unreachable.',
        'Numbered ACLs append new lines. To change order, remove the ACL and rebuild it, or use a named ACL and sequence numbers.',
        'ip access-list resequence NAME 10 10 renumbers entries so you can insert a line later.',
        'Place extended ACLs close to the source and standard ACLs close to the destination.',
        'An ACL applied to VTY lines filters management access. It does not filter transit traffic.',
        'Log only the entries you will actually read. A log keyword on a busy permit can flood the console.',
      ]),
      cli('ip access-list extended WEB\n 10 permit tcp 192.168.10.0 0.0.0.255 host 203.0.113.10 eq 443\n 20 deny ip any any\ninterface gi0/0\n ip access-group WEB in\nshow access-lists WEB', 'Named extended ACL with a specific permit first'),
      note('exam', 'Exam reminder', 'The first match wins. Later lines are ignored after a match.'),
    ],
  },
  qos: {
    type: 'deeper',
    title: 'QoS models, marking, and queues',
    blocks: [
      p('This section is beyond the CCNA QoS objectives. The exam expects classification, marking, queuing, policing, shaping, and trust boundaries.'),
      table(['Model', 'Idea', 'Where it is used'], [
        ['Best effort', 'No differentiation', 'Default Internet forwarding'],
        ['IntServ', 'Per-flow reservation with RSVP', 'Rare on modern enterprise edges'],
        ['DiffServ', 'Mark a class, then give each hop a behavior', 'The practical enterprise model'],
      ]),
      p('DSCP lives in the IP header. EF, decimal 46, is the usual marking for voice. AF classes use assured forwarding code points such as AF41. CS values follow IP precedence. A trust boundary is the point where the network decides whether to trust a marking. A phone may be trusted. A PC is often remarked.'),
      ul([
        'Classification identifies the traffic.',
        'Marking writes CoS, DSCP, or both.',
        'Queuing decides which packet leaves next. LLQ gives a priority queue to voice and still polices that queue.',
        'Policing drops or remarks excess traffic. Shaping buffers excess traffic to a rate.',
      ]),
      note('warn', 'Beyond exam', 'A priority queue without a policer can starve every other class.'),
    ],
  },
  'wireless-principles': {
    type: 'deeper',
    title: 'Wireless RF beyond channel numbers',
    blocks: [
      p('This section is beyond the CCNA wireless objectives. The exam expects SSID, channels, interference, and encryption basics.'),
      p('RSSI is the received signal strength, usually a negative dBm value. A client at -67 dBm is typically usable for voice. Noise floor is the background RF. SNR is the difference between signal and noise. A strong signal with a high noise floor still performs badly.'),
      ul([
        '2.4 GHz channels 1, 6, and 11 do not overlap at 20 MHz. Adjacent channels do.',
        '5 GHz has more nonoverlapping channels. Wider channels, such as 40 or 80 MHz, raise throughput and reduce the number of available channels.',
        'Some 5 GHz channels are DFS channels and must leave if radar is detected.',
        'Co-channel interference is two APs on the same channel that can hear each other. Adjacent-channel interference is overlap between nearby channels.',
        'Raising transmit power enlarges the cell and can increase co-channel interference. Lower power and more APs is often the better design.',
      ]),
      note('tip', 'Beyond exam', 'Design for the client, not the AP. A laptop radio is usually weaker than the AP radio, so the cell edge is set by the client.'),
    ],
  },
  sdn: {
    type: 'deeper',
    title: 'Controller APIs and a real request',
    blocks: [
      p('This section is beyond the exam. The exam expects overlay, underlay, fabric, and northbound versus southbound APIs.'),
      p('A controller exposes a northbound REST API. The example below uses Python and the requests library against a lab controller. Replace the address and token with values from your own lab. Do not put production credentials in a script.'),
      cli('import requests\n\nbase = "https://controller.example/api/v1"\nheaders = {"X-Auth-Token": "LAB-TOKEN", "Accept": "application/json"}\nresponse = requests.get(f"{base}/network-device", headers=headers, timeout=10, verify=False)\nresponse.raise_for_status()\nfor device in response.json()["response"]:\n    print(device["hostname"], device["managementIpAddress"])', 'Python: list devices from a controller API'),
      p('Southbound protocols are how the controller talks to devices: NETCONF, RESTCONF, CLI, or a vendor protocol. The underlay is the IP network between fabric nodes. The overlay carries the virtual networks.'),
    ],
  },
  rest: {
    type: 'deeper',
    title: 'RESTCONF-style GET and PATCH',
    blocks: [
      p('This section is beyond the exam. The exam expects CRUD, verbs, status codes, and JSON.'),
      cli('curl -k -u lab:lab \\\n  -H "Accept: application/yang-data+json" \\\n  https://192.0.2.10/restconf/data/Cisco-IOS-XE-native:native/hostname\n\ncurl -k -u lab:lab -X PATCH \\\n  -H "Content-Type: application/yang-data+json" \\\n  -d \'{"Cisco-IOS-XE-native:hostname":"R1"}\' \\\n  https://192.0.2.10/restconf/data/Cisco-IOS-XE-native:native/hostname', 'RESTCONF read and update of a hostname'),
      p('GET reads. PATCH updates part of a resource. PUT replaces it. A 401 means authentication failed. A 403 means the account is authenticated but not allowed. A 404 means the resource path is wrong. Always check the status before you trust the body.'),
    ],
  },
  'config-mgmt': {
    type: 'deeper',
    title: 'Ansible and a repeatable change',
    blocks: [
      p('This section is beyond the exam. The exam expects you to recognize Ansible, Terraform, Puppet, and Chef.'),
      cli('---\n- name: Set a hostname and save\n  hosts: routers\n  gather_facts: false\n  tasks:\n    - name: Configure hostname\n      cisco.ios.ios_hostname:\n        config:\n          hostname: R1\n        state: merged\n    - name: Save the configuration\n      cisco.ios.ios_config:\n        save_when: modified', 'Ansible playbook for a Cisco IOS hostname'),
      p('Ansible is agentless and usually connects with SSH. The playbook describes the desired state. Terraform is stronger when the task is to declare infrastructure and track it in state. Puppet and Chef are agent-based configuration management tools. Keep secrets in a vault, not in the playbook.'),
    ],
  },
  json: {
    type: 'deeper',
    title: 'Reading nested JSON safely',
    blocks: [
      p('This section is beyond the exam. Parse JSON with a parser, not with string splits. In Python, response.json() returns dictionaries and lists. A missing key should be handled before you print it.'),
      cli('payload = {"hostname": "R1", "interfaces": [{"name": "Gi0/0", "enabled": True}]}\nprint(payload["hostname"])\nprint(payload["interfaces"][0]["name"])', 'Python reads the same keys the JSON lab uses'),
    ],
  },
}

export function applyDeeper(lessons: Lesson[]): Lesson[] {
  return lessons.map((lesson) => {
    const block = deeper[lesson.id]
    if (!block) return lesson
    return { ...lesson, minutes: lesson.minutes + 8, blocks: [...lesson.blocks, block] }
  })
}
