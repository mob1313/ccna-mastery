import { useMemo, useState } from 'react'
import { domains } from '../data/blueprint'
import { labs } from '../data/labs'
import { lessons } from '../data/lessons'
import { useFeedback } from '../components/Feedback'
import {
  exportProgressBackup,
  importProgressBackup,
  resetAllProgress,
  resetDomain,
  resetExamHistory,
  resetFlashcards,
  resetLab,
  resetLesson,
  resetLessonQuiz,
  resetStreak,
  resetSubnetStats,
} from '../lib/progress'
import { clearAllLabSaves, clearLabSave, clearLabSaves, loadLabSaves, replaceLabSaves, type LabSaveMap } from '../lib/labStore'
import { useProgress } from '../state'

export function ProgressPage() {
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const [lessonId, setLessonId] = useState(lessons[0]?.id ?? '')
  const [labId, setLabId] = useState(labs[0]?.id ?? '')
  const lesson = useMemo(() => lessons.find((item) => item.id === lessonId), [lessonId])
  const lab = useMemo(() => labs.find((item) => item.id === labId), [labId])

  const ask = (title: string, body: string, confirmLabel: string, action: () => void, doubleConfirm = false) => {
    confirm({
      title,
      body,
      confirmLabel,
      doubleConfirm,
      onConfirm: () => {
        action()
        toast(`${title} is done.`)
      },
    })
  }

  return (
    <div>
      <div className="kicker">Settings</div>
      <h1>Progress and resets</h1>
      <p className="lede">Each reset names exactly what it clears. Export a backup first if you want to keep a copy. Theme stays when you reset progress.</p>
      <div className="grid cards">
        <div className="card"><h3>{progress.completedLessons.length}</h3><p className="muted">Lessons completed</p></div>
        <div className="card"><h3>{Object.keys(progress.quizScores).length}</h3><p className="muted">Lesson quizzes scored</p></div>
        <div className="card"><h3>{progress.completedLabs.length}</h3><p className="muted">Labs completed</p></div>
        <div className="card"><h3>{progress.examScores.length}</h3><p className="muted">Exam attempts saved</p></div>
        <div className="card"><h3>{Object.keys(progress.flashcards).length}</h3><p className="muted">Flashcards scheduled</p></div>
        <div className="card"><h3>{progress.streak}</h3><p className="muted">Day streak</p></div>
      </div>

      <section className="card" style={{ marginTop: 16 }}>
        <h2>Backup</h2>
        <p className="muted">The backup includes lesson, quiz, lab, exam, flashcard, streak, subnet, planner, and saved simulator state.</p>
        <div className="row">
          <button
            className="btn primary"
            type="button"
            onClick={() => {
              const blob = new Blob([exportProgressBackup(progress, loadLabSaves())], { type: 'application/json' })
              const url = URL.createObjectURL(blob)
              const link = document.createElement('a')
              link.href = url
              link.download = 'ccna-mastery-progress.json'
              link.click()
              URL.revokeObjectURL(url)
              toast('Progress backup downloaded.')
            }}
          >
            Export progress
          </button>
          <label className="btn">
            Import progress
            <input
              className="sr-only"
              type="file"
              accept="application/json"
              onChange={async (event) => {
                const file = event.target.files?.[0]
                event.target.value = ''
                if (!file) return
                try {
                  const backup = importProgressBackup(await file.text())
                  setProgress(backup.progress)
                  replaceLabSaves(backup.labSaves as LabSaveMap)
                  toast('Progress backup imported.')
                } catch (error) {
                  toast(error instanceof Error ? error.message : 'The backup could not be imported.')
                }
              }}
            />
          </label>
        </div>
      </section>

      <section className="card">
        <h2>Lesson and quiz</h2>
        <label>Lesson
          <select value={lessonId} onChange={(event) => setLessonId(event.target.value)}>
            {lessons.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </label>
        <div className="row">
          <button className="btn" type="button" onClick={() => ask(
            'Reset lesson',
            `This clears completion and the quiz score for ${lesson?.title ?? lessonId}. Other lessons, labs, exams, flashcards, streaks, and subnet stats stay.`,
            'Reset lesson',
            () => setProgress((prev) => resetLesson(prev, lessonId)),
          )}>Reset this lesson</button>
          <button className="btn" type="button" onClick={() => ask(
            'Reset lesson quiz',
            `This clears only the quiz score for ${lesson?.title ?? lessonId}. Lesson completion and every other record stay.`,
            'Reset quiz',
            () => setProgress((prev) => resetLessonQuiz(prev, lessonId)),
          )}>Reset this quiz</button>
        </div>
      </section>

      <section className="card">
        <h2>Lab</h2>
        <label>Lab
          <select value={labId} onChange={(event) => setLabId(event.target.value)}>
            {labs.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </label>
        <div className="row">
          <button className="btn" type="button" onClick={() => ask(
            'Reset lab',
            `This clears completion for ${lab?.title ?? labId} and deletes its saved simulator state, so the lab starts fresh. Other labs stay.`,
            'Reset lab',
            () => {
              setProgress((prev) => resetLab(prev, labId))
              clearLabSave(labId)
            },
          )}>Reset this lab</button>
        </div>
      </section>

      <section className="card">
        <h2>Domain</h2>
        <p className="muted">A domain reset clears that domain’s lesson completion, quiz scores, lab completion, and saved simulator state. Exam history stays.</p>
        <div className="row">
          {domains.filter((domain) => domain.id !== 'bridge').map((domain) => (
            <button
              key={domain.id}
              className="btn"
              type="button"
              onClick={() => {
                const lessonIds = lessons.filter((item) => item.domain === domain.id).map((item) => item.id)
                const labIds = labs.filter((item) => item.domain === domain.id).map((item) => item.id)
                ask(
                  `Reset ${domain.name}`,
                  `This clears ${lessonIds.length} lessons, their quiz scores, ${labIds.length} labs, and the saved simulator state for those labs in ${domain.name}. Other domains, exam history, flashcards, streaks, and subnet stats stay.`,
                  'Reset domain',
                  () => {
                    setProgress((prev) => resetDomain(prev, lessonIds, labIds))
                    clearLabSaves(labIds)
                  },
                )
              }}
            >
              Reset {domain.name}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Practice records</h2>
        <div className="row">
          <button className="btn" type="button" onClick={() => ask(
            'Reset exam history',
            'This clears every saved practice exam, simulation, and drill score. Lessons, labs, flashcards, streaks, and subnet stats stay.',
            'Reset exams',
            () => setProgress((prev) => resetExamHistory(prev)),
          )}>Reset exam history</button>
          <button className="btn" type="button" onClick={() => ask(
            'Reset flashcards',
            'This clears spaced-repetition ease, interval, due date, and review count for every flashcard. Lessons, labs, exams, streaks, and subnet stats stay.',
            'Reset flashcards',
            () => setProgress((prev) => resetFlashcards(prev)),
          )}>Reset flashcards</button>
          <button className="btn" type="button" onClick={() => ask(
            'Reset streak',
            'This clears the day streak, the last study day, and the list of study days. Lessons, labs, exams, flashcards, and subnet stats stay.',
            'Reset streak',
            () => setProgress((prev) => resetStreak(prev)),
          )}>Reset streak</button>
          <button className="btn" type="button" onClick={() => ask(
            'Reset subnetting stats',
            'This clears subnetting attempts and correct answers from the trainer and the speed-run. Lessons, labs, exams, flashcards, and streaks stay.',
            'Reset subnet stats',
            () => setProgress((prev) => resetSubnetStats(prev)),
          )}>Reset subnet stats</button>
        </div>
      </section>

      <section className="card danger-card">
        <h2>Reset all progress</h2>
        <p>This clears lesson completion, quiz scores, lab completion, saved simulator state, exam history, flashcard scheduling, streaks, study days, subnet stats, planner checks, and continue-where-you-left-off markers. The color theme stays.</p>
        <button className="btn danger" type="button" onClick={() => ask(
          'Reset all progress',
          'This clears lesson completion, quiz scores, lab completion, saved simulator state, exam history, flashcard scheduling, streaks, study days, subnet stats, planner checks, and continue markers. The color theme stays. This cannot be undone unless you exported a backup.',
          'Reset everything',
          () => {
            setProgress((prev) => resetAllProgress(prev))
            clearAllLabSaves()
          },
          true,
        )}>Reset all progress</button>
      </section>
    </div>
  )
}
