export function Confetti() {
  return (
    <div className="confetti" aria-hidden>
      {Array.from({ length: 36 }).map((_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 17) % 100}%`,
            background: i % 3 === 0 ? 'var(--cyan)' : i % 3 === 1 ? 'var(--violet)' : 'var(--blue)',
            animationDelay: `${i * 24}ms`,
          }}
        />
      ))}
      <b className="burst" />
    </div>
  )
}
