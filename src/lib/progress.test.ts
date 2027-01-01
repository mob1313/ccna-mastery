import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  domainReadiness,
  emptyProgress,
  exportProgressBackup,
  importProgressBackup,
  markLab,
  markLesson,
  recordQuiz,
  resetAllProgress,
  resetDomain,
  resetExamHistory,
  resetFlashcards,
  resetLab,
  resetLesson,
  resetLessonQuiz,
  resetStreak,
  resetSubnetStats,
  reviewCard,
  touchStudy,
} from './progress.ts'

test('progress helpers record lessons, quizzes, labs, and streaks', () => {
  let state = emptyProgress()
  state = markLesson(state, 'ipv4')
  state = recordQuiz(state, 'ipv4', 0.8)
  state = markLab(state, 'lab-vlan')
  assert.deepEqual(state.completedLessons, ['ipv4'])
  assert.equal(state.quizScores.ipv4, 0.8)
  assert.deepEqual(state.completedLabs, ['lab-vlan'])
  assert.equal(state.streak, 1)
  const again = touchStudy(state)
  assert.equal(again.streak, 1)
})

test('spaced repetition schedules a card into the future after a good review', () => {
  let state = emptyProgress()
  state = reviewCard(state, 'card-1', 3)
  assert.ok(state.flashcards['card-1'].due > Date.now())
  assert.equal(state.flashcards['card-1'].reps, 1)
})

test('domain readiness weights lessons, quizzes, labs, and exams', () => {
  let state = emptyProgress()
  state = markLesson(state, 'a')
  state = recordQuiz(state, 'a', 1)
  state = markLab(state, 'l1')
  state.examScores.push({ id: 'e1', score: 40, total: 50, at: Date.now(), domainScores: { fundamentals: 0.8 } })
  const score = domainReadiness(state, 'fundamentals', {
    lessonIdsByDomain: { fundamentals: ['a'] },
    labIdsByDomain: { fundamentals: ['l1'] },
    quizLessonIdsByDomain: { fundamentals: ['a'] },
  })
  assert.equal(score, 96)
})

function seeded() {
  let state = emptyProgress()
  state = markLesson(state, 'ipv4')
  state = markLesson(state, 'ospf')
  state = recordQuiz(state, 'ipv4', 1)
  state = recordQuiz(state, 'ospf', 0.5)
  state = markLab(state, 'lab-vlan')
  state = markLab(state, 'lab-ospf')
  state = reviewCard(state, 'card-1', 3)
  state = {
    ...state,
    examScores: [{ id: 'e1', score: 40, total: 50, at: 1, domainScores: { fundamentals: 0.8 } }],
    subnetStats: { attempted: 4, correct: 3 },
    planChecks: ['ipv4'],
    lastLessonId: 'ipv4',
    lastLabId: 'lab-vlan',
    theme: 'light',
  }
  return state
}

test('resetting a lesson clears only that lesson completion and quiz score', () => {
  const next = resetLesson(seeded(), 'ipv4')
  assert.deepEqual(next.completedLessons, ['ospf'])
  assert.equal(next.quizScores.ipv4, undefined)
  assert.equal(next.quizScores.ospf, 0.5)
  assert.deepEqual(next.completedLabs, ['lab-vlan', 'lab-ospf'])
  assert.equal(next.examScores.length, 1)
  assert.equal(next.lastLessonId, null)
  assert.equal(next.streak, 1)
})

test('resetting a lesson quiz clears only that quiz score', () => {
  const next = resetLessonQuiz(seeded(), 'ipv4')
  assert.deepEqual(next.completedLessons, ['ipv4', 'ospf'])
  assert.equal(next.quizScores.ipv4, undefined)
  assert.equal(next.quizScores.ospf, 0.5)
  assert.deepEqual(next.completedLabs, ['lab-vlan', 'lab-ospf'])
})

test('resetting a lab clears only that lab completion', () => {
  const next = resetLab(seeded(), 'lab-vlan')
  assert.deepEqual(next.completedLabs, ['lab-ospf'])
  assert.deepEqual(next.completedLessons, ['ipv4', 'ospf'])
  assert.equal(next.lastLabId, null)
  assert.equal(next.quizScores.ipv4, 1)
})

test('resetting a domain clears only that domain lessons, quizzes, and labs', () => {
  const next = resetDomain(seeded(), ['ipv4'], ['lab-vlan'])
  assert.deepEqual(next.completedLessons, ['ospf'])
  assert.equal(next.quizScores.ipv4, undefined)
  assert.equal(next.quizScores.ospf, 0.5)
  assert.deepEqual(next.completedLabs, ['lab-ospf'])
  assert.equal(next.examScores.length, 1)
  assert.equal(next.flashcards['card-1'].reps, 1)
})

test('resetting exam history leaves lessons, labs, and flashcards', () => {
  const next = resetExamHistory(seeded())
  assert.deepEqual(next.examScores, [])
  assert.deepEqual(next.completedLessons, ['ipv4', 'ospf'])
  assert.equal(next.flashcards['card-1'].reps, 1)
})

test('resetting flashcards leaves exam history and subnet stats', () => {
  const next = resetFlashcards(seeded())
  assert.deepEqual(next.flashcards, {})
  assert.equal(next.examScores.length, 1)
  assert.deepEqual(next.subnetStats, { attempted: 4, correct: 3 })
})

test('resetting the streak leaves study progress', () => {
  const next = resetStreak(seeded())
  assert.equal(next.streak, 0)
  assert.equal(next.lastStudyDay, null)
  assert.deepEqual(next.studyDays, [])
  assert.deepEqual(next.completedLessons, ['ipv4', 'ospf'])
})

test('resetting subnet stats leaves the streak and lessons', () => {
  const next = resetSubnetStats(seeded())
  assert.deepEqual(next.subnetStats, { attempted: 0, correct: 0 })
  assert.equal(next.streak, 1)
  assert.deepEqual(next.completedLessons, ['ipv4', 'ospf'])
})

test('resetting all progress keeps the theme and clears learning records', () => {
  const next = resetAllProgress(seeded())
  assert.equal(next.theme, 'light')
  assert.deepEqual(next.completedLessons, [])
  assert.deepEqual(next.quizScores, {})
  assert.deepEqual(next.completedLabs, [])
  assert.deepEqual(next.examScores, [])
  assert.deepEqual(next.flashcards, {})
  assert.equal(next.streak, 0)
  assert.deepEqual(next.subnetStats, { attempted: 0, correct: 0 })
  assert.deepEqual(next.planChecks, [])
  assert.equal(next.lastLessonId, null)
})

test('progress backup round-trips and rejects unrelated files', () => {
  const state = seeded()
  const restored = importProgressBackup(exportProgressBackup(state, { 'lab-vlan': { sessions: {} } }))
  assert.equal(restored.progress.quizScores.ipv4, 1)
  assert.equal(restored.progress.theme, 'light')
  assert.ok(restored.labSaves['lab-vlan'])
  assert.throws(() => importProgressBackup('{"hello":true}'))
})
