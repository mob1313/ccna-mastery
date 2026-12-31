export type Level = 'foundation' | 'beginner' | 'intermediate' | 'advanced' | 'expert'
export type DomainId = 'fundamentals' | 'access' | 'connectivity' | 'services' | 'security' | 'automation' | 'bridge'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'note'; kind: 'tip' | 'warn' | 'exam'; title?: string; text: string }
  | { type: 'cli'; title?: string; code: string }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'diagram'; id: DiagramId; caption?: string }
  | { type: 'deeper'; title: string; blocks: Block[] }

export type DiagramId =
  | 'osi'
  | 'encap'
  | 'tcp-handshake'
  | 'two-tier'
  | 'three-tier'
  | 'spine-leaf'
  | 'vlan-trunk'
  | 'stp-roles'
  | 'ospf-dr'
  | 'nat-pat'
  | 'dhcp-dora'
  | 'acl-flow'
  | 'sdn-planes'
  | 'packet-path'

export interface QuizItem {
  id: string
  prompt: string
  choices: string[]
  answer: number | number[]
  multi?: boolean
  explain: string
}

export interface Lesson {
  id: string
  domain: DomainId
  topics: string[]
  title: string
  level: Level
  minutes: number
  summary: string
  objectives: string[]
  blocks: Block[]
  takeaways: string[]
  traps: { trap: string; reality: string }[]
  quiz: QuizItem[]
  labId?: string
}

export interface Domain {
  id: DomainId
  code: string
  name: string
  weight: number
  blurb: string
  color: string
}

export interface BlueprintTopic {
  id: string
  domain: DomainId
  title: string
  lessonIds: string[]
  subtopics?: string[]
}

export type QuestionKind = 'single' | 'multi' | 'order' | 'match' | 'simlet'
export type QuestionDifficulty = 'easy' | 'medium' | 'hard'

export interface ExamQuestion {
  id: string
  domain: DomainId
  topic: string
  kind: QuestionKind
  difficulty?: QuestionDifficulty
  prompt: string
  choices?: string[]
  answer?: number | number[]
  orderItems?: string[]
  orderAnswer?: number[]
  matchLeft?: string[]
  matchRight?: string[]
  matchAnswer?: number[]
  exhibit?: string
  explain: string
}

export interface Flashcard {
  id: string
  domain: DomainId
  front: string
  back: string
}

export interface GlossaryTerm {
  term: string
  definition: string
  domain: DomainId | 'general'
}

export interface CheatSheet {
  id: string
  title: string
  domain: DomainId | 'general'
  rows: { cmd: string; purpose: string }[]
}

export type DeviceKind = 'router' | 'switch' | 'l3switch'

export interface LabObjective {
  id: string
  text: string
  device: string
  check: LabCheck
}

export type LabCheck =
  | { kind: 'hostname'; value: string }
  | { kind: 'iface-ip'; iface: string; ip: string; mask: string }
  | { kind: 'iface-up'; iface: string }
  | { kind: 'iface-ipv6'; iface: string; address: string }
  | { kind: 'vlan'; id: number; name?: string }
  | { kind: 'access-vlan'; iface: string; vlan: number }
  | { kind: 'voice-vlan'; iface: string; vlan: number }
  | { kind: 'trunk'; iface: string; native?: number }
  | { kind: 'svi'; vlan: number; ip: string; mask: string }
  | { kind: 'static-route'; prefix: string; mask: string; nextHop: string; ad?: number }
  | { kind: 'default-route'; nextHop: string }
  | { kind: 'ospf-network'; process: number; network: string; wildcard: string; area: number }
  | { kind: 'ospf-rid'; process: number; rid: string }
  | { kind: 'acl-line'; acl: string; includes: string }
  | { kind: 'acl-applied'; iface: string; acl: string; direction: 'in' | 'out' }
  | { kind: 'nat-inside'; iface: string }
  | { kind: 'nat-outside'; iface: string }
  | { kind: 'nat-static'; inside: string; outside: string }
  | { kind: 'nat-pat'; acl: string; iface: string }
  | { kind: 'dhcp-pool'; name: string; network: string; mask: string; gateway?: string }
  | { kind: 'helper'; iface: string; ip: string }
  | { kind: 'dhcp-client'; iface: string }
  | { kind: 'ssh-ready' }
  | { kind: 'local-user'; username: string }
  | { kind: 'enable-secret' }
  | { kind: 'port-security'; iface: string; max?: number }
  | { kind: 'dhcp-snooping' }
  | { kind: 'dai'; vlan: number }
  | { kind: 'ntp-server'; ip: string }
  | { kind: 'channel'; iface: string; group: number }
  | { kind: 'portfast'; iface: string }
  | { kind: 'bpduguard'; iface: string }
  | { kind: 'banner' }
  | { kind: 'saved' }
  | { kind: 'running-includes'; text: string }
  | { kind: 'hsrp'; iface: string; group: number; ip: string; priority?: number }
  | { kind: 'nat-pool'; name: string; start: string; end: string }
  | { kind: 'nat-pool-use'; acl: string; pool: string }
  | { kind: 'stp-root'; vlan: number; role: 'primary' | 'secondary' }
  | { kind: 'logging-host'; ip: string }
  | { kind: 'snmp-community'; name: string }
  | { kind: 'routed-port'; iface: string }
  | { kind: 'ntp-master' }
  | { kind: 'trunk-allowed'; iface: string; vlan: number }
  | { kind: 'channel-mode'; iface: string; mode: string }
  | { kind: 'ipv6-routing' }
  | { kind: 'ospf-passive'; iface: string; passive: boolean }
  | { kind: 'ospf-hello'; iface: string; hello: number; dead: number }
  | { kind: 'iface-usable'; iface: string }
  | { kind: 'acl-first'; acl: string; includes: string }
  | { kind: 'no-nat'; iface: string }

export interface LabDeviceInit {
  name: string
  kind: DeviceKind
  hostname?: string
}

export interface LabLink {
  a: string
  aIf: string
  b: string
  bIf: string
  label?: string
}

export interface Lab {
  id: string
  title: string
  domain: DomainId
  difficulty: Level
  minutes: number
  summary: string
  scenario: string
  topologyNote: string
  devices: LabDeviceInit[]
  links: LabLink[]
  tasks: string[]
  objectives: LabObjective[]
  hints: string[]
  solution: { device: string; lines: string[] }[]
  mode?: 'cli' | 'json'
  jsonPrompt?: string
  jsonAnswer?: string
  kind?: 'build' | 'troubleshoot'
  initial?: { device: string; lines: string[] }[]
  seed?: { device: string; errDisabled?: string[] }[]
}

export interface PacketTracerGuide {
  id: string
  labId: string
  title: string
  domain: DomainId
  topology: string
  addressing: { device: string; iface: string; address: string; notes?: string }[]
  packetTracer: string[]
  verify: string[]
  cml: string[]
}

export interface StudyPlan {
  id: string
  name: string
  days: number
  blurb: string
  weeks: { title: string; focus: string; lessonIds: string[]; labIds: string[] }[]
}
