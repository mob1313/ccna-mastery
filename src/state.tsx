import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { loadProgress, saveProgress, type ProgressState } from './lib/progress'

interface Store {
  progress: ProgressState
  setProgress: (next: ProgressState | ((prev: ProgressState) => ProgressState)) => void
}

const Ctx = createContext<Store | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgressState] = useState<ProgressState>(() => {
    const loaded = loadProgress()
    document.documentElement.dataset.theme = loaded.theme
    return loaded
  })
  const setProgress = (next: ProgressState | ((prev: ProgressState) => ProgressState)) => {
    setProgressState((prev) => {
      const value = typeof next === 'function' ? next(prev) : next
      saveProgress(value)
      document.documentElement.dataset.theme = value.theme
      return value
    })
  }
  const store = useMemo(() => ({ progress, setProgress }), [progress])
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export function useProgress() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('ProgressProvider missing')
  return ctx
}
