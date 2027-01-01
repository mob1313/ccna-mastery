import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react'

interface ConfirmRequest {
  title: string
  body: string
  confirmLabel: string
  doubleConfirm?: boolean
  onConfirm: () => void
}

interface FeedbackApi {
  confirm: (request: ConfirmRequest) => void
  toast: (message: string) => void
}

const Ctx = createContext<FeedbackApi | null>(null)

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<ConfirmRequest | null>(null)
  const [typed, setTyped] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const titleId = useId()
  const cancelRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!request) return
    previousFocus.current = document.activeElement as HTMLElement | null
    cancelRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setRequest(null)
        return
      }
      if (event.key !== 'Tab') return
      const dialog = document.querySelector('.dialog')
      if (!dialog) return
      const focusable = [...dialog.querySelectorAll<HTMLElement>('button, input, [href], select, textarea')]
        .filter((el) => !el.hasAttribute('disabled'))
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previousFocus.current?.focus()
    }
  }, [request])

  useEffect(() => {
    if (!message) return
    const id = window.setTimeout(() => setMessage(null), 3200)
    return () => window.clearTimeout(id)
  }, [message])

  const api: FeedbackApi = {
    confirm: (next) => {
      setTyped('')
      setRequest(next)
    },
    toast: (text) => setMessage(text),
  }

  const ready = !request?.doubleConfirm || typed.trim() === 'RESET'

  return (
    <Ctx.Provider value={api}>
      {children}
      {request && (
        <div
          className="dialog-scrim"
          onClick={(event) => {
            if (event.target === event.currentTarget) setRequest(null)
          }}
        >
          <div className="dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
            <h2 id={titleId}>{request.title}</h2>
            <p>{request.body}</p>
            {request.doubleConfirm && (
              <label className="dialog-confirm">
                Type RESET to confirm
                <input value={typed} onChange={(event) => setTyped(event.target.value)} autoComplete="off" />
              </label>
            )}
            <div className="row">
              <button ref={cancelRef} className="btn" type="button" onClick={() => setRequest(null)}>Cancel</button>
              <button
                className="btn danger"
                type="button"
                disabled={!ready}
                onClick={() => {
                  request.onConfirm()
                  setRequest(null)
                }}
              >
                {request.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
      {message && <div className="toast" role="status">{message}</div>}
    </Ctx.Provider>
  )
}

export function useFeedback() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('FeedbackProvider missing')
  return ctx
}
