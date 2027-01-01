import type { DomainId } from '../types'

const KEY = 'ccna-mastery-progress-v1'

export interface CardState {
  ease: number
  interval: number
  due: number
  reps: number
}

export interface ProgressState {
  completedLessons: string[]
  quizScores: Record<string, number>
  completedLabs: string[]
  examScores: { id: string; score: number; total: number; at: number; domainScores: Record<string, number> }[]
  flashcards: Record<string, CardState>
  streak: number
  lastStudyDay: string | null
  studyDays: string[]
  theme: 'dark' | 'light'
  planId: string | null
  planChecks: string[]
  subnetStats: { attempted: number; correct: number }
  lastLessonId: string | null
  lastLabId: string | null
}

export const emptyProgress = (): ProgressState => ({
  completedLessons: [],
  quizScores: {},
  completedLabs: [],
  examScores: [],
  flashcards: {},
  streak: 0,
  lastStudyDay: null,
  studyDays: [],
  theme: 'dark',
  planId: null,
  planChecks: [],
  subnetStats: { attempted: 0, correct: 0 },
  lastLessonId: null,
  lastLabId: null,
})

export function todayStamp(d = new Date()): string {
  return d.toISOString().slice(0, 10)
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyProgress()
    return { ...emptyProgress(), ...JSON.parse(raw) }
  } catch {
    return emptyProgress()
  }
}

export function saveProgress(state: ProgressState): void {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function touchStudy(state: ProgressState, day = todayStamp()): ProgressState {
  if (state.lastStudyDay === day) return state
  const yesterday = todayStamp(new Date(Date.now() - 86400000))
  const streak = state.lastStudyDay === yesterday ? state.streak + 1 : 1
  const studyDays = state.studyDays.includes(day) ? state.studyDays : [...state.studyDays, day]
  return { ...state, streak, lastStudyDay: day, studyDays }
}

export function markLesson(state: ProgressState, lessonId: string): ProgressState {
  const completedLessons = state.completedLessons.includes(lessonId)
    ? state.completedLessons
    : [...state.completedLessons, lessonId]
  return touchStudy({ ...state, completedLessons })
}

export function recordQuiz(state: ProgressState, lessonId: string, score: number): ProgressState {
  const prev = state.quizScores[lessonId] ?? 0
  return touchStudy({ ...state, quizScores: { ...state.quizScores, [lessonId]: Math.max(prev, score) } })
}

export function markLab(state: ProgressState, labId: string): ProgressState {
  const completedLabs = state.completedLabs.includes(labId) ? state.completedLabs : [...state.completedLabs, labId]
  return touchStudy({ ...state, completedLabs })
}

export function reviewCard(state: ProgressState, cardId: string, quality: 0 | 1 | 2 | 3): ProgressState {
  const prev = state.flashcards[cardId] ?? { ease: 2.5, interval: 0, due: 0, reps: 0 }
  let { ease, interval, reps } = prev
  if (quality < 2) {
    reps = 0
    interval = 1
  } else {
    reps += 1
    if (reps === 1) interval = 1
    else if (reps === 2) interval = 3
    else interval = Math.round(interval * ease)
    ease = Math.max(1.3, ease + (0.1 - (3 - quality) * (0.08 + (3 - quality) * 0.02)))
  }
  const due = Date.now() + interval * 86400000
  return touchStudy({ ...state, flashcards: { ...state.flashcards, [cardId]: { ease, interval, due, reps } } })
}

export interface ReadinessInput {
  lessonIdsByDomain: Record<string, string[]>
  labIdsByDomain: Record<string, string[]>
  quizLessonIdsByDomain: Record<string, string[]>
}

export function domainReadiness(state: ProgressState, domain: DomainId, input: ReadinessInput): number {
  const lessons = input.lessonIdsByDomain[domain] ?? []
  const labs = input.labIdsByDomain[domain] ?? []
  const quizzes = input.quizLessonIdsByDomain[domain] ?? []
  const lessonPct = lessons.length ? lessons.filter((id) => state.completedLessons.includes(id)).length / lessons.length : 0
  const labPct = labs.length ? labs.filter((id) => state.completedLabs.includes(id)).length / labs.length : 0
  const quizPct = quizzes.length
    ? quizzes.reduce((sum, id) => sum + (state.quizScores[id] ?? 0), 0) / quizzes.length
    : 0
  const exam = [...state.examScores].reverse().find((e) => e.domainScores[domain] !== undefined)
  const examPct = exam ? exam.domainScores[domain] : 0
  return Math.round((lessonPct * 0.35 + quizPct * 0.25 + labPct * 0.2 + examPct * 0.2) * 100)
}

export function overallReadiness(scores: number[]): number {
  if (!scores.length) return 0
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
}

export function rememberLesson(state: ProgressState, lessonId: string): ProgressState {
  return state.lastLessonId === lessonId ? state : { ...state, lastLessonId: lessonId }
}

export function rememberLab(state: ProgressState, labId: string): ProgressState {
  return state.lastLabId === labId ? state : { ...state, lastLabId: labId }
}

export function resetLesson(state: ProgressState, lessonId: string): ProgressState {
  const quizScores = { ...state.quizScores }
  delete quizScores[lessonId]
  return {
    ...state,
    completedLessons: state.completedLessons.filter((id) => id !== lessonId),
    quizScores,
    lastLessonId: state.lastLessonId === lessonId ? null : state.lastLessonId,
  }
}

export function resetLessonQuiz(state: ProgressState, lessonId: string): ProgressState {
  const quizScores = { ...state.quizScores }
  delete quizScores[lessonId]
  return { ...state, quizScores }
}

export function resetLab(state: ProgressState, labId: string): ProgressState {
  return {
    ...state,
    completedLabs: state.completedLabs.filter((id) => id !== labId),
    lastLabId: state.lastLabId === labId ? null : state.lastLabId,
  }
}

export function resetDomain(state: ProgressState, lessonIds: string[], labIds: string[]): ProgressState {
  const lessons = new Set(lessonIds)
  const labs = new Set(labIds)
  const quizScores = { ...state.quizScores }
  for (const id of lessonIds) delete quizScores[id]
  return {
    ...state,
    completedLessons: state.completedLessons.filter((id) => !lessons.has(id)),
    completedLabs: state.completedLabs.filter((id) => !labs.has(id)),
    quizScores,
    lastLessonId: state.lastLessonId && lessons.has(state.lastLessonId) ? null : state.lastLessonId,
    lastLabId: state.lastLabId && labs.has(state.lastLabId) ? null : state.lastLabId,
  }
}

export function resetExamHistory(state: ProgressState): ProgressState {
  return { ...state, examScores: [] }
}

export function resetFlashcards(state: ProgressState): ProgressState {
  return { ...state, flashcards: {} }
}

export function resetStreak(state: ProgressState): ProgressState {
  return { ...state, streak: 0, lastStudyDay: null, studyDays: [] }
}

export function resetSubnetStats(state: ProgressState): ProgressState {
  return { ...state, subnetStats: { attempted: 0, correct: 0 } }
}

export function resetAllProgress(state: ProgressState): ProgressState {
  return { ...emptyProgress(), theme: state.theme }
}

export function exportProgressBackup(state: ProgressState, labSaves: unknown): string {
  return JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), progress: state, labSaves }, null, 2)
}

export function importProgressBackup(raw: string): { progress: ProgressState; labSaves: Record<string, unknown> } {
  const parsed = JSON.parse(raw) as { version?: number; progress?: Partial<ProgressState>; labSaves?: Record<string, unknown> }
  if (!parsed || parsed.version !== 1 || !parsed.progress || typeof parsed.progress !== 'object') {
    throw new Error('This file is not a CCNA Mastery progress backup.')
  }
  const progress = { ...emptyProgress(), ...parsed.progress }
  if (progress.theme !== 'light' && progress.theme !== 'dark') progress.theme = 'dark'
  return { progress, labSaves: parsed.labSaves && typeof parsed.labSaves === 'object' ? parsed.labSaves : {} }
}
