export function ProgressRing({ value, label, display }: { value: number; label: string; display?: string }) {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const clamped = Math.max(0, Math.min(100, value))
  const offset = circumference - (clamped / 100) * circumference
  return (
    <div className="ring" role="img" aria-label={`${label}: ${clamped}%`}>
      <svg viewBox="0 0 128 128" aria-hidden>
        <circle className="ring-track" cx="64" cy="64" r={radius} />
        <circle className="ring-value" cx="64" cy="64" r={radius} strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <div className="ring-label">
        <strong>{display ?? `${clamped}%`}</strong>
        <span>{label}</span>
      </div>
    </div>
  )
}
