export function StudyHeatmap({ days }: { days: string[] }) {
  const studied = new Set(days)
  const cells = Array.from({ length: 84 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - (83 - index))
    const stamp = date.toISOString().slice(0, 10)
    return { stamp, on: studied.has(stamp) }
  })
  return (
    <div className="heatmap" role="img" aria-label={`${days.length} study days recorded`}>
      {cells.map((cell) => (
        <span key={cell.stamp} className={cell.on ? 'on' : ''} title={cell.stamp} />
      ))}
    </div>
  )
}
