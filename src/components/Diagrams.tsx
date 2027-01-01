import { useEffect, useState } from 'react'
import type { DiagramId } from '../types'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return reduced
}

export function Diagram({ id, caption }: { id: DiagramId; caption?: string }) {
  const reduced = usePrefersReducedMotion()
  return (
    <figure className="card" style={{ margin: '16px 0' }}>
      <svg viewBox="0 0 640 220" className="topo" role="img" aria-label={caption ?? id}>
        {id === 'osi' && <Osi />}
        {id === 'encap' && <Encap reduced={reduced} />}
        {id === 'tcp-handshake' && <Handshake reduced={reduced} />}
        {id === 'three-tier' && <ThreeTier />}
        {id === 'two-tier' && <ThreeTier collapsed />}
        {id === 'spine-leaf' && <Spine />}
        {id === 'vlan-trunk' && <Trunk reduced={reduced} />}
        {id === 'stp-roles' && <Stp />}
        {id === 'ospf-dr' && <Ospf />}
        {id === 'nat-pat' && <Nat reduced={reduced} />}
        {id === 'dhcp-dora' && <Dora reduced={reduced} />}
        {id === 'acl-flow' && <Acl />}
        {id === 'sdn-planes' && <Sdn />}
        {id === 'packet-path' && <Packet reduced={reduced} />}
      </svg>
      {caption && <figcaption className="muted">{caption}</figcaption>}
    </figure>
  )
}

function Box({ x, y, w, h, label, fill = 'var(--card-2)' }: { x: number; y: number; w: number; h: number; label: string; fill?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={fill} stroke="var(--teal)" strokeOpacity="0.45" />
      <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fill="var(--text)" fontSize="13">{label}</text>
    </g>
  )
}

function Link({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--teal)" strokeOpacity="0.7" strokeWidth="2" />
}

function PacketDot({ path, reduced, delay = '0s', color = 'var(--gold)' }: { path: string; reduced: boolean; delay?: string; color?: string }) {
  if (reduced) return null
  return (
    <circle r="6" fill={color}>
      <animateMotion dur="2.8s" begin={delay} repeatCount="indefinite" path={path} />
    </circle>
  )
}

function Osi() {
  const layers = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data link', 'Physical']
  return (
    <g>
      {layers.map((layer, i) => (
        <Box key={layer} x={40} y={12 + i * 28} w={250} h={24} label={`${7 - i}  ${layer}`} fill={i > 3 ? 'var(--bg-2)' : 'var(--card-2)'} />
      ))}
      {['Application', 'Transport', 'Internet', 'Network access'].map((layer, i) => (
        <Box key={layer} x={340} y={28 + i * 42} w={250} h={34} label={layer} fill="var(--card)" />
      ))}
    </g>
  )
}

function Encap({ reduced }: { reduced: boolean }) {
  return (
    <g>
      <Link x1={160} y1={105} x2={180} y2={105} />
      <Link x1={300} y1={105} x2={320} y2={105} />
      <Link x1={450} y1={105} x2={470} y2={105} />
      <Box x={40} y={80} w={120} h={50} label="Data" />
      <Box x={180} y={70} w={120} h={70} label="TCP + Data" />
      <Box x={320} y={60} w={130} h={90} label="IP + segment" />
      <Box x={470} y={50} w={140} h={110} label="Frame" fill="var(--card)" />
      <PacketDot path="M70 105 H 540" reduced={reduced} />
    </g>
  )
}

function Handshake({ reduced }: { reduced: boolean }) {
  return (
    <g>
      <Box x={40} y={30} w={140} h={40} label="Client" />
      <Box x={460} y={30} w={140} h={40} label="Server" />
      <line x1="110" y1="80" x2="110" y2="200" stroke="var(--blue)" />
      <line x1="530" y1="80" x2="530" y2="200" stroke="var(--blue)" />
      <text x="250" y="110" fill="var(--teal)">SYN →</text>
      <text x="250" y="145" fill="var(--gold)">← SYN-ACK</text>
      <text x="250" y="180" fill="var(--teal)">ACK →</text>
      <PacketDot path="M120 104 H 520" reduced={reduced} />
      <PacketDot path="M520 140 H 120" reduced={reduced} delay="0.9s" color="var(--teal)" />
    </g>
  )
}

function ThreeTier({ collapsed = false }: { collapsed?: boolean }) {
  const distY = collapsed ? 40 : 80
  return (
    <g>
      {!collapsed && <Box x={250} y={16} w={140} h={36} label="Core" />}
      {!collapsed && <Link x1={320} y1={52} x2={195} y2={80} />}
      {!collapsed && <Link x1={320} y1={52} x2={445} y2={80} />}
      <Box x={120} y={distY} w={150} h={36} label="Distribution" />
      <Box x={370} y={distY} w={150} h={36} label="Distribution" />
      <Link x1={195} y1={distY + 36} x2={100} y2={160} />
      <Link x1={195} y1={distY + 36} x2={240} y2={160} />
      <Link x1={445} y1={distY + 36} x2={400} y2={160} />
      <Link x1={445} y1={distY + 36} x2={540} y2={160} />
      <Box x={40} y={160} w={120} h={36} label="Access" />
      <Box x={180} y={160} w={120} h={36} label="Access" />
      <Box x={340} y={160} w={120} h={36} label="Access" />
      <Box x={480} y={160} w={120} h={36} label="Access" />
    </g>
  )
}

function Spine() {
  return (
    <g>
      <Link x1={210} y1={56} x2={100} y2={140} />
      <Link x1={210} y1={56} x2={250} y2={140} />
      <Link x1={210} y1={56} x2={400} y2={140} />
      <Link x1={210} y1={56} x2={550} y2={140} />
      <Link x1={430} y1={56} x2={100} y2={140} />
      <Link x1={430} y1={56} x2={250} y2={140} />
      <Link x1={430} y1={56} x2={400} y2={140} />
      <Link x1={430} y1={56} x2={550} y2={140} />
      <Box x={140} y={20} w={140} h={36} label="Spine" />
      <Box x={360} y={20} w={140} h={36} label="Spine" />
      <Box x={40} y={140} w={120} h={36} label="Leaf" />
      <Box x={190} y={140} w={120} h={36} label="Leaf" />
      <Box x={340} y={140} w={120} h={36} label="Leaf" />
      <Box x={490} y={140} w={120} h={36} label="Leaf" />
    </g>
  )
}

function Trunk({ reduced }: { reduced: boolean }) {
  return (
    <g>
      <Box x={30} y={80} w={140} h={50} label="SW1" />
      <Box x={470} y={80} w={140} h={50} label="SW2" />
      <line x1="170" y1="105" x2="470" y2="105" stroke="var(--teal)" strokeWidth="4" />
      <text x="250" y="90" fill="var(--gold)">802.1Q trunk</text>
      <Box x={40} y={160} w={100} h={32} label="VLAN 10" />
      <Box x={500} y={160} w={100} h={32} label="VLAN 20" />
      <PacketDot path="M170 105 H 470" reduced={reduced} />
    </g>
  )
}

function Stp() {
  return (
    <g>
      <Link x1={320} y1={60} x2={130} y2={140} />
      <Link x1={320} y1={60} x2={510} y2={140} />
      <Link x1={200} y1={160} x2={440} y2={160} />
      <Box x={250} y={20} w={140} h={40} label="Root SW1" fill="var(--card)" />
      <Box x={60} y={140} w={140} h={40} label="SW2 root port" />
      <Box x={440} y={140} w={140} h={40} label="SW3 alternate" />
    </g>
  )
}

function Ospf() {
  return (
    <g>
      <Link x1={320} y1={80} x2={100} y2={66} />
      <Link x1={320} y1={80} x2={540} y2={66} />
      <Link x1={320} y1={130} x2={100} y2={160} />
      <Link x1={320} y1={130} x2={540} y2={160} />
      <Box x={250} y={80} w={140} h={50} label="DR" fill="var(--card)" />
      <Box x={40} y={30} w={120} h={36} label="R2" />
      <Box x={480} y={30} w={120} h={36} label="R3 BDR" />
      <Box x={40} y={160} w={120} h={36} label="R4" />
      <Box x={480} y={160} w={120} h={36} label="R5" />
    </g>
  )
}

function Nat({ reduced }: { reduced: boolean }) {
  return (
    <g>
      <Link x1={190} y1={105} x2={250} y2={105} />
      <Link x1={390} y1={105} x2={450} y2={105} />
      <Box x={30} y={80} w={160} h={50} label="192.168.10.10" />
      <Box x={250} y={70} w={140} h={70} label="NAT / PAT" fill="var(--card)" />
      <Box x={450} y={80} w={160} h={50} label="203.0.113.10" />
      <PacketDot path="M110 105 H 530" reduced={reduced} />
    </g>
  )
}

function Dora({ reduced }: { reduced: boolean }) {
  return (
    <g>
      {['Discover', 'Offer', 'Request', 'Ack'].map((step, i) => (
        <g key={step}>
          {i < 3 && <Link x1={160 + i * 150} y1={105} x2={180 + i * 150} y2={105} />}
          <Box x={30 + i * 150} y={80} w={130} h={50} label={step} />
        </g>
      ))}
      <PacketDot path="M95 105 H 545" reduced={reduced} />
    </g>
  )
}

function Acl() {
  return (
    <g>
      <Box x={40} y={30} w={560} h={36} label="1. First matching entry wins" />
      <Box x={40} y={80} w={560} h={36} label="2. Continue if no match" />
      <Box x={40} y={130} w={560} h={36} label="3. Implicit deny drops the packet" fill="var(--card)" />
    </g>
  )
}

function Sdn() {
  return (
    <g>
      <Box x={220} y={16} w={200} h={36} label="Applications" />
      <text x="300" y="70" fill="var(--gold)">Northbound API</text>
      <Box x={220} y={84} w={200} h={40} label="Controller" fill="var(--card)" />
      <text x="300" y="148" fill="var(--gold)">Southbound API</text>
      <Link x1={320} y1={124} x2={150} y2={160} />
      <Link x1={320} y1={124} x2={320} y2={160} />
      <Link x1={320} y1={124} x2={490} y2={160} />
      <Box x={80} y={160} w={140} h={36} label="Switch" />
      <Box x={250} y={160} w={140} h={36} label="Switch" />
      <Box x={420} y={160} w={140} h={36} label="Router" />
    </g>
  )
}

function Packet({ reduced }: { reduced: boolean }) {
  return (
    <g>
      <Link x1={130} y1={102} x2={200} y2={102} />
      <Link x1={310} y1={102} x2={380} y2={102} />
      <Link x1={490} y1={102} x2={520} y2={102} />
      <Box x={20} y={80} w={110} h={44} label="Host" />
      <Box x={200} y={80} w={110} h={44} label="Switch" />
      <Box x={380} y={80} w={110} h={44} label="Router" />
      <Box x={520} y={80} w={100} h={44} label="Server" />
      <PacketDot path="M75 102 H 570" reduced={reduced} />
      <PacketDot path="M75 102 H 570" reduced={reduced} delay="1.1s" color="var(--teal)" />
    </g>
  )
}

export function Topology({ nodes, links, live }: { nodes: { id: string; x: number; y: number }[]; links: { a: string; b: string; label?: string }[]; live?: Record<string, boolean> }) {
  const pos = Object.fromEntries(nodes.map((n) => [n.id, n]))
  const reduced = usePrefersReducedMotion()
  return (
    <svg viewBox="0 0 640 280" className="topo" role="img" aria-label="Lab topology">
      {links.map((link) => {
        const a = pos[link.a]
        const b = pos[link.b]
        if (!a || !b) return null
        return (
          <g key={`${link.a}-${link.b}-${link.label}`}>
            <line className={reduced ? undefined : 'link-flow'} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--cyan)" strokeWidth="3" />
            {!reduced && <PacketDot path={`M${a.x} ${a.y} L${b.x} ${b.y}`} reduced={false} />}
            {link.label && <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 18} textAnchor="middle" fill="var(--violet)" fontSize="12">{link.label}</text>}
          </g>
        )
      })}
      {nodes.map((node) => (
        <g key={node.id}>
          <rect x={node.x - 52} y={node.y - 22} width="104" height="44" rx="12" fill="var(--card-2)" stroke={live?.[node.id] ? 'var(--cyan)' : 'var(--blue)'} />
          <circle cx={node.x + 40} cy={node.y - 14} r="4" fill={live?.[node.id] ? '#34d399' : '#64748b'} />
          <text x={node.x} y={node.y + 5} textAnchor="middle" fill="var(--text)" fontSize="14">{node.id}</text>
        </g>
      ))}
    </svg>
  )
}
