import type { Session } from './cli'

const KEY = 'ccna-mastery-lab-sessions-v1'

export interface LabSave {
  sessions: Record<string, Session>
  histories: Record<string, string[]>
  answer?: string
}

export type LabSaveMap = Record<string, LabSave>

export function loadLabSaves(): LabSaveMap {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as LabSaveMap
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export function writeLabSaves(saves: LabSaveMap): void {
  localStorage.setItem(KEY, JSON.stringify(saves))
}

export function saveLabState(labId: string, save: LabSave): void {
  const saves = loadLabSaves()
  saves[labId] = save
  writeLabSaves(saves)
}

export function dropLabSave(saves: LabSaveMap, labId: string): LabSaveMap {
  const next = { ...saves }
  delete next[labId]
  return next
}

export function dropLabSaves(saves: LabSaveMap, labIds: string[]): LabSaveMap {
  const next = { ...saves }
  for (const id of labIds) delete next[id]
  return next
}

export function clearLabSave(labId: string): void {
  writeLabSaves(dropLabSave(loadLabSaves(), labId))
}

export function clearLabSaves(labIds: string[]): void {
  writeLabSaves(dropLabSaves(loadLabSaves(), labIds))
}

export function clearAllLabSaves(): void {
  localStorage.removeItem(KEY)
}

export function replaceLabSaves(saves: LabSaveMap): void {
  writeLabSaves(saves)
}

export function restoredSessions(labId: string, deviceNames: string[]): Record<string, Session> | null {
  const save = loadLabSaves()[labId]
  if (!save?.sessions) return null
  if (!deviceNames.every((name) => save.sessions[name]?.device)) return null
  return save.sessions
}

export function restoredLab(labId: string): LabSave | null {
  return loadLabSaves()[labId] ?? null
}
