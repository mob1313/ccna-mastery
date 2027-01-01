import { lazy, Suspense, useEffect, useState } from 'react'
import { NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { CodeBlock } from './components/CodeBlock'
import { Confetti } from './components/Confetti'
import { Diagram, Topology } from './components/Diagrams'
import { useFeedback } from './components/Feedback'
import { Counter, Reveal, Tilt } from './components/Motion'
import { ProgressRing } from './components/ProgressRing'
import { RadarChart } from './components/RadarChart'
import { StudyHeatmap } from './components/StudyHeatmap'
import { Terminal } from './components/Terminal'
import { blueprint, domains } from './data/blueprint'
import { flashcards } from './data/flashcards'
import { labById, labs } from './data/labs'
import { lessonById, lessons, nextLesson, prevLesson } from './data/lessons'
import { cheatsheets, glossary, studyPlans } from './data/reference'
import { stats } from './data/stats'
import { distractorReasons } from './data/distractors'
import { type Session } from './lib/cli'
import { bootLabSessions, syncLabNeighbors } from './lib/labBoot'
import { evaluateCheck } from './lib/labCheck'
import { clearLabSave, clearLabSaves, restoredLab, restoredSessions, saveLabState } from './lib/labStore'
import {
  domainReadiness,
  markLab,
  markLesson,
  overallReadiness,
  recordQuiz,
  rememberLab,
  rememberLesson,
  resetDomain,
  resetFlashcards,
  resetLab,
  resetLesson,
  resetLessonQuiz,
  resetSubnetStats,
  reviewCard,
} from './lib/progress'
import { answersMatch, generateSubnetProblem, type SubnetProblem } from './lib/subnet'
import { useProgress } from './state'
import type { Block, QuizItem } from './types'

const BankPage = lazy(() => import('./pages/PracticeModes').then((mod) => ({ default: mod.BankPage })))
const ExamPage = lazy(() => import('./pages/PracticeModes').then((mod) => ({ default: mod.ExamPage })))
const SimPage = lazy(() => import('./pages/PracticeModes').then((mod) => ({ default: mod.SimPage })))
const DrillPage = lazy(() => import('./pages/PracticeModes').then((mod) => ({ default: mod.DrillPage })))
const SpeedPage = lazy(() => import('./pages/PracticeModes').then((mod) => ({ default: mod.SpeedPage })))
const GuidesPage = lazy(() => import('./pages/Guides').then((mod) => ({ default: mod.GuidesPage })))
const GuidePage = lazy(() => import('./pages/Guides').then((mod) => ({ default: mod.GuidePage })))
const ProgressPage = lazy(() => import('./pages/ProgressPage').then((mod) => ({ default: mod.ProgressPage })))
const NetworkScene = lazy(() => import('./components/NetworkScene'))

const navGroups = [
  { label: 'Study', items: [['/', 'Home'], ['/learn', 'Learn'], ['/labs', 'Labs'], ['/guides', 'PT guides']] },
  { label: 'Practice', items: [['/practice', 'Practice'], ['/dashboard', 'Dashboard'], ['/progress', 'Progress']] },
  { label: 'Reference', items: [['/planner', 'Planner'], ['/glossary', 'Glossary'], ['/cheatsheets', 'Cheat sheets'], ['/blueprint', 'Blueprint']] },
] as const

const dock = [
  ['/', 'Home'],
  ['/learn', 'Learn'],
  ['/labs', 'Labs'],
  ['/practice', 'Practice'],
  ['/progress', 'Progress'],
] as const

const sectionLabels: Record<string, string> = {
  learn: 'Learn',
  labs: 'Labs',
  guides: 'PT guides',
  practice: 'Practice',
  dashboard: 'Dashboard',
  planner: 'Planner',
  glossary: 'Glossary',
  cheatsheets: 'Cheat sheets',
  blueprint: 'Blueprint',
  search: 'Search',
  progress: 'Progress',
}

const practiceLabels: Record<string, string> = {
  bank: 'Question bank',
  subnet: 'Subnetting trainer',
  speed: 'Speed-run',
  flashcards: 'Flashcards',
  exam: 'Practice exam',
  sim: 'Exam simulation',
  drill: 'Weak-area drill',
}

function freshHistories(names: string[]) {
  return Object.fromEntries(names.map((name) => [name, [`Connected to ${name}. Type ? for help.`]]))
}

export default function App() {
  const [open, setOpen] = useState(false)
  const { progress, setProgress } = useProgress()
  const location = useLocation()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'CCNA Mastery',
      '/learn': 'Learning path · CCNA Mastery',
      '/labs': 'Labs · CCNA Mastery',
      '/practice': 'Practice · CCNA Mastery',
      '/guides': 'Packet Tracer guides · CCNA Mastery',
      '/dashboard': 'Readiness · CCNA Mastery',
      '/planner': 'Planner · CCNA Mastery',
      '/glossary': 'Glossary · CCNA Mastery',
      '/cheatsheets': 'Cheat sheets · CCNA Mastery',
      '/blueprint': 'Blueprint · CCNA Mastery',
      '/search': 'Search · CCNA Mastery',
      '/progress': 'Progress and settings · CCNA Mastery',
    }
    document.title = titles[location.pathname] ?? 'CCNA Mastery'
  }, [location.pathname])

  const crumbs = breadcrumbs(location.pathname)

  return (
    <div className="shell">
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Skip to content
      </a>
      {open && <button className="scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">CC</div>
          <div>
            <strong>CCNA Mastery</strong>
            <small>200-301 v1.1 · v2.0 bridge</small>
          </div>
        </div>
        <nav className="nav" aria-label="Primary">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="nav-label">{group.label}</div>
              {group.items.map(([to, label]) => (
                <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className="card">
          <div className="kicker">Streak</div>
          <strong>{progress.streak} day{progress.streak === 1 ? '' : 's'}</strong>
          <p className="muted">{progress.completedLessons.length} lesson{progress.completedLessons.length === 1 ? '' : 's'} · {progress.completedLabs.length} lab{progress.completedLabs.length === 1 ? '' : 's'}</p>
          <NavLink className="btn" to="/progress">Progress and resets</NavLink>
        </div>
      </aside>
      <main className="main" id="main" tabIndex={-1}>
        <div className="topbar">
          <button className="icon-btn mobile-toggle" onClick={() => setOpen((v) => !v)} aria-label="Open menu" aria-expanded={open}>Menu</button>
          <form
            className="search"
            onSubmit={(event) => {
              event.preventDefault()
              navigate(`/search?q=${encodeURIComponent(query)}`)
            }}
          >
            <span aria-hidden>⌕</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search lessons, labs, commands, glossary" aria-label="Search" />
          </form>
          <button
            className="icon-btn"
            aria-label={progress.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setProgress((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }))}
          >
            {progress.theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`}>
                {index > 0 && <span aria-hidden> / </span>}
                {crumb.to ? <NavLink to={crumb.to}>{crumb.label}</NavLink> : <span aria-current="page">{crumb.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <div className="page" key={location.pathname}>
          <Suspense fallback={<div className="card skeleton" aria-busy="true" aria-label="Loading"><i /><i /><i /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:id" element={<LessonPage />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/labs/:id" element={<LabRoute />} />
            <Route path="/guides" element={<GuidesPage />} />
            <Route path="/guides/:labId" element={<GuidePage />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/practice/bank" element={<BankPage />} />
            <Route path="/practice/subnet" element={<SubnetPage />} />
            <Route path="/practice/speed" element={<SpeedPage />} />
            <Route path="/practice/flashcards" element={<FlashPage />} />
            <Route path="/practice/exam" element={<ExamPage />} />
            <Route path="/practice/sim" element={<SimPage />} />
            <Route path="/practice/drill" element={<DrillPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/cheatsheets" element={<CheatPage />} />
            <Route path="/blueprint" element={<BlueprintPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </div>
      </main>
      <nav className="dock" aria-label="Mobile">
        {dock.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>{label}</NavLink>
        ))}
      </nav>
    </div>
  )
}

function breadcrumbs(pathname: string) {
  const parts = pathname.split('/').filter(Boolean)
  if (!parts.length) return []
  const items: { label: string; to?: string }[] = [{ label: 'Home', to: '/' }]
  const section = parts[0]
  items.push({ label: sectionLabels[section] ?? section, to: parts[1] ? `/${section}` : undefined })
  if (parts[1]) {
    if (section === 'learn') items.push({ label: lessonById[parts[1]]?.title ?? parts[1] })
    else if (section === 'labs' || section === 'guides') items.push({ label: labById[parts[1]]?.title ?? parts[1] })
    else if (section === 'practice') items.push({ label: practiceLabels[parts[1]] ?? parts[1] })
    else items.push({ label: parts[1] })
  }
  return items
}

function Home() {
  const { progress } = useProgress()
  const lastLesson = progress.lastLessonId ? lessonById[progress.lastLessonId] : undefined
  const lastLab = progress.lastLabId ? labById[progress.lastLabId] : undefined
  const continueTo = lastLesson ? `/learn/${lastLesson.id}` : lastLab ? `/labs/${lastLab.id}` : '/learn'
  return (
    <div>
      <section className="hero hero-launch">
        <div>
          <div className="kicker">Cisco CCNA 200-301 · live fabric</div>
          <h1 className="gradient-text">From first packet to exam day.</h1>
          <p className="lede">A mastery path through the current v1.1 blueprint, with break-fix labs, Packet Tracer guides, a large question bank, and an exam simulation. A v2.0 bridge covers the February 3, 2027 refresh.</p>
          <div className="row">
            <NavLink className="btn primary" to="/learn">Start learning</NavLink>
            <NavLink className="btn" to={continueTo}>{lastLesson || lastLab ? 'Continue' : 'Open the path'}</NavLink>
            <NavLink className="btn" to="/labs">Open the labs</NavLink>
          </div>
          <div className="stat-row">
            <div><strong><Counter value={stats.lessons} /></strong><span className="muted">Lessons</span></div>
            <div><strong><Counter value={stats.labs} /></strong><span className="muted">Labs</span></div>
            <div><strong><Counter value={stats.questions} /></strong><span className="muted">Questions</span></div>
          </div>
        </div>
        <div className="network-stage">
          <Suspense fallback={<div className="skeleton" aria-hidden><i /><i /><i /></div>}>
            <NetworkScene />
          </Suspense>
        </div>
      </section>
      <section className="card continue" style={{ marginTop: 16 }}>
        <div>
          <div className="kicker">Continue</div>
          {lastLesson || lastLab ? (
            <>
              <h2>Pick up where you left off</h2>
              <p className="muted">{lastLesson ? lastLesson.title : 'No lesson opened yet'}{lastLab ? ` · ${lastLab.title}` : ''}</p>
            </>
          ) : (
            <>
              <h2>No recent lesson or lab yet</h2>
              <p className="muted">Open a lesson or a lab and this card will bring you back to it.</p>
            </>
          )}
        </div>
        <div className="row" style={{ marginTop: 0 }}>
          {lastLesson && <NavLink className="btn primary" to={`/learn/${lastLesson.id}`}>Continue lesson</NavLink>}
          {lastLab && <NavLink className="btn" to={`/labs/${lastLab.id}`}>Continue lab</NavLink>}
          {!lastLesson && !lastLab && <NavLink className="btn primary" to="/learn">Start the first lesson</NavLink>}
        </div>
      </section>
      <div className="grid cards" style={{ marginTop: 20 }}>
        {domains.filter((d) => d.id !== 'bridge').map((domain, index) => (
          <Reveal key={domain.id} delay={index * 40}>
            <Tilt className="card">
              <NavLink to={`/learn?domain=${domain.id}`}>
                <div className="kicker">{domain.code} · {domain.weight}%</div>
                <h3>{domain.name}</h3>
                <p className="muted">{domain.blurb}</p>
              </NavLink>
            </Tilt>
          </Reveal>
        ))}
      </div>
      <div className="grid cards" style={{ marginTop: 16 }}>
        <div className="card"><h3>{stats.lessons} lessons</h3><p className="muted">Every v1.1 topic, plus foundations, Go deeper notes, and a v2.0 bridge.</p></div>
        <div className="card"><h3>{stats.labs} labs</h3><p className="muted">{stats.troubleshootLabs} break-fix labs plus guided builds, with automatic checks.</p></div>
        <div className="card"><h3>{stats.questions} questions</h3><p className="muted">Filter by domain and difficulty. Every item explains the answer and the distractors.</p></div>
        <div className="card"><h3>{stats.guides} PT guides</h3><p className="muted">A Packet Tracer build and verification guide for every lab, with CML notes.</p></div>
      </div>
    </div>
  )
}

function Learn() {
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const params = new URLSearchParams(useLocation().search)
  const domain = params.get('domain')
  const list = domain ? lessons.filter((l) => l.domain === domain) : lessons
  const domainMeta = domains.find((item) => item.id === domain)
  return (
    <div>
      <h1>Learning path</h1>
      <p className="lede">Work from foundations through the six exam domains. Each lesson ends with a quiz.</p>
      <div className="row">
        <NavLink className="btn" to="/learn">All</NavLink>
        {domains.map((d) => <NavLink key={d.id} className="btn" to={`/learn?domain=${d.id}`}>{d.name}</NavLink>)}
      </div>
      {domainMeta && domainMeta.id !== 'bridge' && (
        <div className="row">
          <button
            className="btn"
            type="button"
            onClick={() => {
              const lessonIds = lessons.filter((item) => item.domain === domainMeta.id).map((item) => item.id)
              const labIds = labs.filter((item) => item.domain === domainMeta.id).map((item) => item.id)
              confirm({
                title: `Reset ${domainMeta.name}`,
                body: `This clears ${lessonIds.length} lessons, their quiz scores, ${labIds.length} labs, and the saved simulator state for those labs in ${domainMeta.name}. Other domains, exam history, flashcards, streaks, and subnet stats stay.`,
                confirmLabel: 'Reset domain',
                onConfirm: () => {
                  setProgress((prev) => resetDomain(prev, lessonIds, labIds))
                  clearLabSaves(labIds)
                  toast(`${domainMeta.name} progress was reset.`)
                },
              })
            }}
          >
            Reset {domainMeta.name}
          </button>
        </div>
      )}
      {!list.length && <div className="card empty"><h2>No lessons match that domain</h2><p className="muted">Choose another domain, or open the full learning path.</p></div>}
      <div className="grid" style={{ marginTop: 16 }}>
        {list.map((lesson, index) => (
          <NavLink key={lesson.id} to={`/learn/${lesson.id}`} className="card">
            <div className="row" style={{ marginTop: 0, justifyContent: 'space-between' }}>
              <span className="pill">{lesson.level} · {lesson.minutes} min</span>
              {progress.completedLessons.includes(lesson.id) && <span className="ok">Completed</span>}
            </div>
            <h3>{index + 1}. {lesson.title}</h3>
            <p className="muted">{lesson.summary}</p>
          </NavLink>
        ))}
      </div>
    </div>
  )
}

function LessonPage() {
  const { id = '' } = useParams()
  const lesson = lessonById[id]
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const [celebrate, setCelebrate] = useState(false)
  const [quizKey, setQuizKey] = useState(0)
  const [readPct, setReadPct] = useState(0)
  useEffect(() => {
    if (!lesson) return
    setProgress((prev) => rememberLesson(prev, lesson.id))
  }, [lesson, setProgress])
  useEffect(() => {
    if (!celebrate) return
    const timer = window.setTimeout(() => setCelebrate(false), 1600)
    return () => window.clearTimeout(timer)
  }, [celebrate])
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setReadPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lesson?.id])
  if (!lesson) return <NotFound />
  const next = nextLesson(lesson.id)
  const prev = prevLesson(lesson.id)
  const savedScore = progress.quizScores[lesson.id]
  const headings = lesson.blocks.filter((block) => block.type === 'h').map((block) => block.text)
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  return (
    <div className="lesson-layout">
    <article className="lesson-body">
      <div className="read-progress" aria-hidden><span style={{ width: `${readPct}%` }} /></div>
      {celebrate && <Confetti />}
      <div className="kicker">{lesson.topics.join(' · ')} · {lesson.level}</div>
      <h1>{lesson.title}</h1>
      <p className="lede">{lesson.summary}</p>
      <div className="row">
        {progress.completedLessons.includes(lesson.id) && <span className="pill ok">Completed</span>}
        {savedScore !== undefined && <span className="pill">Quiz {Math.round(savedScore * 100)}%</span>}
        <button
          className="btn"
          type="button"
          onClick={() => confirm({
            title: 'Reset lesson',
            body: `This clears completion and the quiz score for ${lesson.title}. Other lessons, labs, exams, flashcards, streaks, and subnet stats stay.`,
            confirmLabel: 'Reset lesson',
            onConfirm: () => {
              setProgress((prev) => resetLesson(prev, lesson.id))
              setQuizKey((value) => value + 1)
              toast('Lesson progress and quiz score were cleared.')
            },
          })}
        >
          Reset lesson
        </button>
        <button
          className="btn"
          type="button"
          onClick={() => confirm({
            title: 'Reset lesson quiz',
            body: `This clears only the quiz score for ${lesson.title}. Lesson completion and every other record stay.`,
            confirmLabel: 'Reset quiz',
            onConfirm: () => {
              setProgress((prev) => resetLessonQuiz(prev, lesson.id))
              setQuizKey((value) => value + 1)
              toast('Lesson quiz score was cleared.')
            },
          })}
        >
          Reset quiz
        </button>
      </div>
      <div className="card" id="objectives">
        <strong>Objectives</strong>
        <ul>{lesson.objectives.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      {lesson.blocks.map((block, index) => <BlockView key={index} block={block} headingId={block.type === 'h' ? `section-${index}` : undefined} />)}
      <div className="card" id="takeaways">
        <h2>Key takeaways</h2>
        <ul>{lesson.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="card" id="traps">
        <h2>Exam traps</h2>
        {lesson.traps.map((trap) => (
          <div key={trap.trap} className="callout exam" style={{ marginTop: 10 }}>
            <strong>{trap.trap}</strong>
            <p>{trap.reality}</p>
          </div>
        ))}
      </div>
      {lesson.labId && <NavLink className="btn" to={`/labs/${lesson.labId}`}>Open the matching lab</NavLink>}
      <Quiz
        key={quizKey}
        items={lesson.quiz}
        onScore={(score) => {
          setProgress((prev) => recordQuiz(markLesson(prev, lesson.id), lesson.id, score))
          if (score >= 0.67) {
            setCelebrate(true)
            toast('Lesson quiz saved.')
          }
        }}
      />
      <div className="row">
        {prev && <NavLink className="btn" to={`/learn/${prev.id}`}>Previous</NavLink>}
        {next && <NavLink className="btn primary" to={`/learn/${next.id}`}>Next lesson</NavLink>}
      </div>
    </article>
    <aside className="card toc" aria-label="Lesson contents">
      <div className="kicker">On this page</div>
      <div className="progress" style={{ margin: '10px 0' }}><span style={{ width: `${readPct}%` }} /></div>
      <button type="button" onClick={() => jump('objectives')}>Objectives</button>
      {headings.map((heading, index) => {
        const blockIndex = lesson.blocks.findIndex((block, blockIndex) => block.type === 'h' && block.text === heading && lesson.blocks.slice(0, blockIndex + 1).filter((item) => item.type === 'h').length === index + 1)
        return <button key={`${heading}-${index}`} type="button" onClick={() => jump(`section-${blockIndex}`)}>{heading}</button>
      })}
      <button type="button" onClick={() => jump('takeaways')}>Key takeaways</button>
      <button type="button" onClick={() => jump('traps')}>Exam traps</button>
    </aside>
    </div>
  )
}

function BlockView({ block, headingId }: { block: Block; headingId?: string }) {
  if (block.type === 'p') return <p>{block.text}</p>
  if (block.type === 'h') return <h2 id={headingId}>{block.text}</h2>
  if (block.type === 'ul') return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
  if (block.type === 'ol') return <ol>{block.items.map((item) => <li key={item}>{item}</li>)}</ol>
  if (block.type === 'note') return <div className={`note callout ${block.kind}`}><strong>{block.title ?? block.kind}</strong><p>{block.text}</p></div>
  if (block.type === 'cli') return <CodeBlock title={block.title} code={block.code} />
  if (block.type === 'deeper') return (
    <section className="deeper">
      <div className="kicker">Beyond the exam</div>
      <h2>{block.title}</h2>
      {block.blocks.map((child, index) => <BlockView key={index} block={child} />)}
    </section>
  )
  if (block.type === 'table') return (
    <div className="card" style={{ overflowX: 'auto' }}>
      {block.caption && <div className="muted">{block.caption}</div>}
      <table><thead><tr>{block.headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{block.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
  return <Diagram id={block.id} caption={block.caption} />
}

function lessonExplain(item: QuizItem): string {
  const reasons = distractorReasons[item.id]
  if (!reasons) return item.explain
  const chosen = new Set(item.multi && Array.isArray(item.answer) ? item.answer : [item.answer as number])
  const wrong = item.choices.filter((_, index) => !chosen.has(index))
  return `${item.explain} Distractors: ${wrong.map((choice, index) => `"${choice}" is wrong because ${reasons[index]}`).join(' ')}`
}

function Quiz({ items, onScore }: { items: QuizItem[]; onScore: (score: number) => void }) {
  const [answers, setAnswers] = useState<Record<string, number | number[]>>({})
  const [done, setDone] = useState(false)
  const correct = (item: QuizItem) => {
    const value = answers[item.id]
    if (item.multi && Array.isArray(item.answer)) {
      return Array.isArray(value) && JSON.stringify([...value].sort()) === JSON.stringify([...item.answer].sort())
    }
    return value === item.answer
  }
  const score = items.filter(correct).length / items.length
  return (
    <section className="card" style={{ marginTop: 18 }}>
      <h2>Lesson quiz</h2>
      {items.map((item) => (
        <div key={item.id} style={{ marginBottom: 16 }}>
          <strong>{item.prompt}</strong>
          {item.choices.map((choice, index) => {
            const selected = item.multi ? Array.isArray(answers[item.id]) && (answers[item.id] as number[]).includes(index) : answers[item.id] === index
            const isAnswer = item.multi && Array.isArray(item.answer) ? item.answer.includes(index) : index === item.answer
            return (
              <button
                key={choice}
                type="button"
                className={`choice ${selected ? 'selected' : ''} ${done && isAnswer ? 'correct' : ''} ${done && selected && !isAnswer ? 'wrong' : ''}`}
                onClick={() => {
                  if (done) return
                  if (!item.multi) {
                    setAnswers((prev) => ({ ...prev, [item.id]: index }))
                    return
                  }
                  const current = Array.isArray(answers[item.id]) ? [...(answers[item.id] as number[])] : []
                  const next = current.includes(index) ? current.filter((value) => value !== index) : [...current, index]
                  setAnswers((prev) => ({ ...prev, [item.id]: next }))
                }}
              >
                {choice}
              </button>
            )
          })}
          {done && <p className="muted">{lessonExplain(item)}</p>}
        </div>
      ))}
      {!done ? (
        <button className="btn primary" onClick={() => { setDone(true); onScore(score) }}>Check answers</button>
      ) : (
        <p>Score: {Math.round(score * 100)}%</p>
      )}
    </section>
  )
}

function Labs() {
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const params = new URLSearchParams(useLocation().search)
  const domain = params.get('domain')
  const kind = params.get('kind')
  const list = labs.filter((lab) => (!domain || lab.domain === domain) && (!kind || lab.kind === kind))
  const domainMeta = domains.find((item) => item.id === domain)
  return (
    <div>
      <h1>Hands-on labs</h1>
      <p className="lede">Build labs start clean. Break-fix labs start misconfigured: diagnose with show commands, then repair the fault. Each lab has a Packet Tracer guide. Tab completes commands. ? lists help.</p>
      <div className="row">
        <NavLink className="btn" to="/labs">All labs</NavLink>
        <NavLink className="btn" to="/labs?kind=troubleshoot">Break-fix only</NavLink>
      </div>
      <div className="row">
        <NavLink className="btn" to="/labs">All</NavLink>
        {domains.filter((d) => d.id !== 'bridge').map((d) => <NavLink key={d.id} className="btn" to={`/labs?domain=${d.id}`}>{d.name}</NavLink>)}
      </div>
      {domainMeta && (
        <div className="row">
          <button
            className="btn"
            type="button"
            onClick={() => {
              const lessonIds = lessons.filter((item) => item.domain === domainMeta.id).map((item) => item.id)
              const labIds = labs.filter((item) => item.domain === domainMeta.id).map((item) => item.id)
              confirm({
                title: `Reset ${domainMeta.name}`,
                body: `This clears ${lessonIds.length} lessons, their quiz scores, ${labIds.length} labs, and the saved simulator state for those labs in ${domainMeta.name}. Other domains, exam history, flashcards, streaks, and subnet stats stay.`,
                confirmLabel: 'Reset domain',
                onConfirm: () => {
                  setProgress((prev) => resetDomain(prev, lessonIds, labIds))
                  clearLabSaves(labIds)
                  toast(`${domainMeta.name} progress was reset.`)
                },
              })
            }}
          >
            Reset {domainMeta.name}
          </button>
        </div>
      )}
      {!list.length && <div className="card empty"><h2>No labs match that filter</h2><p className="muted">Clear the domain or break-fix filter to see the full lab list.</p></div>}
      <div className="grid cards">
        {list.map((lab) => (
          <NavLink key={lab.id} to={`/labs/${lab.id}`} className="card">
            <span className="pill">{lab.kind === 'troubleshoot' ? 'Break-fix' : 'Build'} · {lab.difficulty} · {lab.minutes} min</span>
            <h3>{lab.title}</h3>
            <p className="muted">{lab.summary}</p>
            {progress.completedLabs.includes(lab.id) && <span className="ok">Completed</span>}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

function LabRoute() {
  const { id = '' } = useParams()
  return <LabPage key={id} />
}

function LabPage() {
  const { id = '' } = useParams()
  const lab = labById[id]
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const names = lab?.devices.map((device) => device.name) ?? []
  const [sessions, setSessions] = useState<Record<string, Session>>(() => {
    if (!lab || lab.mode === 'json') return {}
    return restoredSessions(lab.id, names) ?? bootLabSessions(lab)
  })
  const [histories, setHistories] = useState<Record<string, string[]>>(() => {
    if (!lab || lab.mode === 'json') return {}
    return restoredLab(lab.id)?.histories ?? freshHistories(names)
  })
  const [active, setActive] = useState(lab?.devices[0]?.name ?? '')
  const [showSolution, setShowSolution] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  const [bootKey, setBootKey] = useState(0)
  useEffect(() => {
    if (!lab) return
    setProgress((prev) => rememberLab(prev, lab.id))
  }, [lab, setProgress])
  useEffect(() => {
    if (!celebrate) return
    const timer = window.setTimeout(() => setCelebrate(false), 1600)
    return () => window.clearTimeout(timer)
  }, [celebrate])
  useEffect(() => {
    if (!lab || lab.mode === 'json' || !Object.keys(sessions).length) return
    saveLabState(lab.id, { sessions, histories })
  }, [lab, sessions, histories])
  if (!lab) return <NotFound />
  if (lab.mode === 'json') return <JsonLab lab={lab} />
  const liveDevices = Object.values(sessions).map((s) => s.device)
  const results = lab.objectives.map((objective) => ({
    ...objective,
    pass: evaluateCheck(sessions[objective.device]?.device, objective.check),
  }))
  const allPass = results.every((r) => r.pass)
  const nodes = layoutNodes(lab.devices.map((d) => d.name), lab.links)
  const resetThisLab = () => confirm({
    title: 'Reset lab',
    body: `This clears completion for ${lab.title} and deletes its saved simulator state, so the lab starts fresh. Other labs stay.`,
    confirmLabel: 'Reset lab',
    onConfirm: () => {
      setProgress((prev) => resetLab(prev, lab.id))
      clearLabSave(lab.id)
      const next = bootLabSessions(lab)
      setSessions(next)
      setHistories(freshHistories(lab.devices.map((device) => device.name)))
      setActive(lab.devices[0]?.name ?? '')
      setShowSolution(false)
      setBootKey((value) => value + 1)
      toast('Lab reset. The simulator starts fresh.')
    },
  })
  return (
    <div>
      {celebrate && <Confetti />}
      <div className="kicker">{lab.kind === 'troubleshoot' ? 'Break-fix' : 'Build'} · {lab.difficulty} · {lab.minutes} min</div>
      <h1>{lab.title}</h1>
      <p className="lede">{lab.scenario}</p>
      <div className="row">
        <NavLink className="btn" to={`/guides/${lab.id}`}>Open the Packet Tracer and CML guide</NavLink>
        {progress.completedLabs.includes(lab.id) && <span className="pill ok">Completed</span>}
        <button className="btn" type="button" onClick={resetThisLab}>Reset lab</button>
      </div>
      <div className="lab-stage">
        <div>
          <div className="card">
            <h2>Topology</h2>
            <p className="muted">{lab.topologyNote}</p>
            <Topology
              nodes={nodes}
              links={lab.links.map((l) => ({ a: l.a, b: l.b, label: l.label }))}
              live={Object.fromEntries(liveDevices.map((device) => [device.name, Object.values(device.interfaces).some((iface) => !iface.shutdown && Boolean(iface.ip || iface.ipv6.length))]))}
            />
            <div className="device-status">
              {liveDevices.map((device) => {
                const up = Object.values(device.interfaces).some((iface) => !iface.shutdown && Boolean(iface.ip || iface.ipv6.length))
                return <span key={device.name}><i className={up ? 'up' : ''} />{device.hostname} · {up ? 'addressed' : 'idle'}</span>
              })}
            </div>
          </div>
          <div className="card">
            <h2>Tasks</h2>
            <ol>{lab.tasks.map((task) => <li key={task}>{task}</li>)}</ol>
            <details>
              <summary>Hints</summary>
              <ul>{lab.hints.map((hint) => <li key={hint}>{hint}</li>)}</ul>
            </details>
            <button className="btn" onClick={() => setShowSolution((v) => !v)}>{showSolution ? 'Hide solution' : 'Show solution'}</button>
            {showSolution && lab.solution.map((block) => (
              <CodeBlock key={block.device} title={block.device} code={block.lines.join('\n')} />
            ))}
          </div>
        </div>
        <div>
          <Terminal
            key={bootKey}
            devices={liveDevices}
            sessions={sessions}
            active={active}
            onActive={setActive}
            onChange={(name, session) => setSessions((prev) => syncLabNeighbors(lab, { ...prev, [name]: session }))}
            initialHistories={histories}
            onHistories={setHistories}
          />
          <div className="card" style={{ marginTop: 12 }}>
            <h2>Objectives</h2>
            {results.map((result) => (
              <p key={result.id} className={result.pass ? 'ok' : 'bad'}>{result.pass ? '✓' : '○'} {result.text}</p>
            ))}
            <button
              className="btn primary"
              disabled={!allPass}
              onClick={() => {
                setProgress((prev) => markLab(prev, lab.id))
                setCelebrate(true)
                toast('Lab marked complete.')
              }}
            >
              {allPass ? 'Mark lab complete' : 'Finish the objectives'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function layoutNodes(deviceNames: string[], links: { a: string; b: string }[]) {
  const ids = [...new Set([...deviceNames, ...links.flatMap((link) => [link.a, link.b])])]
  const hub = deviceNames[0] ?? ids[0]
  const others = ids.filter((id) => id !== hub)
  const nodes = [{ id: hub, x: 120, y: 140 }]
  others.forEach((id, index) => {
    nodes.push({ id, x: 430, y: 70 + index * 100 })
  })
  return nodes
}

function JsonLab({ lab }: { lab: NonNullable<typeof labById[string]> }) {
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const [answer, setAnswer] = useState(() => restoredLab(lab.id)?.answer ?? '')
  const [result, setResult] = useState<string | null>(null)
  const expected = (lab.jsonAnswer ?? '').trim().toLowerCase()
  useEffect(() => {
    saveLabState(lab.id, { sessions: {}, histories: {}, answer })
  }, [lab.id, answer])
  return (
    <div>
      <div className="kicker">{lab.difficulty} · {lab.minutes} min</div>
      <h1>{lab.title}</h1>
      <p className="lede">{lab.scenario}</p>
      <div className="row">
        {progress.completedLabs.includes(lab.id) && <span className="pill ok">Completed</span>}
        <button
          className="btn"
          type="button"
          onClick={() => confirm({
            title: 'Reset lab',
            body: `This clears completion for ${lab.title} and deletes its saved answer, so the lab starts fresh. Other labs stay.`,
            confirmLabel: 'Reset lab',
            onConfirm: () => {
              setProgress((prev) => resetLab(prev, lab.id))
              clearLabSave(lab.id)
              setAnswer('')
              setResult(null)
              toast('Lab reset. The saved answer was cleared.')
            },
          })}
        >
          Reset lab
        </button>
      </div>
      <div className="card">
        <h2>Tasks</h2>
        <ol>{lab.tasks.map((task) => <li key={task}>{task}</li>)}</ol>
        <details>
          <summary>Hints</summary>
          <ul>{lab.hints.map((hint) => <li key={hint}>{hint}</li>)}</ul>
        </details>
      </div>
      <pre className="cli">{lab.jsonPrompt}</pre>
      <form
        className="row"
        onSubmit={(event) => {
          event.preventDefault()
          const ok = answer.trim().toLowerCase() === expected
          setResult(ok ? 'Correct. The answer matches the payload.' : 'Not yet. Read each key in the payload, then try again.')
          if (ok) {
            setProgress((prev) => markLab(prev, lab.id))
            toast('Lab marked complete.')
          }
        }}
      >
        <input className="search" value={answer} onChange={(event) => setAnswer(event.target.value)} aria-label="JSON lab answer" placeholder="R1 Gi0/0 false" />
        <button className="btn primary" type="submit">Check answer</button>
      </form>
      {result && <p className={result.startsWith('Correct') ? 'ok' : 'bad'}>{result}</p>}
    </div>
  )
}

function Practice() {
  return (
    <div>
      <h1>Practice</h1>
      <div className="grid cards">
        <NavLink className="card" to="/practice/bank"><h3>Question bank</h3><p className="muted">Filter by domain and difficulty. Each explanation covers the answer and the distractors.</p></NavLink>
        <NavLink className="card" to="/practice/subnet"><h3>Subnetting trainer</h3><p className="muted">Unlimited generated problems with explanations.</p></NavLink>
        <NavLink className="card" to="/practice/speed"><h3>Subnetting speed-run</h3><p className="muted">10 timed problems with a pace verdict.</p></NavLink>
        <NavLink className="card" to="/practice/flashcards"><h3>Flashcards</h3><p className="muted">Spaced repetition for exam facts.</p></NavLink>
        <NavLink className="card" to="/practice/exam"><h3>Timed practice exam</h3><p className="muted">50 questions in CCNA domain weights, 120 minutes.</p></NavLink>
        <NavLink className="card" to="/practice/sim"><h3>Exam simulation</h3><p className="muted">100 blueprint-weighted questions and a readiness verdict.</p></NavLink>
        <NavLink className="card" to="/practice/drill"><h3>Weak-area drill</h3><p className="muted">20 questions from your lowest domains.</p></NavLink>
      </div>
    </div>
  )
}

function SubnetPage() {
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const [problem, setProblem] = useState<SubnetProblem>(() => generateSubnetProblem())
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  return (
    <div className="card">
      <div className="kicker">Subnetting trainer</div>
      <h1>{problem.prompt}</h1>
      <p className="muted">Attempted {progress.subnetStats.attempted} · Correct {progress.subnetStats.correct}</p>
      <form
        className="row"
        onSubmit={(event) => {
          event.preventDefault()
          if (checked) return
          const ok = answersMatch(answer, problem.answer)
          setChecked(true)
          setResult(ok ? `Correct. ${problem.explain}` : `Not yet. Answer: ${problem.answer}. ${problem.explain}`)
          setProgress((prev) => ({
            ...prev,
            subnetStats: { attempted: prev.subnetStats.attempted + 1, correct: prev.subnetStats.correct + (ok ? 1 : 0) },
          }))
        }}
      >
        <input className="search" style={{ maxWidth: 280 }} value={answer} onChange={(e) => setAnswer(e.target.value)} aria-label="Subnet answer" />
        <button className="btn primary" type="submit" disabled={checked}>Check</button>
        <button className="btn" type="button" onClick={() => { setProblem(generateSubnetProblem()); setAnswer(''); setResult(null); setChecked(false) }}>Next problem</button>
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
      </form>
      {result && <p>{result}</p>}
    </div>
  )
}

function FlashPage() {
  const { progress, setProgress } = useProgress()
  const { confirm, toast } = useFeedback()
  const due = flashcards.filter((card) => (progress.flashcards[card.id]?.due ?? 0) <= Date.now())
  const deck = due.length ? due : flashcards
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const card = deck[index % deck.length]
  if (!card) {
    return (
      <div className="card empty">
        <h1>Flashcards</h1>
        <p className="muted">The deck is empty.</p>
      </div>
    )
  }
  return (
    <div>
      <h1>Flashcards</h1>
      <p className="muted">{due.length} due now · {flashcards.length} in the deck · {Object.keys(progress.flashcards).length} scheduled</p>
      <button type="button" className="card flash" onClick={() => setFlipped((v) => !v)} aria-pressed={flipped}>
        {flipped ? card.back : card.front}
      </button>
      <div className="row">
        {([0, 1, 2, 3] as const).map((quality) => (
          <button
            key={quality}
            className="btn"
            onClick={() => {
              setProgress((prev) => reviewCard(prev, card.id, quality))
              setFlipped(false)
              setIndex((v) => v + 1)
            }}
          >
            {['Again', 'Hard', 'Good', 'Easy'][quality]}
          </button>
        ))}
        <button
          className="btn"
          type="button"
          onClick={() => confirm({
            title: 'Reset flashcards',
            body: 'This clears spaced-repetition ease, interval, due date, and review count for every flashcard. Lessons, labs, exams, streaks, and subnet stats stay.',
            confirmLabel: 'Reset flashcards',
            onConfirm: () => {
              setProgress((prev) => resetFlashcards(prev))
              setIndex(0)
              setFlipped(false)
              toast('Flashcard scheduling was cleared.')
            },
          })}
        >
          Reset flashcards
        </button>
      </div>
    </div>
  )
}

function Dashboard() {
  const { progress } = useProgress()
  const input = {
    lessonIdsByDomain: Object.fromEntries(domains.map((d) => [d.id, lessons.filter((l) => l.domain === d.id).map((l) => l.id)])),
    labIdsByDomain: Object.fromEntries(domains.map((d) => [d.id, labs.filter((l) => l.domain === d.id).map((l) => l.id)])),
    quizLessonIdsByDomain: Object.fromEntries(domains.map((d) => [d.id, lessons.filter((l) => l.domain === d.id).map((l) => l.id)])),
  }
  const scores = domains.filter((d) => d.id !== 'bridge').map((d) => ({ domain: d, score: domainReadiness(progress, d.id, input) }))
  const ready = overallReadiness(scores.map((s) => s.score))
  return (
    <div>
      <h1>Exam readiness</h1>
      <div className="hero mission">
        <div>
          <div className="kicker">Mission control</div>
          <ProgressRing value={ready} label="Ready" />
          <p className="flame"><i aria-hidden /> {progress.streak} day streak</p>
          <p className="lede">Readiness blends lesson completion, quiz scores, labs, and the latest practice exam.</p>
          <NavLink className="btn" to="/progress">Review or reset progress</NavLink>
        </div>
        <RadarChart labels={['Fund.', 'Access', 'Route', 'Services', 'Security', 'Auto']} values={scores.map(({ score }) => score)} />
      </div>
      <div className="grid cards" style={{ marginTop: 16 }}>
        <div className="card"><h3>{progress.completedLessons.length}/{lessons.length}</h3><p className="muted">Lessons completed</p></div>
        <div className="card"><h3>{progress.completedLabs.length}/{labs.length}</h3><p className="muted">Labs completed</p></div>
        <div className="card"><h3>{progress.examScores.at(-1) ? `${progress.examScores.at(-1)!.score}/${progress.examScores.at(-1)!.total}` : '—'}</h3><p className="muted">Latest exam score</p></div>
        <div className="card"><h3>{progress.streak}</h3><p className="muted">Day streak</p></div>
      </div>
      <div className="grid cards" style={{ marginTop: 16 }}>
        <div className="card">
          <div className="kicker">Study activity</div>
          <h2>Last 12 weeks</h2>
          <StudyHeatmap days={progress.studyDays} />
        </div>
        <div className="card">
          <div className="kicker">Next best action</div>
          <h2>Keep the path moving</h2>
          {(() => {
            const nextLessonItem = lessons.find((lesson) => !progress.completedLessons.includes(lesson.id))
            const nextLabItem = labs.find((lab) => !progress.completedLabs.includes(lab.id))
            const weakest = [...scores].sort((a, b) => a.score - b.score)[0]
            return (
              <div className="row">
                {nextLessonItem && <NavLink className="btn primary" to={`/learn/${nextLessonItem.id}`}>Continue {nextLessonItem.title}</NavLink>}
                {nextLabItem && <NavLink className="btn" to={`/labs/${nextLabItem.id}`}>Open {nextLabItem.title}</NavLink>}
                {weakest && <NavLink className="btn" to={`/practice/drill`}>Drill {weakest.domain.name}</NavLink>}
              </div>
            )
          })()}
        </div>
      </div>
      <div className="grid" style={{ marginTop: 16 }}>
        {scores.map(({ domain, score }) => (
          <div key={domain.id}>
            <div className="row" style={{ justifyContent: 'space-between', marginTop: 0 }}><span>{domain.name}</span><span>{score}%</span></div>
            <div className="progress"><span style={{ width: `${score}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Planner() {
  const { progress, setProgress } = useProgress()
  const plan = studyPlans.find((p) => p.id === progress.planId) ?? studyPlans[1]
  return (
    <div>
      <h1>Study planner</h1>
      <div className="row">
        {studyPlans.map((item) => (
          <button key={item.id} className={`btn ${plan.id === item.id ? 'primary' : ''}`} onClick={() => setProgress((prev) => ({ ...prev, planId: item.id }))}>
            {item.name}
          </button>
        ))}
      </div>
      <p className="lede">{plan.blurb}</p>
      {plan.weeks.map((week) => (
        <div key={week.title} className="card">
          <h2>{week.title}</h2>
          <p className="muted">{week.focus}</p>
          {week.lessonIds.map((id) => (
            <label key={id} className="row">
              <input
                type="checkbox"
                checked={progress.planChecks.includes(id)}
                onChange={() => setProgress((prev) => ({
                  ...prev,
                  planChecks: prev.planChecks.includes(id) ? prev.planChecks.filter((x) => x !== id) : [...prev.planChecks, id],
                }))}
              />
              <NavLink to={`/learn/${id}`}>{lessonById[id]?.title ?? id}</NavLink>
            </label>
          ))}
          {week.labIds.map((id) => (
            <p key={id}><NavLink className="pill" to={`/labs/${id}`}>{labById[id]?.title ?? id}</NavLink></p>
          ))}
        </div>
      ))}
    </div>
  )
}

function GlossaryPage() {
  const [q, setQ] = useState('')
  const list = glossary.filter((item) => `${item.term} ${item.definition}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <h1>Glossary</h1>
      <input className="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter terms" aria-label="Filter glossary" />
      <div className="grid" style={{ marginTop: 16 }}>
        {!list.length && <div className="card empty"><h2>No glossary terms match</h2><p className="muted">Try a shorter term such as OSPF, VLAN, or NAT.</p></div>}
        {list.map((item) => (
          <div key={item.term} className="card"><h3>{item.term}</h3><p className="muted">{item.definition}</p></div>
        ))}
      </div>
    </div>
  )
}

function CheatPage() {
  return (
    <div>
      <h1>Command cheat sheets</h1>
      {cheatsheets.map((sheet) => (
        <div key={sheet.id} className="card">
          <h2>{sheet.title}</h2>
          <table><tbody>{sheet.rows.map((row) => <tr key={row.cmd}><td className="mono">{row.cmd}</td><td>{row.purpose}</td></tr>)}</tbody></table>
        </div>
      ))}
    </div>
  )
}

function BlueprintPage() {
  return (
    <div>
      <h1>Exam blueprint</h1>
      <p className="lede">Aligned to Cisco CCNA 200-301 v1.1, the exam in force through February 2, 2027. v2.0 begins February 3, 2027; use the bridge lessons if that is your date.</p>
      {domains.filter((d) => d.id !== 'bridge').map((domain) => (
        <div key={domain.id} className="card">
          <h2>{domain.code} {domain.name} · {domain.weight}%</h2>
          {blueprint.filter((topic) => topic.domain === domain.id).map((topic) => (
            <div key={topic.id} className="topic">
              <p>
                <strong>{topic.id}</strong> {topic.title}{' '}
                {topic.lessonIds.map((id) => <NavLink key={id} className="pill" to={`/learn/${id}`}>{lessonById[id]?.title}</NavLink>)}
              </p>
              {topic.subtopics && <ul>{topic.subtopics.map((item) => <li key={item}>{item}</li>)}</ul>}
            </div>
          ))}
        </div>
      ))}
      <div className="card">
        <h2>v2.0 bridge</h2>
        {lessons.filter((l) => l.domain === 'bridge').map((lesson) => (
          <p key={lesson.id}><NavLink to={`/learn/${lesson.id}`}>{lesson.title}</NavLink></p>
        ))}
      </div>
    </div>
  )
}

function SearchPage() {
  const q = new URLSearchParams(useLocation().search).get('q')?.toLowerCase() ?? ''
  const lessonHits = lessons.filter((l) => `${l.title} ${l.summary} ${l.topics.join(' ')}`.toLowerCase().includes(q))
  const labHits = labs.filter((l) => `${l.title} ${l.summary}`.toLowerCase().includes(q))
  const termHits = glossary.filter((g) => `${g.term} ${g.definition}`.toLowerCase().includes(q))
  const cmdHits = cheatsheets.flatMap((s) => s.rows).filter((r) => `${r.cmd} ${r.purpose}`.toLowerCase().includes(q))
  return (
    <div>
      <h1>Search</h1>
      {!q && <div className="card empty"><h2>Search the course</h2><p className="muted">Type a lesson, lab, command, or glossary term in the search box.</p></div>}
      {q && <p className="muted">Results for “{q}”</p>}
      {q && !lessonHits.length && !labHits.length && !termHits.length && !cmdHits.length && <div className="card empty"><h2>No matches</h2><p className="muted">Try a shorter term such as OSPF, VLAN, or NAT.</p></div>}
      {q && <h2>Lessons</h2>}
      {lessonHits.map((l) => <p key={l.id}><NavLink to={`/learn/${l.id}`}>{l.title}</NavLink></p>)}
      {q && <h2>Labs</h2>}
      {labHits.map((l) => <p key={l.id}><NavLink to={`/labs/${l.id}`}>{l.title}</NavLink></p>)}
      {q && <h2>Glossary</h2>}
      {termHits.map((g) => <p key={g.term}><strong>{g.term}</strong> — {g.definition}</p>)}
      {q && <h2>Commands</h2>}
      {cmdHits.map((c) => <p key={c.cmd} className="mono">{c.cmd} — {c.purpose}</p>)}
    </div>
  )
}

function NotFound() {
  return (
    <div className="card empty">
      <h1>Page not found</h1>
      <p className="muted">That route is not part of this course.</p>
      <NavLink className="btn primary" to="/">Back home</NavLink>
    </div>
  )
}

