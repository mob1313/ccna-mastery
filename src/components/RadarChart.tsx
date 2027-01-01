export function RadarChart({ labels, values }: { labels: string[]; values: number[] }) {
  const size = 340
  const cx = size / 2
  const cy = size / 2
  const radius = 96
  const count = labels.length
  const point = (index: number, scale: number) => {
    const angle = -Math.PI / 2 + (index / count) * Math.PI * 2
    return [cx + Math.cos(angle) * radius * scale, cy + Math.sin(angle) * radius * scale] as const
  }
  const rings = [0.25, 0.5, 0.75, 1]
  const shape = values.map((value, index) => point(index, Math.max(0.04, Math.min(1, value / 100))).join(',')).join(' ')
  return (
    <svg className="radar" viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Domain readiness radar">
      {rings.map((ring) => (
        <polygon
          key={ring}
          points={labels.map((_, index) => point(index, ring).join(',')).join(' ')}
          fill="none"
          stroke="var(--line)"
        />
      ))}
      {labels.map((label, index) => {
        const [x, y] = point(index, 1)
        const [lx, ly] = point(index, 1.22)
        return (
          <g key={label}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="var(--line)" />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fill="var(--muted)" fontSize="11">{label}</text>
          </g>
        )
      })}
      <polygon points={shape} fill="color-mix(in srgb, var(--cyan) 28%, transparent)" stroke="var(--cyan)" strokeWidth="2" />
    </svg>
  )
}
