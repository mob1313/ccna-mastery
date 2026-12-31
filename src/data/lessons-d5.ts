import type { Lesson } from '../types'
import { cli, diagram, L, note, p, q, table, ul } from './kit'

export const domain5Lessons: Lesson[] = [
  L({
    id: 'security-concepts', domain: 'security', topics: ['5.1'], title: 'Threats, vulnerabilities, exploits, and mitigations', level: 'beginner', minutes: 12,
    summary: 'The vocabulary the exam uses for security questions, plus the controls that reduce risk.',
    objectives: ['Define threat, vulnerability, exploit, and mitigation', 'Give a network example of each', 'Match common attacks to controls'],
    blocks: [
      table(['Term', 'Meaning', 'Example'], [
        ['Threat', 'A potential cause of harm', 'An attacker scanning for open Telnet'],
        ['Vulnerability', 'A weakness that can be exploited', 'Telnet enabled with a weak password'],
        ['Exploit', 'The method that uses the weakness', 'A password spray against the VTY lines'],
        ['Mitigation', 'A control that reduces risk', 'SSH only, strong secrets, and a VTY ACL'],
      ]),
      ul([
        'Malware: virus, worm, trojan, ransomware.',
        'Social engineering: phishing that tricks a user into revealing credentials.',
        'Denial of service: exhausting a link, CPU, or application.',
        'Man-in-the-middle: intercepting traffic on a path the victim trusts.',
        'Reconnaissance: scanning and enumeration before an attack.',
      ]),
      p('Defense in depth uses several controls: physical security, device hardening, segmentation, encryption, AAA, monitoring, and user training. No single control is enough.'),
      note('exam', 'A vulnerability is the weakness. An exploit is the use of that weakness. A mitigation reduces the chance or impact.'),
    ],
    takeaways: ['Know the four core terms.', 'Attacks map to specific controls.', 'Defense in depth layers controls.'],
    traps: [
      { trap: 'A threat and a vulnerability are the same thing.', reality: 'A threat is the danger. A vulnerability is the weakness.' },
      { trap: 'One firewall removes the need for other controls.', reality: 'Security needs layered controls.' },
    ],
    quiz: [
      q('d5-1', 'An unpatched service is best described as a:', ['Threat actor', 'Vulnerability', 'Mitigation', 'Policy'], 1, 'The unpatched service is the weakness.'),
      q('d5-2', 'Replacing Telnet with SSH is a:', ['Threat', 'Exploit', 'Mitigation', 'Vulnerability'], 2, 'SSH mitigates credential sniffing on the management path.'),
      q('d5-3', 'Phishing is primarily which kind of attack?', ['RF interference', 'Social engineering', 'A routing loop', 'A duplex mismatch'], 1, 'Phishing manipulates people.'),
    ],
  }),
  L({
    id: 'security-program', domain: 'security', topics: ['5.2'], title: 'Security program elements', level: 'beginner', minutes: 10,
    summary: 'User awareness, training, and physical access control as parts of a security program.',
    objectives: ['Explain why awareness training matters', 'Describe physical access controls', 'Place people and process beside technical controls'],
    blocks: [
      p('A security program is more than ACLs. Users need awareness training so they recognize phishing, tailgating, and unsafe USB devices. Administrators need role-based training so they do not share enable secrets or leave default passwords. Physical access control protects consoles, switches, and cabling: locked rooms, badge readers, cameras, and visitor logs.'),
      ul([
        'Awareness: recognize threats and report them.',
        'Training: teach the specific safe procedure for a role.',
        'Physical control: prevent unauthorized people from touching the equipment.',
        'Policy: define acceptable use, password rules, and incident response.',
      ]),
      note('exam', 'If an attacker can reach the console port, network ACLs will not save the device. Physical security is part of the program.'),
    ],
    takeaways: ['People are part of the control set.', 'Physical access can bypass network controls.', 'Training must be specific, not only a poster.'],
    traps: [
      { trap: 'Technical controls make physical security optional.', reality: 'Console and hardware access can defeat remote controls.' },
      { trap: 'Awareness and training are the same activity.', reality: 'Awareness builds recognition. Training teaches how to perform a task safely.' },
    ],
    quiz: [
      q('d5-4', 'Which control stops an unauthorized person from connecting to a console port?', ['An OSPF password', 'Physical access control', 'A DNS record', 'PortFast'], 1, 'Physical security protects local access.'),
      q('d5-5', 'What is the goal of user awareness training?', ['To configure EtherChannel', 'To help users recognize and report threats', 'To replace MFA', 'To assign VLANs'], 1, 'Awareness helps users spot and report attacks.'),
      q('d5-6', 'Which item belongs in a security program?', ['Only firewall rules', 'Awareness, training, physical control, and policy', 'Only NAT', 'Only wireless channels'], 1, 'A program combines people, process, and technology.'),
    ],
  }),
  L({
    id: 'local-passwords', domain: 'security', topics: ['5.3'], title: 'Local passwords and device access control', level: 'intermediate', minutes: 14,
    summary: 'Console, enable secret, local users, and service password-encryption.',
    objectives: ['Secure console and privileged access', 'Create local users', 'Verify that secrets are not stored in cleartext'],
    blocks: [
      cli('R1(config)# enable secret Str0ngEnable\nR1(config)# service password-encryption\nR1(config)# username admin privilege 15 secret Str0ngUser\nR1(config)# line console 0\nR1(config-line)# login local\nR1(config-line)# exec-timeout 5 0\nR1(config)# line vty 0 4\nR1(config-line)# login local\nR1(config-line)# transport input ssh', 'Local access control'),
      p('enable secret is hashed and preferred over enable password. Local usernames with secret are hashed. service password-encryption obfuscates remaining cleartext passwords, but it is weak and does not replace secrets. login local on console and VTY requires a username. exec-timeout logs out idle sessions. A banner warns unauthorized users.'),
      note('exam', 'If both enable secret and enable password are configured, the secret is used.'),
    ],
    takeaways: ['Prefer enable secret and username secret.', 'Require login on console and VTY.', 'Timeouts and banners are part of hardening.'],
    traps: [
      { trap: 'service password-encryption provides strong hashing.', reality: 'It is weak obfuscation. Use secret commands.' },
      { trap: 'A console line needs no protection because it is local.', reality: 'Anyone with physical access can use an unprotected console.' },
    ],
    quiz: [
      q('d5-7', 'Which command stores a hashed privileged password?', ['enable password', 'enable secret', 'password cisco', 'service password-encryption'], 1, 'enable secret stores a hash.'),
      q('d5-8', 'Which line command requires a local username and secret?', ['login', 'login local', 'no login', 'transport input all'], 1, 'login local uses the local user database.'),
      q('d5-9', 'What does exec-timeout do?', ['Sets the OSPF dead timer', 'Logs out an idle session', 'Changes the native VLAN', 'Enables NAT'], 1, 'exec-timeout disconnects idle management sessions.'),
    ],
    labId: 'lab-passwords',
  }),
  L({
    id: 'password-policy', domain: 'security', topics: ['5.4'], title: 'Password policy and alternatives', level: 'beginner', minutes: 10,
    summary: 'Management, complexity, MFA, certificates, and biometrics.',
    objectives: ['List password policy elements', 'Explain MFA', 'Compare certificates and biometrics to passwords'],
    blocks: [
      p('A password policy covers length, complexity, history, expiration, lockout, and how secrets are stored and shared. Passwords alone are weak because they can be guessed, reused, or phished. Multifactor authentication requires something you know plus something you have or are, such as a password and a phone prompt. Certificates prove identity with public-key cryptography and are common for devices and VPN clients. Biometrics use a physical trait; they should be combined with another factor because a copied biometric is hard to revoke.'),
      ul([
        'Do not reuse passwords across systems.',
        'Store secrets in a manager, not in a shared spreadsheet.',
        'Prefer MFA for remote access and administrator accounts.',
        'Rotate credentials after a suspected compromise.',
      ]),
      note('exam', 'MFA needs two different factor types. Two passwords are not MFA.'),
    ],
    takeaways: ['Policy covers creation, storage, and lockout.', 'MFA combines different factor types.', 'Certificates and biometrics are password alternatives, not magic.'],
    traps: [
      { trap: 'A long password and a second password are MFA.', reality: 'MFA requires different factor types.' },
      { trap: 'Biometrics can be reset like a password.', reality: 'A compromised biometric is difficult to revoke.' },
    ],
    quiz: [
      q('d5-10', 'Which pair is multifactor authentication?', ['Two passwords', 'Password and a hardware token', 'Username and password', 'Two security questions'], 1, 'A token is a different factor from a password.'),
      q('d5-11', 'What does a certificate provide?', ['A VLAN ID', 'Cryptographic proof of identity', 'A DHCP lease', 'A spanning-tree priority'], 1, 'Certificates bind an identity to a public key.'),
      q('d5-12', 'Why is password reuse dangerous?', ['It increases OSPF cost', 'A leak on one site compromises other sites', 'It disables SSH', 'It changes the native VLAN'], 1, 'Reuse spreads the impact of one stolen password.'),
    ],
  }),
  L({
    id: 'vpn', domain: 'security', topics: ['5.5'], title: 'IPsec remote-access and site-to-site VPNs', level: 'advanced', minutes: 14,
    summary: 'How IPsec protects traffic, and how remote-access VPNs differ from site-to-site VPNs.',
    objectives: ['Describe IPsec confidentiality, integrity, and authentication', 'Compare remote-access and site-to-site VPNs', 'Recognize tunnel versus transport mode'],
    blocks: [
      p('A VPN creates a protected path across an untrusted network. IPsec can provide confidentiality with encryption, integrity with a hash, and authentication of the peers. IKE negotiates the security associations. ESP is the protocol that carries protected user data.'),
      table(['Type', 'Who connects', 'Typical use'], [
        ['Site-to-site', 'Two gateways', 'Branch office to headquarters'],
        ['Remote access', 'A user device to a gateway', 'An employee working from home'],
      ]),
      p('In tunnel mode, the entire original packet is encapsulated and protected. That is the usual site-to-site choice. In transport mode, only the payload is protected and the original IP header remains. Remote-access clients often use TLS or IPsec from a software client. The exam expects you to know the purpose and the difference, not a full crypto configuration.'),
      note('exam', 'Site-to-site connects networks. Remote access connects a user device to a network.'),
    ],
    takeaways: ['IPsec protects confidentiality, integrity, and authenticity.', 'Site-to-site joins networks.', 'Remote access joins a user to a network.'],
    traps: [
      { trap: 'A VPN replaces the need for authentication.', reality: 'The VPN still authenticates peers or users.' },
      { trap: 'Site-to-site and remote access are the same design.', reality: 'One joins gateways. The other joins a client device.' },
    ],
    quiz: [
      q('d5-13', 'Which VPN type connects a branch router to a headquarters router?', ['Remote access', 'Site-to-site', 'Split DNS', 'GRE without protection only'], 1, 'Site-to-site connects networks through gateways.'),
      q('d5-14', 'Which IPsec mode encapsulates the entire original packet?', ['Transport', 'Tunnel', 'Native', 'Access'], 1, 'Tunnel mode protects the whole original packet.'),
      q('d5-15', 'What does IPsec encryption provide?', ['Confidentiality', 'A shorter routing table', 'PoE', 'MAC learning'], 0, 'Encryption provides confidentiality.'),
    ],
  }),
  L({
    id: 'acls', domain: 'security', topics: ['5.6'], title: 'Standard and extended ACLs', level: 'advanced', minutes: 20,
    summary: 'Wildcard masks, numbered and named ACLs, placement, and the implicit deny.',
    objectives: ['Write standard and extended ACL entries', 'Place ACLs correctly', 'Verify with show access-lists'],
    blocks: [
      diagram('acl-flow', 'An ACL is processed top to bottom. The first match wins. If nothing matches, the implicit deny drops the packet.'),
      p('A standard ACL filters on source address only. Place it close to the destination. An extended ACL can match source, destination, protocol, and ports. Place it close to the source so unwanted traffic is dropped early. Numbered standard ACLs are 1-99 and 1300-1999. Extended ACLs are 100-199 and 2000-2699. Named ACLs are easier to edit.'),
      cli('R1(config)# access-list 10 permit 192.168.10.0 0.0.0.255\nR1(config)# ip access-list extended WEB-ONLY\nR1(config-ext-nacl)# permit tcp 192.168.10.0 0.0.0.255 any eq 443\nR1(config-ext-nacl)# deny ip any any\nR1(config)# interface gi0/0\nR1(config-if)# ip access-group WEB-ONLY in\nR1# show access-lists', 'Standard and named extended ACLs'),
      p('The wildcard 0.0.0.255 matches a /24. host 10.1.1.1 is the same as 10.1.1.1 0.0.0.0. any is 0.0.0.0 255.255.255.255. Every ACL ends with an invisible deny ip any any. If you need other traffic to pass, add an explicit permit at the end.'),
      note('exam', 'One ACL per interface, per protocol, per direction. Editing a numbered ACL usually means recreating it; named ACLs support sequence numbers.'),
    ],
    takeaways: ['First match wins.', 'Standard filters source; extended filters more fields.', 'Remember the implicit deny.'],
    traps: [
      { trap: 'An ACL with only deny statements still permits other traffic.', reality: 'The implicit deny drops everything that was not permitted.' },
      { trap: 'Standard ACLs should be placed close to the source.', reality: 'Standard ACLs are placed close to the destination because they cannot match the destination.' },
    ],
    quiz: [
      q('d5-16', 'What happens to a packet that matches no ACL entry?', ['It is permitted', 'It is denied by the implicit deny', 'It is logged and forwarded', 'It is NATed'], 1, 'The implicit deny drops unmatched packets.'),
      q('d5-17', 'Which ACL type can match destination port 443?', ['Standard', 'Extended', 'Both equally', 'Neither'], 1, 'Extended ACLs can match protocol and ports.'),
      q('d5-18', 'Where should a standard ACL usually be placed?', ['Close to the source', 'Close to the destination', 'On every switch port', 'Only on VLAN 1'], 1, 'Standard ACLs belong close to the destination.'),
    ],
    labId: 'lab-acl',
  }),
  L({
    id: 'l2-security', domain: 'security', topics: ['5.7'], title: 'Port security, DHCP snooping, and DAI', level: 'advanced', minutes: 18,
    summary: 'Protect the access edge against MAC flooding, rogue DHCP, and ARP spoofing.',
    objectives: ['Configure port security', 'Enable DHCP snooping and trusted ports', 'Enable DAI on a VLAN'],
    blocks: [
      cli('SW1(config)# interface gi0/3\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport port-security\nSW1(config-if)# switchport port-security maximum 2\nSW1(config-if)# switchport port-security violation restrict\nSW1(config-if)# switchport port-security mac-address sticky\n\nSW1(config)# ip dhcp snooping\nSW1(config)# ip dhcp snooping vlan 10\nSW1(config)# interface gi0/1\nSW1(config-if)# ip dhcp snooping trust\n\nSW1(config)# ip arp inspection vlan 10\nSW1# show port-security interface gi0/3\nSW1# show ip dhcp snooping\nSW1# show ip arp inspection', 'Layer 2 security'),
      ul([
        'Port security limits MAC addresses on an access port. Violation modes are protect, restrict, and shutdown. Shutdown err-disables the port.',
        'DHCP snooping drops server messages on untrusted ports. Uplinks and the real DHCP server port are trusted.',
        'DAI checks ARP against the DHCP snooping binding table and drops spoofed ARP.',
      ]),
      note('exam', 'DAI depends on DHCP snooping bindings for dynamically addressed hosts. Trusted ports are usually uplinks, not user access ports.'),
    ],
    takeaways: ['Port security limits who can use an access port.', 'DHCP snooping blocks rogue servers.', 'DAI blocks ARP spoofing.'],
    traps: [
      { trap: 'All ports should be DHCP snooping trusted.', reality: 'Only ports toward legitimate servers or uplinks are trusted.' },
      { trap: 'Port security works the same on trunks as on access ports in every CCNA scenario.', reality: 'CCNA port security is applied to access ports.' },
    ],
    quiz: [
      q('d5-19', 'Which violation mode err-disables the port?', ['protect', 'restrict', 'shutdown', 'monitor'], 2, 'shutdown is the default and err-disables the port.'),
      q('d5-20', 'Which ports should be DHCP snooping trusted?', ['User access ports', 'Ports toward the legitimate DHCP server or uplink', 'All ports', 'Only unused ports'], 1, 'Trusted ports are the ones that may send server messages.'),
      q('d5-21', 'What does DAI inspect?', ['OSPF hellos', 'ARP packets', 'DNS queries', 'STP BPDUs'], 1, 'Dynamic ARP Inspection validates ARP.'),
    ],
    labId: 'lab-l2sec',
  }),
  L({
    id: 'aaa', domain: 'security', topics: ['5.8'], title: 'Authentication, authorization, and accounting', level: 'intermediate', minutes: 12,
    summary: 'The three AAA functions and how TACACS+ and RADIUS apply them.',
    objectives: ['Define authentication, authorization, and accounting', 'Compare TACACS+ and RADIUS', 'Explain why AAA beats shared local passwords'],
    blocks: [
      table(['Function', 'Question it answers', 'Example'], [
        ['Authentication', 'Who are you?', 'Username, password, certificate, MFA'],
        ['Authorization', 'What may you do?', 'Privilege level, command set, VLAN assignment'],
        ['Accounting', 'What did you do?', 'Login time, commands, session duration'],
      ]),
      p('Local usernames work in a small lab. AAA sends the questions to a server so accounts are central and logs are complete. TACACS+ separates the three functions, encrypts the whole payload, and is common for device administration. RADIUS combines authentication and authorization, encrypts only the password, and is common for network access such as VPN and 802.1X.'),
      note('exam', 'Authentication is identity. Authorization is permission. Accounting is the record.'),
    ],
    takeaways: ['AAA is three separate jobs.', 'TACACS+ fits device administration.', 'RADIUS fits network access.'],
    traps: [
      { trap: 'Authorization happens before authentication.', reality: 'The system must know who you are before it can decide what you may do.' },
      { trap: 'RADIUS and TACACS+ are identical.', reality: 'They differ in encryption, transport, and typical use.' },
    ],
    quiz: [
      q('d5-22', 'Which AAA function records the commands an administrator typed?', ['Authentication', 'Authorization', 'Accounting', 'Auditing only on the switch'], 2, 'Accounting records activity.'),
      q('d5-23', 'Which protocol is commonly used for device administration?', ['RADIUS', 'TACACS+', 'TFTP', 'SNMPv2c'], 1, 'TACACS+ is the usual device-admin AAA protocol.'),
      q('d5-24', 'What does authorization decide?', ['The user identity', 'The permitted actions', 'The syslog facility', 'The OSPF RID'], 1, 'Authorization decides what the authenticated user may do.'),
    ],
  }),
  L({
    id: 'wireless-security', domain: 'security', topics: ['5.9'], title: 'WPA, WPA2, and WPA3', level: 'intermediate', minutes: 12,
    summary: 'How wireless security evolved and why WPA2 or WPA3 belongs on production WLANs.',
    objectives: ['Compare WPA, WPA2, and WPA3', 'Distinguish personal and enterprise modes', 'Reject WEP and open production networks'],
    blocks: [
      table(['Protocol', 'Encryption', 'Status'], [
        ['WEP', 'RC4, broken', 'Never use'],
        ['WPA', 'TKIP, transitional', 'Legacy only'],
        ['WPA2', 'AES-CCMP', 'Still widely deployed'],
        ['WPA3', 'AES and SAE', 'Current recommended standard'],
      ]),
      p('Personal mode uses a pre-shared key. Everyone who knows the passphrase can join, and a leaked passphrase means the WLAN must be rekeyed. Enterprise mode uses 802.1X and a RADIUS server, so each user has an individual credential. WPA3 personal replaces PSK with SAE, which resists offline dictionary attacks better than WPA2-PSK. Management frame protection is part of the modern security set.'),
      note('exam', 'WPA2 uses AES. WPA3 personal uses SAE. Enterprise mode uses 802.1X.'),
    ],
    takeaways: ['WEP is broken.', 'WPA2-AES and WPA3 are the production choices.', 'Enterprise mode gives per-user authentication.'],
    traps: [
      { trap: 'WPA with TKIP is equivalent to WPA2 with AES.', reality: 'WPA2-AES is the stronger and expected choice.' },
      { trap: 'A hidden SSID replaces encryption.', reality: 'Encryption and authentication are required.' },
    ],
    quiz: [
      q('d5-25', 'Which wireless security protocol is broken and must not be used?', ['WPA2', 'WPA3', 'WEP', '802.1X'], 2, 'WEP is broken.'),
      q('d5-26', 'Which encryption does WPA2 use?', ['WEP', 'TKIP only', 'AES', 'None'], 2, 'WPA2 uses AES-CCMP.'),
      q('d5-27', 'What does WPA2 Enterprise use for authentication?', ['A shared passphrase only', '802.1X and RADIUS', 'MAC filtering only', 'Open authentication'], 1, 'Enterprise mode uses 802.1X.'),
    ],
  }),
  L({
    id: 'wpa2-wlan', domain: 'security', topics: ['5.10'], title: 'Build a WPA2 PSK WLAN in the GUI', level: 'intermediate', minutes: 12,
    summary: 'The controller steps that create a working WPA2 personal WLAN and the checks that prove it.',
    objectives: ['Create and enable a WLAN', 'Configure WPA2 PSK with AES', 'Verify client association and addressing'],
    blocks: [
      p('In the WLC GUI, create a WLAN, set the SSID, and enable it. On the Security tab, choose WPA+WPA2, enable WPA2 Policy, enable AES, disable TKIP, select PSK, and enter a strong passphrase. Map the WLAN to the correct interface or VLAN. Confirm the WLAN is enabled on the intended radios. A client should see the SSID, join with the passphrase, receive an address from DHCP, and reach its gateway.'),
      table(['Check', 'Healthy result'], [
        ['SSID visible', 'The WLAN is enabled and broadcast'],
        ['Client associates', 'Security settings match'],
        ['Client gets an IP', 'VLAN mapping and DHCP work'],
        ['Client pings the gateway', 'The wired path is correct'],
      ]),
      note('exam', 'A passphrase mismatch prevents association. A VLAN mismatch often lets the client join but fail DHCP.'),
    ],
    takeaways: ['WPA2 PSK needs AES and a matching passphrase.', 'Map the WLAN to a VLAN.', 'Test association and DHCP separately.'],
    traps: [
      { trap: 'If the SSID is visible, security is already correct.', reality: 'Visibility only means the WLAN is advertised.' },
      { trap: 'TKIP should stay enabled alongside AES for compatibility on a new WLAN.', reality: 'New WLANs should use AES and avoid TKIP.' },
    ],
    quiz: [
      q('d5-28', 'Which cipher should a new WPA2 WLAN use?', ['WEP', 'TKIP', 'AES', 'None'], 2, 'WPA2 should use AES.'),
      q('d5-29', 'A client joins the SSID but gets no IP address. What is a likely cause?', ['Wrong OSPF area', 'WLAN mapped to the wrong VLAN', 'The enable secret is missing', 'STP root priority'], 1, 'Association succeeded, so look at VLAN and DHCP.'),
      q('d5-30', 'What must match on the client for WPA2 PSK to succeed?', ['The OSPF process ID', 'The passphrase and security settings', 'The native VLAN of a distant trunk', 'The SNMP community'], 1, 'The client must use the same PSK and WPA2 settings.'),
    ],
  }),
]
