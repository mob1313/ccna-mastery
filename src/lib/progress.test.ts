import assert from 'node:assert/strict'
import { test } from 'node:test'
import { domainReadiness, emptyProgress, markLab, markLesson, recordQuiz, reviewCard, touchStudy } from './progress.ts'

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
