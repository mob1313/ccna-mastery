import type { Lesson } from '../types'
import { cli, diagram, L, note, p, q, table } from './kit'

export const domain4Lessons: Lesson[] = [
  L({
    id: 'nat', domain: 'services', topics: ['4.1'], title: 'Inside source NAT and PAT', level: 'advanced', minutes: 18,
    summary: 'Static NAT, dynamic pools, and PAT overload that lets many inside hosts share one public address.',
    objectives: ['Mark inside and outside interfaces', 'Configure static NAT, a dynamic pool, and PAT', 'Verify translations'],
    blocks: [
      diagram('nat-pat', 'Inside local addresses are translated to inside global addresses on the way out.'),
      table(['Term', 'Meaning'], [
        ['Inside local', 'The private address of the inside host'],
        ['Inside global', 'The public address that represents the inside host'],
        ['Outside local', 'How the outside host appears to the inside network'],
        ['Outside global', 'The real address of the outside host'],
      ]),
      cli('R1(config)# interface gi0/0\nR1(config-if)# ip nat inside\nR1(config)# interface gi0/1\nR1(config-if)# ip nat outside\nR1(config)# ip nat inside source static 192.168.10.10 203.0.113.10\nR1(config)# ip nat pool PUBLIC 203.0.113.20 203.0.113.30 netmask 255.255.255.0\nR1(config)# access-list 1 permit 192.168.10.0 0.0.0.255\nR1(config)# ip nat inside source list 1 pool PUBLIC\n! PAT alternative, used instead of the pool form:\nR1(config)# ip nat inside source list 1 interface gi0/1 overload\nR1# show ip nat translations\nR1# show ip nat statistics', 'Static NAT, a dynamic pool, and PAT'),
      p('Static NAT maps one inside address to one outside address, useful for a public server. Dynamic NAT uses a pool and still maps one-to-one while each translation exists. If the pool is exhausted, later inside hosts are not translated until an entry times out. PAT, or overload, maps many inside hosts to one inside global address by using unique source ports. The blueprint asks for static NAT and pools; PAT is the overload form you will also see in labs.'),
      note('exam', 'overload is the keyword that enables PAT. Without it, a single interface address cannot serve many simultaneous hosts.'),
    ],
    takeaways: ['Mark inside and outside.', 'Static NAT is one-to-one.', 'PAT uses ports to share one public address.'],
    traps: [
      { trap: 'NAT is configured only with an ACL and no interface roles.', reality: 'Interfaces must be marked ip nat inside or ip nat outside.' },
      { trap: 'PAT requires a public address for every inside host.', reality: 'PAT shares one or a few public addresses.' },
    ],
    quiz: [
      q('d4-1', 'Which keyword enables PAT?', ['static', 'overload', 'pool', 'helper'], 1, 'overload enables port address translation.'),
      q('d4-2', 'What is the inside local address?', ['The public address after translation', 'The private address of the inside host', 'The DNS server', 'The default gateway of the ISP'], 1, 'Inside local is the original private address.'),
      q('d4-3', 'Which command verifies active translations?', ['show ip route', 'show ip nat translations', 'show vlan brief', 'show ntp status'], 1, 'show ip nat translations lists the mappings.'),
    ],
    labId: 'lab-nat',
  }),
  L({
    id: 'ntp', domain: 'services', topics: ['4.2'], title: 'NTP client and server mode', level: 'intermediate', minutes: 12,
    summary: 'Synchronize clocks so logs, certificates, and troubleshooting timestamps agree.',
    objectives: ['Configure an NTP client', 'Configure a router as an NTP master', 'Verify synchronization'],
    blocks: [
      p('NTP synchronizes clocks across the network. Accurate time matters for syslog correlation, certificate validity, and security investigations. Stratum measures distance from the reference clock. Stratum 1 is directly attached to a reference. A client is one stratum higher than its server.'),
      cli('R1(config)# ntp server 192.0.2.10\nR2(config)# ntp master 3\nR2(config)# ntp server 192.0.2.10\nR1# show ntp status\nR1# show ntp associations\nR1# show clock detail', 'Client and master'),
      p('ntp server makes the device a client of that address. ntp master lets the device serve time even if it has no upstream source. The optional number is the advertised stratum; ntp master 3 advertises stratum 3. A client becomes one stratum higher than the server it syncs to. Prefer an authenticated, trusted source in production.'),
      note('exam', 'show ntp status tells you whether the clock is synchronized and which stratum the device is using.'),
    ],
    takeaways: ['NTP keeps timestamps consistent.', 'ntp server configures a client.', 'ntp master can serve time locally.'],
    traps: [
      { trap: 'NTP is only for displaying the time to users.', reality: 'Logs, certificates, and event correlation depend on synchronized clocks.' },
      { trap: 'A higher stratum is closer to the reference clock.', reality: 'Lower stratum is closer. Stratum 1 is best.' },
    ],
    quiz: [
      q('d4-4', 'Which command configures a router to learn time from 192.0.2.10?', ['ntp master 192.0.2.10', 'ntp server 192.0.2.10', 'clock set 192.0.2.10', 'sntp disable'], 1, 'ntp server points the client at a time source.'),
      q('d4-5', 'What does a lower NTP stratum indicate?', ['Farther from the reference', 'Closer to the reference clock', 'A failed association', 'A manual clock only'], 1, 'Lower stratum is closer to the source.'),
      q('d4-6', 'Which command shows whether the clock is synchronized?', ['show ntp status', 'show vlan brief', 'show cdp neighbors', 'show ip nat statistics'], 0, 'show ntp status reports synchronization and stratum.'),
    ],
    labId: 'lab-ntp',
  }),
  L({
    id: 'dhcp-dns', domain: 'services', topics: ['4.3'], title: 'The roles of DHCP and DNS', level: 'beginner', minutes: 14,
    summary: 'How clients get addresses and how names become IP addresses.',
    objectives: ['Describe DORA', 'Explain DNS resolution', 'Separate DHCP failure from DNS failure'],
    blocks: [
      diagram('dhcp-dora', 'DHCP Discover, Offer, Request, and Acknowledge.'),
      p('DHCP gives a client an address, mask, gateway, and DNS server. The client broadcasts Discover. A server Offers a lease. The client Requests that offer. The server Acknowledges. Because Discover is a broadcast, a remote server needs a relay.'),
      p('DNS maps names to records. An A record is IPv4. AAAA is IPv6. CNAME is an alias. MX points to a mail server. The client asks its configured resolver; if that resolver does not know the answer, it queries the hierarchy. DHCP and DNS are independent: a client can have an address and still fail to resolve names.'),
      note('exam', 'If a host has a 169.254 address, DHCP failed. If the host can ping an IP but not a name, DNS failed.'),
    ],
    takeaways: ['DHCP assigns addressing parameters.', 'DNS resolves names.', 'Troubleshoot them separately.'],
    traps: [
      { trap: 'DNS assigns IP addresses to clients.', reality: 'DHCP assigns addresses. DNS resolves names.' },
      { trap: 'DHCP Discover is unicast to the server.', reality: 'The initial Discover is a broadcast.' },
    ],
    quiz: [
      q('d4-7', 'What is the correct DHCP order?', ['Offer, Discover, Ack, Request', 'Discover, Offer, Request, Acknowledge', 'Request, Discover, Offer, Ack', 'Ack, Request, Offer, Discover'], 1, 'DORA is Discover, Offer, Request, Acknowledge.'),
      q('d4-8', 'Which DNS record maps a name to an IPv4 address?', ['AAAA', 'MX', 'A', 'CNAME'], 2, 'An A record is IPv4.'),
      q('d4-9', 'A PC can ping 1.1.1.1 but cannot browse by hostname. What failed?', ['DHCP', 'DNS', 'The default gateway', 'The access VLAN'], 1, 'IP works, so name resolution is the problem.'),
    ],
  }),
  L({
    id: 'snmp', domain: 'services', topics: ['4.4'], title: 'SNMP in network operations', level: 'intermediate', minutes: 12,
    summary: 'Managers, agents, MIBs, polls, traps, and the difference between SNMPv2c and SNMPv3.',
    objectives: ['Explain SNMP roles', 'Compare Get, Set, and Trap', 'Describe why SNMPv3 is preferred'],
    blocks: [
      p('SNMP lets a manager collect and sometimes change device state. The agent on the router or switch exposes objects in a MIB. The manager polls with Get. A Set changes a value. A Trap or Inform is sent by the agent when something happens, such as a link down. UDP 161 is used for polls. UDP 162 is used for traps.'),
      table(['Version', 'Security'], [
        ['SNMPv1', 'Community strings in cleartext'],
        ['SNMPv2c', 'Community strings in cleartext; better bulk retrieval'],
        ['SNMPv3', 'Authentication and optional encryption'],
      ]),
      cli('R1(config)# snmp-server community MONITOR RO\nR1(config)# snmp-server host 192.168.10.50 version 2c MONITOR\nR1# show snmp', 'Read-only community example'),
      note('warn', 'A read-write community is dangerous. Prefer SNMPv3 with authentication and privacy.'),
    ],
    takeaways: ['Managers poll agents.', 'Traps are unsolicited alerts.', 'SNMPv3 adds authentication and encryption.'],
    traps: [
      { trap: 'SNMP traps use UDP 161.', reality: 'Traps use UDP 162. Polls use UDP 161.' },
      { trap: 'A community string is equivalent to SNMPv3 encryption.', reality: 'Communities are cleartext passwords.' },
    ],
    quiz: [
      q('d4-10', 'Which SNMP message is sent by the agent without a prior poll?', ['Get', 'Trap', 'Set', 'Walk only'], 1, 'A trap is unsolicited.'),
      q('d4-11', 'Which SNMP version supports authentication and encryption?', ['v1', 'v2c', 'v3', 'All of them'], 2, 'SNMPv3 adds auth and priv.'),
      q('d4-12', 'Which port do SNMP managers use to poll agents?', ['UDP 162', 'UDP 161', 'TCP 22', 'TCP 443'], 1, 'SNMP polling uses UDP 161.'),
    ],
  }),
  L({
    id: 'syslog', domain: 'services', topics: ['4.5'], title: 'Syslog facilities and severity levels', level: 'intermediate', minutes: 12,
    summary: 'Read syslog messages, severity 0 through 7, and the facilities that classify them.',
    objectives: ['Order the eight severity levels', 'Interpret a syslog message', 'Send logs to a collector'],
    blocks: [
      table(['Level', 'Name', 'Meaning'], [
        ['0', 'Emergency', 'System unusable'],
        ['1', 'Alert', 'Immediate action needed'],
        ['2', 'Critical', 'Critical condition'],
        ['3', 'Error', 'Error condition'],
        ['4', 'Warning', 'Warning'],
        ['5', 'Notification', 'Normal but significant'],
        ['6', 'Informational', 'Informational'],
        ['7', 'Debugging', 'Debug detail'],
      ]),
      p('A typical message looks like %LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down. The facility is LINK, the severity is 3, and the mnemonic is UPDOWN. Lower numbers are more severe. logging trap warning sends level 4 and below, which means 0 through 4.'),
      cli('R1(config)# logging host 192.168.10.50\nR1(config)# logging trap informational\nR1(config)# service timestamps log datetime msec\nR1# show logging', 'Send and verify syslog'),
      note('exam', 'Memorize the severity order. Debugging is 7. Emergency is 0.'),
    ],
    takeaways: ['Severity 0 is most severe.', 'Timestamps make logs useful.', 'A collector keeps history after the local buffer wraps.'],
    traps: [
      { trap: 'Level 7 is the most severe.', reality: 'Level 0 is the most severe. Level 7 is debugging.' },
      { trap: 'logging trap debugging sends only debug messages.', reality: 'It sends that level and every more severe level.' },
    ],
    quiz: [
      q('d4-13', 'Which syslog level is most severe?', ['7 debugging', '0 emergency', '5 notification', '3 error'], 1, 'Emergency, level 0, is the most severe.'),
      q('d4-14', 'In %LINEPROTO-5-UPDOWN, what is the severity?', ['LINEPROTO', '5', 'UPDOWN', 'The interface name'], 1, 'The number between the facility and mnemonic is the severity.'),
      q('d4-15', 'Why send logs to a syslog server?', ['To replace NTP', 'To retain and correlate messages centrally', 'To assign IP addresses', 'To elect a root bridge'], 1, 'Central logging preserves and correlates events.'),
    ],
  }),
  L({
    id: 'dhcp-relay', domain: 'services', topics: ['4.6'], title: 'DHCP client and relay', level: 'intermediate', minutes: 14,
    summary: 'Make a router a DHCP client, a DHCP server, or a relay with ip helper-address.',
    objectives: ['Configure ip address dhcp', 'Configure a DHCP pool', 'Relay broadcasts with ip helper-address'],
    blocks: [
      cli('R1(config)# interface gi0/1\nR1(config-if)# ip address dhcp\nR1(config-if)# no shutdown\n\nR2(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10\nR2(config)# ip dhcp pool LAN10\nR2(dhcp-config)# network 192.168.10.0 255.255.255.0\nR2(dhcp-config)# default-router 192.168.10.1\nR2(dhcp-config)# dns-server 192.168.10.53\n\nR3(config)# interface gi0/0\nR3(config-if)# ip helper-address 10.1.1.10', 'Client, server, and relay'),
      p('A DHCP client interface learns its address from a server. A Cisco router can also be the server with a pool. When the client and server are on different subnets, the router interface that receives the Discover must have ip helper-address pointing at the server. The relay converts the broadcast to a unicast and inserts the gateway address so the server can choose the right pool.'),
      note('exam', 'ip helper-address is configured on the interface that receives the client broadcast, not on the server.'),
    ],
    takeaways: ['ip address dhcp makes an interface a client.', 'Pools define network, gateway, and DNS.', 'Helper addresses relay DHCP across subnets.'],
    traps: [
      { trap: 'The helper address is configured on the DHCP server.', reality: 'It is configured on the relay interface facing the clients.' },
      { trap: 'Excluded addresses are configured inside the pool.', reality: 'ip dhcp excluded-address is a global command.' },
    ],
    quiz: [
      q('d4-16', 'Where is ip helper-address configured?', ['On the DHCP server pool', 'On the router interface that receives client broadcasts', 'On the client PC', 'On the DNS server'], 1, 'The relay interface facing the clients needs the helper address.'),
      q('d4-17', 'Which command makes a router interface a DHCP client?', ['ip helper-address', 'ip address dhcp', 'ip dhcp pool', 'service dhcp'], 1, 'ip address dhcp enables client mode.'),
      q('d4-18', 'Why exclude addresses from a DHCP pool?', ['To hide the SSID', 'To keep gateways and servers from being leased', 'To disable NAT', 'To change the OSPF RID'], 1, 'Exclusions protect statically assigned addresses.'),
    ],
    labId: 'lab-dhcp',
  }),
  L({
    id: 'qos', domain: 'services', topics: ['4.7'], title: 'QoS per-hop behavior', level: 'advanced', minutes: 14,
    summary: 'Classification, marking, queuing, congestion, policing, and shaping.',
    objectives: ['Define each PHB action', 'Compare policing and shaping', 'Explain why voice needs priority treatment'],
    blocks: [
      table(['Action', 'What it does'], [
        ['Classification', 'Identifies traffic by ACL, DSCP, CoS, or NBAR'],
        ['Marking', 'Writes a value such as DSCP EF for voice'],
        ['Queuing', 'Places packets into queues with different treatment'],
        ['Congestion management', 'Schedules queues when the link is busy'],
        ['Congestion avoidance', 'Drops earlier, as with WRED, to avoid tail drop'],
        ['Policing', 'Drops or remarks traffic above a rate; can cause bursts of loss'],
        ['Shaping', 'Buffers excess traffic and sends it later to smooth the rate'],
      ]),
      p('Voice is sensitive to delay, jitter, and loss. Networks mark voice as DSCP EF and place it in a priority queue. Bulk backups can be scavenger or best effort. QoS does not create bandwidth; it decides who waits when the link is congested.'),
      note('exam', 'Policing drops or remarks. Shaping buffers and delays. That distinction is a frequent exam question.'),
    ],
    takeaways: ['Classify first, then mark, then queue.', 'Policing drops; shaping buffers.', 'Voice needs low delay and low jitter.'],
    traps: [
      { trap: 'Shaping and policing are the same.', reality: 'Policing drops excess immediately. Shaping queues excess to smooth the rate.' },
      { trap: 'QoS increases the physical link speed.', reality: 'QoS manages contention on the existing link.' },
    ],
    quiz: [
      q('d4-19', 'Which action writes DSCP EF onto a voice packet?', ['Classification', 'Marking', 'Shaping', 'Policing'], 1, 'Marking writes the QoS value.'),
      q('d4-20', 'Which tool buffers excess traffic instead of dropping it immediately?', ['Policing', 'Shaping', 'An ACL deny', 'NAT'], 1, 'Shaping buffers and delays excess traffic.'),
      q('d4-21', 'Why does voice need QoS?', ['It uses more bandwidth than backups', 'It is sensitive to delay, jitter, and loss', 'It cannot use IP', 'It requires VLAN 1'], 1, 'Real-time traffic suffers when it waits behind bulk data.'),
    ],
  }),
  L({
    id: 'ssh', domain: 'services', topics: ['4.8'], title: 'Configure SSH remote access', level: 'intermediate', minutes: 14,
    summary: 'Domain name, RSA keys, local users, and VTY lines that accept only SSH.',
    objectives: ['Generate RSA keys', 'Require local login on VTY lines', 'Restrict transport to SSH'],
    blocks: [
      cli('R1(config)# ip domain-name lab.local\nR1(config)# crypto key generate rsa modulus 2048\nR1(config)# username admin secret Str0ngPass\nR1(config)# ip ssh version 2\nR1(config)# line vty 0 4\nR1(config-line)# login local\nR1(config-line)# transport input ssh\nR1# show ip ssh\nR1# show running-config | section line vty', 'SSH checklist'),
      p('SSH needs a hostname other than the default, a domain name, and RSA keys. login local tells the VTY lines to use the local username database. transport input ssh blocks Telnet. An enable secret protects privileged mode. For production, combine this with AAA and an ACL that limits who can reach the VTY lines.'),
      note('exam', 'If crypto key generate rsa says a domain name is required, configure ip domain-name first.'),
    ],
    takeaways: ['SSH needs keys and a domain name.', 'VTY lines should use login local or AAA.', 'transport input ssh disables Telnet.'],
    traps: [
      { trap: 'Setting a VTY password is enough for SSH.', reality: 'SSH also needs RSA keys, and login local or AAA is the usual CCNA method.' },
      { trap: 'transport input all is the secure choice.', reality: 'It still allows Telnet. Use transport input ssh.' },
    ],
    quiz: [
      q('d4-22', 'Which command restricts VTY access to SSH?', ['transport input telnet', 'transport input ssh', 'login', 'exec-timeout 0'], 1, 'transport input ssh allows only SSH.'),
      q('d4-23', 'What must exist before RSA keys can be generated?', ['A default route', 'A domain name', 'An OSPF process', 'A VLAN'], 1, 'crypto key generate rsa requires a domain name.'),
      q('d4-24', 'Which login method uses local usernames on the VTY lines?', ['login', 'login local', 'no login', 'password only'], 1, 'login local checks the local username database.'),
    ],
    labId: 'lab-ssh',
  }),
  L({
    id: 'tftp-ftp', domain: 'services', topics: ['4.9'], title: 'TFTP and FTP for files and images', level: 'beginner', minutes: 10,
    summary: 'When networks use TFTP or FTP to move configurations and IOS images.',
    objectives: ['Compare TFTP and FTP', 'Describe common network uses', 'Recognize the security limits of both'],
    blocks: [
      table(['Protocol', 'Transport', 'Authentication', 'Typical use'], [
        ['TFTP', 'UDP 69', 'None', 'Simple image or config transfer on a trusted LAN'],
        ['FTP', 'TCP 20/21', 'Username and password, still cleartext', 'Larger transfers with a login'],
      ]),
      p('Administrators copy running-config or an IOS image to a server before an upgrade. TFTP is simple and common in labs, but it has no encryption and no strong authentication. FTP adds a login but still sends credentials in cleartext. Prefer SCP or SFTP when the path is not fully trusted. v2.0 of the exam names those secure transfers explicitly.'),
      cli('R1# copy running-config tftp\nR1# copy tftp flash:', 'Classic transfer commands'),
      note('exam', 'TFTP uses UDP 69. FTP uses TCP 21 for control and TCP 20 for data in active mode.'),
    ],
    takeaways: ['TFTP is simple and unauthenticated.', 'FTP adds a login but is not encrypted.', 'Use secure transfer when the network is not trusted.'],
    traps: [
      { trap: 'TFTP is safer than FTP because it uses UDP.', reality: 'TFTP has no authentication. Neither protocol encrypts data.' },
      { trap: 'FTP and SFTP are the same protocol.', reality: 'SFTP is SSH file transfer. FTP is a separate cleartext protocol.' },
    ],
    quiz: [
      q('d4-25', 'Which transport does TFTP use?', ['TCP 21', 'UDP 69', 'TCP 22', 'UDP 161'], 1, 'TFTP uses UDP 69.'),
      q('d4-26', 'What is the main security weakness of TFTP?', ['It cannot transfer files', 'It has no authentication or encryption', 'It requires OSPF', 'It only works on VLAN 1'], 1, 'TFTP is unauthenticated and cleartext.'),
      q('d4-27', 'Which protocol adds a username and password to file transfer but still sends them in cleartext?', ['TFTP', 'FTP', 'SFTP', 'SCP'], 1, 'FTP authenticates but does not encrypt.'),
    ],
  }),
]
