import type { Lesson } from '../types'
import { cli, L, note, p, q, table } from './kit'

export const v2Lessons: Lesson[] = [
  L({
    id: 'ospfv3', domain: 'bridge', topics: ['v2-3.3'], title: 'OSPFv3 for IPv6', level: 'advanced', minutes: 14,
    summary: 'v2.0 adds single-area OSPFv3. Learn the interface-based configuration and neighbor checks.',
    objectives: ['Enable OSPFv3 on interfaces', 'Explain router ID requirements', 'Verify IPv6 OSPF neighbors'],
    blocks: [
      p('CCNA v2.0, first tested February 3, 2027, adds OSPFv3 for IPv6. OSPFv3 still uses areas, hello packets, and a router ID, but the router ID remains a 32-bit value even on an IPv6-only router. Configuration is usually applied on the interface rather than with network statements.'),
      cli('R1(config)# ipv6 unicast-routing\nR1(config)# ipv6 router ospf 1\nR1(config-rtr)# router-id 1.1.1.1\nR1(config)# interface gi0/0\nR1(config-if)# ipv6 ospf 1 area 0\nR1# show ipv6 ospf neighbor\nR1# show ipv6 route ospf', 'Single-area OSPFv3'),
      note('exam', 'If the exam date is on or after February 3, 2027, study OSPFv3 as well as OSPFv2.'),
    ],
    takeaways: ['OSPFv3 routes IPv6.', 'Enable it per interface.', 'Router ID is still 32 bits.'],
    traps: [
      { trap: 'OSPFv3 uses an IPv6 router ID.', reality: 'The router ID is still a 32-bit dotted-decimal value.' },
      { trap: 'OSPFv2 network statements enable OSPFv3.', reality: 'OSPFv3 is enabled on the interface.' },
    ],
    quiz: [
      q('v2-1', 'Where is OSPFv3 usually enabled?', ['With an IPv4 network statement only', 'On the interface', 'On the VTY line', 'In the DHCP pool'], 1, 'OSPFv3 is enabled per interface.'),
      q('v2-2', 'What format does an OSPFv3 router ID use?', ['An IPv6 address', 'A 32-bit dotted-decimal ID', 'A MAC address', 'An SSID'], 1, 'The RID remains 32 bits.'),
      q('v2-3', 'Which command verifies OSPFv3 neighbors?', ['show ip ospf neighbor', 'show ipv6 ospf neighbor', 'show vlan brief', 'show standby'], 1, 'Use the IPv6 OSPF neighbor command.'),
    ],
  }),
  L({
    id: 'secure-transfer', domain: 'bridge', topics: ['v2-4.2'], title: 'SFTP and SCP file transfer', level: 'intermediate', minutes: 10,
    summary: 'v2.0 expects secure movement of configs and images with SFTP or SCP.',
    objectives: ['Compare SCP and SFTP with TFTP and FTP', 'Explain why SSH underpins both', 'Recognize a secure copy workflow'],
    blocks: [
      p('SCP and SFTP both ride on SSH, so they authenticate and encrypt. SCP is a secure copy. SFTP is a full file-transfer session with directory operations. Both are preferred over TFTP and FTP when images or configurations cross an untrusted path. The device still needs SSH enabled and a reachable server.'),
      table(['Protocol', 'Encrypted', 'Typical job'], [
        ['TFTP', 'No', 'Simple lab transfer'],
        ['FTP', 'No', 'Authenticated but cleartext transfer'],
        ['SCP', 'Yes', 'Copy a file securely'],
        ['SFTP', 'Yes', 'Interactive secure file transfer'],
      ]),
      note('exam', 'v1.1 asks about TFTP and FTP. v2.0 asks about SFTP and SCP.'),
    ],
    takeaways: ['SCP and SFTP use SSH.', 'They encrypt configs and images in transit.', 'TFTP and FTP do not.'],
    traps: [
      { trap: 'SFTP is the same as FTP.', reality: 'SFTP is SSH File Transfer Protocol, not FTP over a different port.' },
      { trap: 'SCP does not need SSH keys or credentials.', reality: 'SCP depends on SSH authentication.' },
    ],
    quiz: [
      q('v2-4', 'Which protocols encrypt file transfer with SSH?', ['TFTP and FTP', 'SCP and SFTP', 'SNMP and syslog', 'CDP and LLDP'], 1, 'SCP and SFTP use SSH.'),
      q('v2-5', 'Why prefer SCP over TFTP for an IOS image across a WAN?', ['SCP is unauthenticated', 'SCP encrypts and authenticates the transfer', 'TFTP is slower only', 'SCP uses UDP 69'], 1, 'SCP protects the image in transit.'),
      q('v2-6', 'What must be working before SCP can succeed?', ['OSPF DR election', 'SSH access to the device or server', 'A voice VLAN', 'WEP'], 1, 'SCP depends on SSH.'),
    ],
  }),
  L({
    id: 'dns-records', domain: 'bridge', topics: ['v2-4.4'], title: 'Diagnose DNS records', level: 'intermediate', minutes: 12,
    summary: 'A, AAAA, CNAME, MX, NS, and PTR records, and the failures each one causes.',
    objectives: ['Match each record type to its job', 'Diagnose a name-resolution failure', 'Use client lookup tools'],
    blocks: [
      table(['Record', 'Maps', 'Failure symptom'], [
        ['A', 'Name to IPv4', 'IPv4 site unreachable by name'],
        ['AAAA', 'Name to IPv6', 'IPv6 site unreachable by name'],
        ['CNAME', 'Alias to canonical name', 'Alias fails even if the real name works'],
        ['MX', 'Domain to mail server', 'Mail delivery fails'],
        ['NS', 'Zone to authoritative server', 'The zone cannot be resolved'],
        ['PTR', 'IP to name', 'Reverse lookup fails'],
      ]),
      p('If a user can ping the IP but not the name, query DNS. If the A record is missing or points to the wrong address, web access by name fails. If MX is wrong, mail fails while the website still works. Use nslookup or dig to compare the answer with the intended record.'),
      note('exam', 'v2.0 asks you to diagnose DNS records, not only to explain that DNS exists.'),
    ],
    takeaways: ['Each record type has a job.', 'Match the symptom to the record.', 'Verify with nslookup or dig.'],
    traps: [
      { trap: 'A missing MX record breaks web browsing.', reality: 'MX affects mail. Web access uses A or AAAA.' },
      { trap: 'PTR records are required for a client to open a website.', reality: 'Forward lookups use A or AAAA. PTR is reverse lookup.' },
    ],
    quiz: [
      q('v2-7', 'Which record is required for mail delivery to a domain?', ['A', 'MX', 'PTR', 'CNAME only'], 1, 'MX identifies the mail exchanger.'),
      q('v2-8', 'Which record maps an IPv6 address to a name in reverse?', ['AAAA', 'PTR', 'NS', 'MX'], 1, 'PTR is the reverse record. AAAA is the forward IPv6 record.'),
      q('v2-9', 'A website fails by name but works by IP. Which record should you check first?', ['MX', 'A or AAAA', 'PTR only', 'NS only if the IP works'], 1, 'Forward name resolution uses A or AAAA.'),
    ],
  }),
  L({
    id: 'storm-ra', domain: 'bridge', topics: ['v2-4.7'], title: 'Storm control and RA Guard', level: 'advanced', minutes: 12,
    summary: 'v2.0 Layer 2 security adds storm control and IPv6 RA Guard.',
    objectives: ['Explain broadcast and multicast storm control', 'Describe RA Guard', 'Place both features on access ports'],
    blocks: [
      p('A traffic storm floods a LAN with broadcasts, multicasts, or unknown unicasts and can exhaust switch CPU and links. Storm control sets a threshold on a port and drops or shuts the port when the rate is exceeded. RA Guard drops rogue IPv6 Router Advertisements on ports that should not send them, which stops a host from becoming a fake default gateway.'),
      cli('SW1(config)# interface gi0/3\nSW1(config-if)# storm-control broadcast level 10.00\nSW1(config-if)# storm-control action shutdown\nSW1(config-if)# ipv6 nd raguard', 'Access-port protections'),
      note('exam', 'These two features are named on the v2.0 blueprint alongside DHCP snooping, DAI, and port security.'),
    ],
    takeaways: ['Storm control limits flood traffic.', 'RA Guard blocks rogue IPv6 advertisements.', 'Both belong on the access edge.'],
    traps: [
      { trap: 'RA Guard is an IPv4 DHCP feature.', reality: 'RA Guard filters IPv6 Router Advertisements.' },
      { trap: 'Storm control replaces spanning tree.', reality: 'Storm control limits rates. STP prevents loops.' },
    ],
    quiz: [
      q('v2-10', 'What does storm control limit?', ['OSPF cost', 'Excessive broadcast, multicast, or unknown unicast rates', 'NTP stratum', 'JSON size'], 1, 'Storm control caps flood traffic.'),
      q('v2-11', 'What does RA Guard block?', ['Rogue IPv6 Router Advertisements', 'IPv4 DHCP offers only', 'CDP frames', 'SSH sessions'], 0, 'RA Guard drops unauthorized RAs.'),
      q('v2-12', 'Where should RA Guard usually be applied?', ['On ports facing hosts that should not send RAs', 'Only on the ISP router', 'On loopback interfaces', 'On the DNS server'], 0, 'Access ports toward hosts should not source RAs.'),
    ],
  }),
  L({
    id: 'agentic-ai', domain: 'bridge', topics: ['v2-5.1', 'v2-5.2'], title: 'Agentic AI and prompt selection', level: 'intermediate', minutes: 14,
    summary: 'v2.0 adds agentic AI roles and the skill of choosing a safe, specific prompt.',
    objectives: ['Describe agentic AI in operations', 'Select a prompt with classification, format, persona, and instructions', 'Keep secrets out of prompts'],
    blocks: [
      p('Agentic AI can plan a task, call tools, and propose or execute multi-step operations, such as collecting show output and drafting a remediation. A digital assistant still needs guardrails: least privilege, human approval for changes, and verification. When you prompt a generative system, include the data classification, the output format, the persona, and the exact instructions. Do not paste passwords, private keys, or customer data into a public model.'),
      table(['Prompt part', 'Example'], [
        ['Data classification', 'This output is internal. Do not include secrets.'],
        ['Persona', 'Act as a CCNA-level network engineer.'],
        ['Instructions', 'Find the duplex mismatch and list the two show commands that prove it.'],
        ['Output format', 'Return a numbered checklist, no extra prose.'],
      ]),
      note('exam', 'The best prompt is specific, constrained, and safe. A vague prompt produces vague or unsafe output.'),
    ],
    takeaways: ['Agentic AI can chain operational steps.', 'Humans still approve changes.', 'Good prompts state classification, format, persona, and instructions.'],
    traps: [
      { trap: 'A longer prompt is always better.', reality: 'A precise prompt is better than a vague long one.' },
      { trap: 'It is safe to paste enable secrets into a public AI tool.', reality: 'Secrets and sensitive data must stay out of unapproved tools.' },
    ],
    quiz: [
      q('v2-13', 'What is a defining trait of agentic AI?', ['It only stores syslog', 'It can plan and use tools across multiple steps', 'It replaces IP addressing', 'It is a cabling standard'], 1, 'Agentic systems can plan and act across steps.'),
      q('v2-14', 'Which prompt element tells the model how to structure the answer?', ['Output format', 'Native VLAN', 'OSPF cost', 'PoE budget'], 0, 'Output format specifies the structure.'),
      q('v2-15', 'What must stay out of a public generative AI prompt?', ['A generic symptom description', 'Passwords and private keys', 'The name of a show command', 'A request for a checklist'], 1, 'Secrets must not be pasted into unapproved tools.'),
    ],
  }),
  L({
    id: 'mgmt-approaches', domain: 'bridge', topics: ['v2-5.3'], title: 'Five ways to manage a network', level: 'intermediate', minutes: 10,
    summary: 'Device-based, cloud-based, controller-based, automation-based, and infrastructure as code.',
    objectives: ['Describe each management approach', 'Choose an approach for a given scenario', 'Relate the approaches to v1.1 automation topics'],
    blocks: [
      table(['Approach', 'How it works', 'Best fit'], [
        ['Device-based', 'CLI or GUI on each box', 'Small labs and emergency recovery'],
        ['Cloud-based', 'Devices report to a cloud dashboard', 'Distributed sites with simple operations'],
        ['Controller-based', 'A controller holds policy', 'Campus wireless and fabric designs'],
        ['Automation-based', 'Scripts or tools apply changes', 'Repeatable operational tasks'],
        ['Infrastructure as code', 'Desired state lives in versioned files', 'Auditable, repeatable builds'],
      ]),
      p('These approaches can coexist. A site may use a controller for wireless, Ansible for switch baselines, and console CLI when the network is down. v2.0 asks you to recognize the approaches, not to master every product.'),
      note('exam', 'Infrastructure as code means the desired state is stored and reviewed like software.'),
    ],
    takeaways: ['Know the five management approaches.', 'They can be combined.', 'IaC stores desired state in version control.'],
    traps: [
      { trap: 'Cloud-managed devices need no local recovery path.', reality: 'Keep console or out-of-band access for failures.' },
      { trap: 'Device-based management scales cleanly to thousands of switches.', reality: 'Per-device management does not scale well.' },
    ],
    quiz: [
      q('v2-16', 'Which approach stores desired state in versioned files?', ['Device-based CLI only', 'Infrastructure as code', 'A single Telnet session', 'Manual sticky notes'], 1, 'IaC keeps desired state in versioned files.'),
      q('v2-17', 'Which approach is best for emergency recovery when the controller is unreachable?', ['Cloud dashboard only', 'Device-based console access', 'A generative prompt only', 'DNS'], 1, 'Console access works when management planes fail.'),
      q('v2-18', 'A cloud dashboard that configures many branch APs is which approach?', ['Cloud-based', 'Only device-based', 'Only OSPF', 'Only TFTP'], 0, 'Cloud-based management uses a hosted dashboard.'),
    ],
  }),
]
