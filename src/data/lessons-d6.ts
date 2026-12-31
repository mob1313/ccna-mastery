import type { Lesson } from '../types'
import { cli, diagram, L, note, p, q, table, ul } from './kit'

export const domain6Lessons: Lesson[] = [
  L({
    id: 'automation-impact', domain: 'automation', topics: ['6.1'], title: 'How automation changes network management', level: 'intermediate', minutes: 12,
    summary: 'Why networks move from box-by-box CLI work to repeatable, validated change.',
    objectives: ['Explain the limits of manual CLI management', 'Describe benefits of automation', 'Recognize risks of untested automation'],
    blocks: [
      p('Manual CLI work does not scale. Two hundred switches cannot be updated safely by typing the same lines two hundred times. Automation applies a desired state, records what changed, and repeats the same result. It reduces typos, speeds recovery, and makes audits possible. It also amplifies mistakes: a bad template can break every site at once. Good automation includes version control, review, testing, and a rollback plan.'),
      ul([
        'Consistency: the same VLAN, NTP, and AAA settings everywhere.',
        'Speed: changes that took days can take minutes.',
        'Visibility: source control shows who changed what.',
        'Validation: checks confirm the network matches intent.',
      ]),
      note('exam', 'Automation is not only faster CLI. It is a change in how intent is defined, applied, and verified.'),
    ],
    takeaways: ['Manual repetition does not scale.', 'Automation improves consistency and auditability.', 'Untested automation fails at scale.'],
    traps: [
      { trap: 'Automation removes the need to understand the CLI.', reality: 'You still need to know what the desired state means.' },
      { trap: 'A script is safe because it is automated.', reality: 'Automation repeats mistakes as faithfully as correct changes.' },
    ],
    quiz: [
      q('d6-1', 'What is the main operational risk of untested automation?', ['It is slower than CLI', 'A bad change can be repeated across many devices', 'It disables routing', 'It removes the need for IP addresses'], 1, 'Automation scales both good and bad changes.'),
      q('d6-2', 'Which benefit is most associated with network automation?', ['More unique snowflake configurations', 'Consistent, repeatable changes', 'Elimination of all protocols', 'Removal of IP addressing'], 1, 'Consistency and repeatability are core benefits.'),
      q('d6-3', 'Why keep automation code in version control?', ['To replace DNS', 'To review, audit, and roll back changes', 'To assign MAC addresses', 'To elect a DR'], 1, 'Version control records and reverses change.'),
    ],
  }),
  L({
    id: 'controllers', domain: 'automation', topics: ['6.2'], title: 'Traditional versus controller-based networking', level: 'intermediate', minutes: 12,
    summary: 'Compare per-device control planes with a controller that holds policy and intent.',
    objectives: ['Describe traditional distributed control', 'Describe controller-based management', 'Explain northbound and device-facing control at a high level'],
    blocks: [
      p('In a traditional network, each router and switch runs its own control plane. OSPF, STP, and the CLI live on the device. You configure boxes one at a time. In a controller-based network, a central controller holds policy and pushes intent to devices. The devices still forward packets, but the operational source of truth moves to the controller. Examples include a WLC for wireless, and campus or WAN controllers for wired policy.'),
      table(['Trait', 'Traditional', 'Controller-based'], [
        ['Configuration', 'Per device CLI', 'Central policy'],
        ['Control plane', 'Distributed on each box', 'Centralized or hybrid'],
        ['Change speed', 'Slow and error-prone at scale', 'Faster, template-driven'],
        ['Failure domain', 'Device-local', 'Controller availability matters'],
      ]),
      note('exam', 'Controller-based does not mean packets stop being forwarded by switches and routers. Forwarding stays in the data plane.'),
    ],
    takeaways: ['Traditional control is distributed.', 'Controllers centralize policy.', 'Devices still forward traffic.'],
    traps: [
      { trap: 'A controller replaces every switch.', reality: 'Switches still forward frames. The controller manages policy.' },
      { trap: 'Traditional networks have no control plane.', reality: 'Each device runs its own control plane.' },
    ],
    quiz: [
      q('d6-4', 'Where does the control plane live in a traditional network?', ['Only in the cloud', 'On each device', 'Only on the DNS server', 'Only in the NMS GUI'], 1, 'Traditional devices run their own control planes.'),
      q('d6-5', 'What does a controller centralize?', ['Packet forwarding on every hop', 'Policy and management intent', 'The physical cabling', 'The MAC address of every host'], 1, 'Controllers centralize policy and management.'),
      q('d6-6', 'Do switches still forward traffic in a controller-based design?', ['No', 'Yes', 'Only if STP is disabled', 'Only on VLAN 1'], 1, 'The data plane remains on the devices.'),
    ],
  }),
  L({
    id: 'sdn', domain: 'automation', topics: ['6.3'], title: 'SDN: overlay, underlay, fabric, and APIs', level: 'advanced', minutes: 16,
    summary: 'Separate control and data planes, and place northbound and southbound APIs.',
    objectives: ['Define underlay, overlay, and fabric', 'Separate control plane from data plane', 'Distinguish northbound and southbound APIs'],
    blocks: [
      diagram('sdn-planes', 'Applications use northbound APIs. The controller uses southbound APIs to program devices.'),
      p('The underlay is the physical network: switches, routers, cabling, and the IP reachability that carries tunnels. The overlay is the logical network built on top, often with VXLAN tunnels, so endpoints can be grouped without redesigning every physical hop. The fabric is the combination of underlay and overlay operated as one system.'),
      ul([
        'Control plane: decides how traffic should be forwarded.',
        'Data plane: actually forwards the packets.',
        'Southbound API: controller to devices, for example NETCONF, RESTCONF, or OpenFlow.',
        'Northbound API: applications to controller, usually REST.',
      ]),
      note('exam', 'Southbound faces the devices. Northbound faces applications and operators.'),
    ],
    takeaways: ['Underlay is physical reachability.', 'Overlay is the logical network.', 'Northbound is up to apps; southbound is down to devices.'],
    traps: [
      { trap: 'Northbound APIs program switch ASICs directly.', reality: 'Northbound APIs face applications. Southbound APIs face devices.' },
      { trap: 'The overlay replaces the need for an underlay.', reality: 'Tunnels still need underlay IP reachability.' },
    ],
    quiz: [
      q('d6-7', 'Which API direction faces applications?', ['Southbound', 'Northbound', 'Eastbound only', 'Console'], 1, 'Northbound APIs face applications.'),
      q('d6-8', 'What is the underlay?', ['The logical VXLAN network only', 'The physical network that provides reachability', 'The REST payload', 'The wireless SSID'], 1, 'The underlay is the physical transport network.'),
      q('d6-9', 'Which plane forwards packets?', ['Control plane', 'Data plane', 'Management plane only', 'Northbound API'], 1, 'The data plane forwards packets.'),
    ],
  }),
  L({
    id: 'ai-ml', domain: 'automation', topics: ['6.4'], title: 'AI and machine learning in network operations', level: 'intermediate', minutes: 12,
    summary: 'Generative AI, predictive AI, and machine learning as operations tools, with their limits.',
    objectives: ['Distinguish generative and predictive AI', 'Describe ML uses in assurance', 'Recognize that AI output must be verified'],
    blocks: [
      p('Machine learning finds patterns in telemetry: baseline traffic, detect anomalies, and predict failures such as a failing optic. Predictive AI uses those models to forecast what is likely to happen. Generative AI creates text, configurations, or summaries from a prompt. In operations, generative tools can draft a change, explain a syslog burst, or summarize an incident. They can also invent a command that does not exist. Treat output as a draft that an engineer verifies against the device and the design.'),
      table(['Type', 'Question it answers', 'Example'], [
        ['Machine learning', 'What pattern is in this data?', 'Detect an unusual spike in CRC errors'],
        ['Predictive AI', 'What is likely to happen?', 'Forecast that a link will saturate tonight'],
        ['Generative AI', 'What text or config can be produced?', 'Draft an ACL explanation or a change summary'],
      ]),
      note('exam', 'AI assists operations. It does not replace verification with show commands and change control.'),
    ],
    takeaways: ['ML finds patterns.', 'Predictive AI forecasts.', 'Generative AI drafts content that must be checked.'],
    traps: [
      { trap: 'A generative model is always correct because it sounds confident.', reality: 'It can hallucinate commands and facts. Verify the output.' },
      { trap: 'Predictive AI and generative AI are the same capability.', reality: 'Prediction forecasts. Generation creates new content.' },
    ],
    quiz: [
      q('d6-10', 'Which AI type drafts a configuration summary from a prompt?', ['Predictive AI', 'Generative AI', 'Only traditional SNMP', 'STP'], 1, 'Generative AI produces new text or code.'),
      q('d6-11', 'What should an engineer do with AI-generated CLI?', ['Paste it everywhere immediately', 'Verify it against the design and the device', 'Disable logging', 'Remove AAA'], 1, 'AI output must be verified.'),
      q('d6-12', 'Which capability forecasts a likely failure from telemetry?', ['Predictive AI', 'A native VLAN', 'PortFast', 'TFTP'], 0, 'Predictive AI forecasts likely outcomes.'),
    ],
  }),
  L({
    id: 'rest', domain: 'automation', topics: ['6.5'], title: 'REST APIs: CRUD, verbs, auth, and encoding', level: 'intermediate', minutes: 14,
    summary: 'How REST maps create, read, update, and delete onto HTTP, and how clients authenticate.',
    objectives: ['Map CRUD to HTTP verbs', 'Recognize common status codes', 'Describe authentication and data encoding'],
    blocks: [
      table(['CRUD', 'HTTP verb', 'Typical success'], [
        ['Create', 'POST', '201 Created'],
        ['Read', 'GET', '200 OK'],
        ['Update', 'PUT or PATCH', '200 OK'],
        ['Delete', 'DELETE', '200 OK or 204 No Content'],
      ]),
      p('REST APIs are stateless: each request carries what the server needs. Data is usually encoded as JSON, sometimes XML. Authentication may use a username and password, an API key, a token, or OAuth. HTTPS protects the exchange. A 401 means authentication failed. A 403 means the caller is authenticated but not allowed. A 404 means the resource was not found.'),
      cli('GET /api/v1/devices\nAccept: application/json\nAuthorization: Bearer <token>\n\nHTTP/1.1 200 OK\nContent-Type: application/json', 'A read request'),
      note('exam', 'GET reads. POST creates. PUT replaces. PATCH updates part of a resource. DELETE removes.'),
    ],
    takeaways: ['CRUD maps to HTTP verbs.', 'JSON is the usual encoding.', 'Use HTTPS and tokens, not cleartext passwords.'],
    traps: [
      { trap: 'GET is used to create a resource.', reality: 'GET reads. POST creates.' },
      { trap: '401 and 404 mean the same thing.', reality: '401 is authentication. 404 is a missing resource.' },
    ],
    quiz: [
      q('d6-13', 'Which HTTP verb reads a resource?', ['POST', 'GET', 'DELETE', 'PATCH'], 1, 'GET reads.'),
      q('d6-14', 'Which status code means authentication is required or failed?', ['200', '201', '401', '404'], 2, '401 is unauthorized.'),
      q('d6-15', 'What encoding do most modern REST APIs use?', ['JSON', '802.1Q', 'OSPF LSA', 'CDP'], 0, 'JSON is the common REST encoding.'),
    ],
  }),
  L({
    id: 'config-mgmt', domain: 'automation', topics: ['6.6'], title: 'Ansible, Terraform, Puppet, and Chef', level: 'intermediate', minutes: 14,
    summary: 'Recognize configuration management and infrastructure-as-code tools and how they differ.',
    objectives: ['Describe Ansible as agentless automation', 'Describe Terraform as declarative infrastructure as code', 'Recognize Puppet and Chef as configuration management tools'],
    blocks: [
      table(['Tool', 'Style', 'CCNA recognition point'], [
        ['Ansible', 'Agentless, often push, YAML playbooks', 'Uses SSH or APIs; no agent required on the device'],
        ['Terraform', 'Declarative infrastructure as code', 'Describes desired state and builds it through providers'],
        ['Puppet', 'Agent-based, declarative', 'Agents pull the desired configuration'],
        ['Chef', 'Agent-based, procedural recipes', 'Cookbooks describe how to reach the state'],
      ]),
      p('Ansible is popular for network devices because it can connect over SSH and run modules without installing an agent. Terraform is strongest when you declare infrastructure, including cloud networks, and let the tool create or change it. Puppet and Chef are older configuration-management systems that usually rely on agents. All of them treat configuration as code: review it, version it, and apply it repeatedly.'),
      cli('---\n- name: Set hostname\n  hosts: routers\n  gather_facts: no\n  tasks:\n    - cisco.ios.ios_config:\n        lines:\n          - hostname R1', 'Ansible playbook sketch'),
      note('exam', 'Ansible is agentless. Terraform is infrastructure as code. Puppet and Chef are configuration management tools.'),
    ],
    takeaways: ['Ansible is agentless and uses playbooks.', 'Terraform declares desired infrastructure.', 'Puppet and Chef are configuration management systems.'],
    traps: [
      { trap: 'Ansible requires an agent on every Cisco switch.', reality: 'Ansible is agentless.' },
      { trap: 'Terraform is only a CLI macro for one router.', reality: 'Terraform is declarative infrastructure as code across providers.' },
    ],
    quiz: [
      q('d6-16', 'Which tool is agentless and uses YAML playbooks?', ['Puppet', 'Ansible', 'Chef', 'STP'], 1, 'Ansible is agentless and playbook-driven.'),
      q('d6-17', 'Which tool is best described as declarative infrastructure as code?', ['Terraform', 'Telnet', 'CDP', 'WEP'], 0, 'Terraform declares desired infrastructure.'),
      q('d6-18', 'What do Puppet and Chef have in common?', ['They are wireless encryption protocols', 'They are configuration management tools', 'They replace IPv4', 'They are routing protocols'], 1, 'Both manage configuration at scale.'),
    ],
  }),
  L({
    id: 'json', domain: 'automation', topics: ['6.7'], title: 'Reading JSON', level: 'beginner', minutes: 12,
    summary: 'Objects, arrays, keys, values, and the syntax rules that make JSON valid.',
    objectives: ['Identify JSON objects and arrays', 'Recognize valid keys and value types', 'Spot common syntax errors'],
    blocks: [
      cli('{\n  "hostname": "R1",\n  "interfaces": [\n    { "name": "Gi0/0", "enabled": true, "mtu": 1500 },\n    { "name": "Gi0/1", "enabled": false, "mtu": 1500 }\n  ],\n  "ospf": null\n}', 'Valid JSON'),
      ul([
        'An object is wrapped in braces and holds key/value pairs.',
        'A key is a string in double quotes.',
        'A value can be a string, number, boolean, null, object, or array.',
        'An array is wrapped in brackets and holds ordered values.',
        'Strings use double quotes. Trailing commas are invalid.',
      ]),
      p('JSON is the payload format you will see in REST responses. If a key is missing or a comma is extra, the parser fails. Whitespace does not change meaning, but quotes and commas do.'),
      note('exam', 'JSON keys must use double quotes. Single quotes are invalid JSON.'),
    ],
    takeaways: ['Objects use braces; arrays use brackets.', 'Keys are double-quoted strings.', 'Values have a small set of types.'],
    traps: [
      { trap: 'JSON allows trailing commas like some programming languages.', reality: 'A trailing comma makes JSON invalid.' },
      { trap: 'true must be quoted.', reality: 'Booleans are unquoted true or false.' },
    ],
    quiz: [
      q('d6-19', 'Which character wraps a JSON object?', ['[]', '{}', '()', '<>'], 1, 'Objects use braces.'),
      q('d6-20', 'Which value type is null in JSON?', ['A string', 'A valid empty value', 'An array', 'A comment'], 1, 'null is a valid JSON value.'),
      q('d6-21', 'Which JSON key is valid?', ['hostname', '"hostname"', '\'hostname\'', 'hostname:'], 1, 'Keys must be double-quoted strings.'),
    ],
  }),
]
