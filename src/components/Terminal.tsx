import { useEffect, useRef, useState } from 'react'
import { currentPrompt, executeLine, tabComplete, type DeviceState, type Session } from '../lib/cli'

export function Terminal({
  devices,
  sessions,
  active,
  onActive,
  onChange,
  initialHistories,
  onHistories,
}: {
  devices: DeviceState[]
  sessions: Record<string, Session>
  active: string
  onActive: (name: string) => void
  onChange: (name: string, session: Session) => void
  initialHistories?: Record<string, string[]>
  onHistories?: (histories: Record<string, string[]>) => void
}) {
  const session = sessions[active]
  const [line, setLine] = useState('')
  const [histories, setHistories] = useState<Record<string, string[]>>(() => (
    initialHistories ?? Object.fromEntries(devices.map((device) => [device.name, [`Connected to ${device.name}. Type ? for help.`]]))
  ))
  const [cursor, setCursor] = useState(-1)
  const endRef = useRef<HTMLDivElement>(null)
  const history = histories[active] ?? [`Connected to ${active}. Type ? for help.`]

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [history.length, active])

  const submit = (value: string) => {
    if (!session) return
    const result = executeLine(session, value)
    onChange(active, { ...result.session, device: { ...result.session.device } })
    setHistories((prev) => {
      const next = { ...prev, [active]: [...(prev[active] ?? []), result.output] }
      onHistories?.(next)
      return next
    })
    setLine('')
    setCursor(-1)
  }

  return (
    <div className="terminal">
      <div className="terminal-head">
        <span className="terminal-title"><span className="terminal-dots" aria-hidden><i /><i /><i /></span> IOS simulator · {active}</span>
        <div className="row" style={{ margin: 0 }}>
          {devices.map((device) => (
            <button
              key={device.name}
              type="button"
              className={`icon-btn ${device.name === active ? 'primary' : ''}`}
              aria-pressed={device.name === active}
              onClick={() => { onActive(device.name); setLine(''); setCursor(-1) }}
            >
              {device.name}
            </button>
          ))}
        </div>
      </div>
      <div className="terminal-body" aria-live="polite">
        {history.join('\n')}
        <span className="caret" aria-hidden />
        <div ref={endRef} />
      </div>
      <form
        className="terminal-input"
        onSubmit={(event) => {
          event.preventDefault()
          submit(line)
        }}
      >
        <span className="mono">{session ? currentPrompt(session) : '>'}</span>
        <input
          aria-label="CLI input"
          value={line}
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => setLine(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Tab') {
              event.preventDefault()
              if (session) setLine(tabComplete(session, line))
            }
            if (event.key === '?' && session) {
              event.preventDefault()
              submit(`${line}?`)
            }
            if (event.key === 'ArrowUp') {
              event.preventDefault()
              const cmds = session?.device.history ?? []
              const next = cursor < 0 ? cmds.length - 1 : Math.max(0, cursor - 1)
              if (cmds[next]) {
                setCursor(next)
                setLine(cmds[next])
              }
            }
          }}
        />
      </form>
    </div>
  )
}
