import { useEffect, useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { QuestionInput, correctValue, describeAnswer, formatTime, grade } from '../components/QuestionWidgets'
import { domains } from '../data/blueprint'
import { buildExam, buildWeakDrill, filterQuestions, questionBank, readinessVerdict } from '../data/questions'
import { Confetti } from '../components/Confetti'
import { useFeedback } from '../components/Feedback'
import { ProgressRing } from '../components/ProgressRing'
import { resetExamHistory, resetSubnetStats } from '../lib/progress'
import { answersMatch, generateSubnetProblem, type SubnetProblem } from '../lib/subnet'
import { useProgress } from '../state'
import type { ExamQuestion } from '../types'

export function BankPage() {
  const [domain, setDomain] = useState('all')
  const [difficulty, setDifficulty] = useState('all')
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<unknown>(undefined)
  const [checked, setChecked] = useState(false)
  const list = useMemo(() => filterQuestions(domain, difficulty), [domain, difficulty])
  const question = list[index]
  return (
    <div>
      <h1>Question bank</h1>
      <p className="lede">{questionBank.length} questions. Filter by domain and difficulty, then check the explanation.</p>
      <div className="row">
        <label>Domain
          <select value={domain} onChange={(e) => { setDomain(e.target.value); setIndex(0); setAnswer(undefined); setChecked(false) }}>
            <option value="all">All domains</option>
            {domains.filter((d) => d.id !== 'bridge').map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </label>
        <label>Difficulty
          <select value={difficulty} onChange={(e) => { setDifficulty(e.target.value); setIndex(0); setAnswer(undefined); setChecked(false) }}>
            <option value="all">All difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>
      </div>
      <p className="muted">{list.length} matching questions</p>
      {!question && <p className="card">No questions match those filters.</p>}
      {question && (
        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="pill">{question.domain} · {question.difficulty} · {question.kind}</span>
            <span>{index + 1} / {list.length}</span>
          </div>
          <h2>{question.prompt}</h2>
          {question.exhibit && <pre className="cli">{question.exhibit}</pre>}
          <QuestionInput question={question} value={answer} onChange={setAnswer} />
          <div className="row">
            <button className="btn primary" type="button" onClick={() => setChecked(true)}>Check</button>
            <button className="btn" type="button" disabled={index === 0} onClick={() => { setIndex((v) => v - 1); setAnswer(undefined); setChecked(false) }}>Back</button>
            <button className="btn" type="button" disabled={index >= list.length - 1} onClick={() => { setIndex((v) => v + 1); setAnswer(undefined); setChecked(false) }}>Next</button>
          </div>
          {checked && (
            <div>
              <p className={grade(question, answer) ? 'ok' : 'bad'}>{grade(question, answer) ? 'Correct' : 'Incorrect'}</p>
              <p className="muted">Correct answer: {describeAnswer(question, correctValue(question))}</p>
              <p>{question.explain}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function SessionExam({ title, intro, build, minutes, verdict }: { title: string; intro: string; build: () => ExamQuestion[]; minutes: number; verdict?: boolean }) {
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const [exam, setExam] = useState<ExamQuestion[] | null>(null)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, unknown>>({})
  const [left, setLeft] = useState(minutes * 60)
  const [done, setDone] = useState(false)
  const [celebrate, setCelebrate] = useState(false)

  const finish = () => {
    if (!exam || done) return
    const scored = exam.map((q) => ({ q, ok: grade(q, answers[q.id]) }))
    const score = scored.filter((s) => s.ok).length
    const domainScores: Record<string, number> = {}
    for (const domain of domains.filter((d) => d.id !== 'bridge')) {
      const subset = scored.filter((s) => s.q.domain === domain.id)
      domainScores[domain.id] = subset.length ? subset.filter((s) => s.ok).length / subset.length : 0
    }
    setProgress((prev) => ({
      ...prev,
      examScores: [...prev.examScores, { id: `exam-${Date.now()}`, score, total: exam.length, at: Date.now(), domainScores }],
    }))
    setDone(true)
    setCelebrate(true)
  }

  useEffect(() => {
    if (!exam || done) {
      document.body.classList.remove('exam-focus')
      return
    }
    document.body.classList.add('exam-focus')
    return () => document.body.classList.remove('exam-focus')
  }, [exam, done])

  useEffect(() => {
    if (!celebrate) return
    const id = window.setTimeout(() => setCelebrate(false), 1600)
    return () => window.clearTimeout(id)
  }, [celebrate])

  useEffect(() => {
    if (!exam || done) return
    const id = window.setInterval(() => setLeft((n) => (n <= 1 ? 0 : n - 1)), 1000)
    return () => window.clearInterval(id)
  }, [exam, done])

  useEffect(() => {
    if (exam && !done && left === 0) finish()
  }, [left, exam, done])

  if (!exam) {
    return (
      <div className="card">
        <h1>{title}</h1>
        <p>{intro}</p>
        <div className="row">
          <button className="btn primary" type="button" onClick={() => { setExam(build()); setAnswers({}); setIndex(0); setDone(false); setLeft(minutes * 60) }}>Start</button>
          <button
            className="btn"
            type="button"
            onClick={() => confirm({
              title: 'Reset exam history',
              body: 'This clears every saved practice exam, simulation, and drill score. Lessons, labs, flashcards, streaks, and subnet stats stay.',
              confirmLabel: 'Reset exams',
              onConfirm: () => {
                setProgress((prev) => resetExamHistory(prev))
                toast('Exam history was cleared.')
              },
            })}
          >
            Reset exam history
          </button>
        </div>
        <p className="muted">{progress.examScores.length} saved attempt{progress.examScores.length === 1 ? '' : 's'}</p>
      </div>
    )
  }

  if (done) {
    const score = exam.filter((q) => grade(q, answers[q.id])).length
    const domainScores: Record<string, number> = {}
    for (const domain of domains.filter((d) => d.id !== 'bridge')) {
      const subset = exam.filter((q) => q.domain === domain.id)
      domainScores[domain.id] = subset.length ? subset.filter((q) => grade(q, answers[q.id])).length / subset.length : 0
    }
    const result = readinessVerdict(score, exam.length, domainScores)
    return (
      <div>
        {celebrate && <Confetti />}
        <h1>{title} review</h1>
        <p className="lede">{score} / {exam.length} · {Math.round((score / exam.length) * 100)}%</p>
        {verdict && (
          <div className="card">
            <div className="kicker">Readiness verdict</div>
            <h2>{result.label}</h2>
            <p>{result.detail}</p>
            {domains.filter((d) => d.id !== 'bridge').map((domain) => (
              <p key={domain.id}>{domain.name}: {Math.round((domainScores[domain.id] ?? 0) * 100)}%</p>
            ))}
          </div>
        )}
        {exam.map((q) => (
          <div key={q.id} className="card">
            <strong>{q.prompt}</strong>
            {q.exhibit && <pre className="cli">{q.exhibit}</pre>}
            <p className={grade(q, answers[q.id]) ? 'ok' : 'bad'}>{grade(q, answers[q.id]) ? 'Correct' : 'Incorrect'}</p>
            <p className="muted">Your answer: {describeAnswer(q, answers[q.id])}</p>
            <p className="muted">Correct answer: {describeAnswer(q, correctValue(q))}</p>
            <p className="muted">{q.explain}</p>
          </div>
        ))}
      </div>
    )
  }

  const question = exam[index]
  const answered = (id: string) => answers[id] !== undefined && answers[id] !== ''
  return (
    <div className="exam-shell">
      <div className="exam-top card">
        <div>
          <NavLink className="btn exam-exit" to="/practice">Leave exam</NavLink>
          <div className="kicker">{title}</div>
          <strong>Question {index + 1} of {exam.length}</strong>
        </div>
        <ProgressRing value={Math.round((left / (minutes * 60)) * 100)} label="left" display={formatTime(left)} />
        <button className="btn primary" type="button" onClick={finish}>Submit</button>
      </div>
      <div className="exam-grid">
        <div className="card">
          <p className="muted">{question.domain} · {question.difficulty} · {question.kind}</p>
          <h2>{question.prompt}</h2>
          {question.exhibit && <pre className="cli">{question.exhibit}</pre>}
          <QuestionInput question={question} value={answers[question.id]} onChange={(value) => setAnswers((prev) => ({ ...prev, [question.id]: value }))} />
          <div className="row">
            <button className="btn" type="button" disabled={index === 0} onClick={() => setIndex((v) => v - 1)}>Back</button>
            {index < exam.length - 1 && <button className="btn primary" type="button" onClick={() => setIndex((v) => v + 1)}>Next</button>}
            <button className="btn" type="button" onClick={finish}>Submit</button>
          </div>
        </div>
        <nav className="card qnav" aria-label="Question navigator">
          {exam.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              className={`${answered(item.id) ? 'answered' : ''} ${itemIndex === index ? 'current' : ''}`}
              aria-current={itemIndex === index ? 'true' : undefined}
              aria-label={`Question ${itemIndex + 1}${answered(item.id) ? ', answered' : ''}`}
              onClick={() => setIndex(itemIndex)}
            >
              {itemIndex + 1}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}

export function ExamPage() {
  return <SessionExam title="Practice exam" intro="50 questions weighted like CCNA 200-301 v1.1. You have 120 minutes." build={() => buildExam(50)} minutes={120} />
}

export function SimPage() {
  return <SessionExam title="Exam simulation" intro="100 questions weighted by the v1.1 blueprint: fundamentals 20%, network access 20%, IP connectivity 25%, IP services 10%, security 15%, automation 10%. You have 120 minutes. The review ends with a readiness verdict." build={() => buildExam(100)} minutes={120} verdict />
}

export function DrillPage() {
  const { progress } = useProgress()
  const scores = useMemo(() => {
    const latest = progress.examScores.at(-1)?.domainScores
    if (latest) return latest
    return Object.fromEntries(domains.filter((d) => d.id !== 'bridge').map((d) => [d.id, 0]))
  }, [progress])
  const hasScores = Boolean(progress.examScores.at(-1))
  const weakest = [...domains.filter((d) => d.id !== 'bridge')]
    .sort((a, b) => (scores[a.id] ?? 0) - (scores[b.id] ?? 0) || b.weight - a.weight)
    .slice(0, 3)
  return (
    <div>
      <p className="lede">{hasScores ? `This drill targets your lowest domains: ${weakest.map((d) => d.name).join(', ')}.` : `No exam score yet, so the drill starts with the highest-weight domains: ${weakest.map((d) => d.name).join(', ')}.`}</p>
      <SessionExam title="Weak-area drill" intro="20 questions drawn from your three lowest domains. If you have not sat an exam yet, the drill starts with the domains that have the least recorded progress." build={() => buildWeakDrill(scores, 20)} minutes={30} />
    </div>
  )
}

export function SpeedPage() {
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const [running, setRunning] = useState(false)
  const [started, setStarted] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [problem, setProblem] = useState<SubnetProblem>(() => generateSubnetProblem())
  const [answer, setAnswer] = useState('')
  const [done, setDone] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [log, setLog] = useState<string[]>([])
  const finished = done >= 10

  useEffect(() => {
    if (!running || finished) return
    const id = window.setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 250)
    return () => window.clearInterval(id)
  }, [running, finished, started])

  return (
    <div className="card">
      <div className="kicker">Subnetting speed-run</div>
      <h1>10 problems, one clock</h1>
      <p className="muted">Answer network, broadcast, host count, mask, prefix, membership, or VLSM questions as fast as you can. The clock starts with the first problem.</p>
      <p className="muted">Subnet stats: {progress.subnetStats.correct} correct of {progress.subnetStats.attempted} attempted</p>
      <button
        className="btn"
        type="button"
        onClick={() => confirm({
          title: 'Reset subnetting stats',
          body: 'This clears subnetting attempts and correct answers from the trainer and the speed-run. Lessons, labs, exams, flashcards, and streaks stay.',
          confirmLabel: 'Reset subnet stats',
          onConfirm: () => {
            setProgress((prev) => resetSubnetStats(prev))
            toast('Subnetting stats were cleared.')
          },
        })}
      >
        Reset subnet stats
      </button>
      {!running && !finished && <button className="btn primary" type="button" onClick={() => { setRunning(true); setStarted(Date.now()); setElapsed(0); setDone(0); setCorrect(0); setLog([]); setProblem(generateSubnetProblem()); setAnswer('') }}>Start speed-run</button>}
      {running && !finished && (
        <div>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span>Problem {done + 1} of 10</span>
            <span className="mono">{formatTime(elapsed)}</span>
          </div>
          <h2>{problem.prompt}</h2>
          <form className="row" onSubmit={(event) => {
            event.preventDefault()
            const ok = answersMatch(answer, problem.answer)
            setCorrect((n) => n + (ok ? 1 : 0))
            setDone((n) => n + 1)
            setLog((prev) => [...prev, `${ok ? 'Correct' : 'Miss'} · ${problem.prompt} · ${problem.answer}`])
            setProblem(generateSubnetProblem())
            setAnswer('')
            setProgress((prev) => ({ ...prev, subnetStats: { attempted: prev.subnetStats.attempted + 1, correct: prev.subnetStats.correct + (ok ? 1 : 0) } }))
            if (done + 1 >= 10) setRunning(false)
          }}>
            <input className="search" style={{ maxWidth: 280 }} value={answer} onChange={(e) => setAnswer(e.target.value)} aria-label="Speed-run answer" />
            <button className="btn primary" type="submit">Submit</button>
          </form>
        </div>
      )}
      {finished && (
        <div>
          <h2>{correct} / 10 in {formatTime(elapsed)}</h2>
          <p>{correct >= 8 && elapsed <= 300 ? 'Exam pace: at least 8 correct within 5 minutes.' : 'Keep practicing until 8 of 10 land inside 5 minutes.'}</p>
          <ul>{log.map((item) => <li key={item}>{item}</li>)}</ul>
          <button className="btn" type="button" onClick={() => { setDone(0); setRunning(false); setElapsed(0) }}>Reset</button>
        </div>
      )}
      <p><NavLink to="/practice/subnet">Open the untimed subnetting trainer</NavLink></p>
    </div>
  )
}
