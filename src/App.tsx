import { useEffect, useMemo, useState } from 'react'
import { NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Diagram, Topology } from './components/Diagrams'
import { Terminal } from './components/Terminal'
import { blueprint, domains } from './data/blueprint'
import { flashcards } from './data/flashcards'
import { labById, labs } from './data/labs'
import { lessonById, lessons, nextLesson, prevLesson } from './data/lessons'
import { buildExam, questionBank } from './data/questions'
import { cheatsheets, glossary, studyPlans } from './data/reference'
import { createDevice, createSession, type Session } from './lib/cli'
import { evaluateCheck } from './lib/labCheck'
import { domainReadiness, markLab, markLesson, overallReadiness, recordQuiz, reviewCard } from './lib/progress'
import { answersMatch, generateSubnetProblem, type SubnetProblem } from './lib/subnet'
import { useProgress } from './state'
import type { Block, ExamQuestion, QuizItem } from './types'

const nav = [
  ['/', 'Home'],
  ['/learn', 'Learn'],
  ['/labs', 'Labs'],
  ['/practice', 'Practice'],
  ['/dashboard', 'Dashboard'],
  ['/planner', 'Planner'],
  ['/glossary', 'Glossary'],
  ['/cheatsheets', 'Cheat sheets'],
  ['/blueprint', 'Blueprint'],
] as const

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
      '/dashboard': 'Readiness · CCNA Mastery',
      '/planner': 'Planner · CCNA Mastery',
      '/glossary': 'Glossary · CCNA Mastery',
      '/cheatsheets': 'Cheat sheets · CCNA Mastery',
      '/blueprint': 'Blueprint · CCNA Mastery',
      '/search': 'Search · CCNA Mastery',
    }
    document.title = titles[location.pathname] ?? 'CCNA Mastery'
  }, [location.pathname])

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
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="card">
          <div className="kicker">Streak</div>
          <strong>{progress.streak} day{progress.streak === 1 ? '' : 's'}</strong>
          <p className="muted">{progress.completedLessons.length} lesson{progress.completedLessons.length === 1 ? '' : 's'} · {progress.completedLabs.length} lab{progress.completedLabs.length === 1 ? '' : 's'}</p>
        </div>
      </aside>
      <div className="main" id="main" tabIndex={-1}>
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
        <div className="page" key={location.pathname}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:id" element={<LessonPage />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/labs/:id" element={<LabRoute />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/practice/subnet" element={<SubnetPage />} />
            <Route path="/practice/flashcards" element={<FlashPage />} />
            <Route path="/practice/exam" element={<ExamPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/cheatsheets" element={<CheatPage />} />
            <Route path="/blueprint" element={<BlueprintPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

function Home() {
  return (
    <div>
      <section className="hero">
        <div>
          <div className="kicker">Cisco CCNA 200-301</div>
          <h1>From first packet to exam day.</h1>
          <p className="lede">A complete path through the current v1.1 blueprint, with labs, a Cisco IOS simulator, subnetting drills, and timed practice exams. A v2.0 bridge covers the February 3, 2027 refresh.</p>
          <div className="row">
            <NavLink className="btn primary" to="/learn">Start the path</NavLink>
            <NavLink className="btn" to="/practice/exam">Sit a practice exam</NavLink>
            <NavLink className="btn" to="/labs">Open the labs</NavLink>
          </div>
        </div>
        <Diagram id="packet-path" caption="Follow a packet from host to server." />
      </section>
      <div className="grid cards" style={{ marginTop: 20 }}>
        {domains.filter((d) => d.id !== 'bridge').map((domain) => (
          <NavLink key={domain.id} to={`/learn?domain=${domain.id}`} className="card">
            <div className="kicker">{domain.code} · {domain.weight}%</div>
            <h3>{domain.name}</h3>
            <p className="muted">{domain.blurb}</p>
          </NavLink>
        ))}
      </div>
      <div className="grid cards" style={{ marginTop: 16 }}>
        <div className="card"><h3>{lessons.length} lessons</h3><p className="muted">Every v1.1 topic, plus foundations and a v2.0 bridge.</p></div>
        <div className="card"><h3>{labs.length} labs</h3><p className="muted">Guided IOS scenarios with automatic objective checks.</p></div>
        <div className="card"><h3>{questionBank.length} questions</h3><p className="muted">Lesson quizzes plus a mixed exam bank with explanations.</p></div>
        <div className="card"><h3>{flashcards.length} flashcards</h3><p className="muted">Spaced repetition for ports, timers, and exam facts.</p></div>
      </div>
    </div>
  )
}

function Learn() {
  const { progress } = useProgress()
  const params = new URLSearchParams(useLocation().search)
  const domain = params.get('domain')
  const list = domain ? lessons.filter((l) => l.domain === domain) : lessons
  return (
    <div>
      <h1>Learning path</h1>
      <p className="lede">Work from foundations through the six exam domains. Each lesson ends with a quiz.</p>
      <div className="row">
        <NavLink className="btn" to="/learn">All</NavLink>
        {domains.map((d) => <NavLink key={d.id} className="btn" to={`/learn?domain=${d.id}`}>{d.name}</NavLink>)}
      </div>
      {!list.length && <p className="card">No lessons match that domain.</p>}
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
  const { setProgress } = useProgress()
  const [celebrate, setCelebrate] = useState(false)
  useEffect(() => {
    if (!celebrate) return
    const id = window.setTimeout(() => setCelebrate(false), 1600)
    return () => window.clearTimeout(id)
  }, [celebrate])
  if (!lesson) return <NotFound />
  const next = nextLesson(lesson.id)
  const prev = prevLesson(lesson.id)
  return (
    <article className="lesson-body">
      {celebrate && <Confetti />}
      <div className="kicker">{lesson.topics.join(' · ')} · {lesson.level}</div>
      <h1>{lesson.title}</h1>
      <p className="lede">{lesson.summary}</p>
      <div className="card">
        <strong>Objectives</strong>
        <ul>{lesson.objectives.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      {lesson.blocks.map((block, index) => <BlockView key={index} block={block} />)}
      <div className="card">
        <h2>Key takeaways</h2>
        <ul>{lesson.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="card">
        <h2>Exam traps</h2>
        {lesson.traps.map((trap) => (
          <p key={trap.trap}><strong>{trap.trap}</strong> {trap.reality}</p>
        ))}
      </div>
      {lesson.labId && <NavLink className="btn" to={`/labs/${lesson.labId}`}>Open the matching lab</NavLink>}
      <Quiz
        items={lesson.quiz}
        onScore={(score) => {
          setProgress((prev) => recordQuiz(markLesson(prev, lesson.id), lesson.id, score))
          if (score >= 0.67) setCelebrate(true)
        }}
      />
      <div className="row">
        {prev && <NavLink className="btn" to={`/learn/${prev.id}`}>Previous</NavLink>}
        {next && <NavLink className="btn primary" to={`/learn/${next.id}`}>Next lesson</NavLink>}
      </div>
    </article>
  )
}

function BlockView({ block }: { block: Block }) {
  if (block.type === 'p') return <p>{block.text}</p>
  if (block.type === 'h') return <h2>{block.text}</h2>
  if (block.type === 'ul') return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
  if (block.type === 'ol') return <ol>{block.items.map((item) => <li key={item}>{item}</li>)}</ol>
  if (block.type === 'note') return <div className={`note ${block.kind}`}><strong>{block.title ?? block.kind}</strong><p>{block.text}</p></div>
  if (block.type === 'cli') return <div><div className="muted">{block.title}</div><pre className="cli">{block.code}</pre></div>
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
          {done && <p className="muted">{item.explain}</p>}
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
  const { progress } = useProgress()
  const domain = new URLSearchParams(useLocation().search).get('domain')
  const list = domain ? labs.filter((lab) => lab.domain === domain) : labs
  return (
    <div>
      <h1>Hands-on labs</h1>
      <p className="lede">Each lab has a topology, a Cisco IOS CLI or a JSON/REST reading task, and automatic checks. Tab completes commands. ? lists help.</p>
      <div className="row">
        <NavLink className="btn" to="/labs">All</NavLink>
        {domains.filter((d) => d.id !== 'bridge').map((d) => <NavLink key={d.id} className="btn" to={`/labs?domain=${d.id}`}>{d.name}</NavLink>)}
      </div>
      {!list.length && <p className="card">No labs match that domain.</p>}
      <div className="grid cards">
        {list.map((lab) => (
          <NavLink key={lab.id} to={`/labs/${lab.id}`} className="card">
            <span className="pill">{lab.difficulty} · {lab.minutes} min</span>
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
  const { setProgress } = useProgress()
  const devices = useMemo(() => lab?.devices.map((d) => createDevice(d.name, d.kind, d.hostname ?? d.name)) ?? [], [lab])
  const [sessions, setSessions] = useState<Record<string, Session>>(() => syncLabNeighbors(lab, Object.fromEntries(devices.map((d) => [d.name, createSession(d)]))))
  const [active, setActive] = useState(devices[0]?.name ?? '')
  const [showSolution, setShowSolution] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  useEffect(() => {
    if (!celebrate) return
    const id = window.setTimeout(() => setCelebrate(false), 1600)
    return () => window.clearTimeout(id)
  }, [celebrate])
  if (!lab) return <NotFound />
  if (lab.mode === 'json') return <JsonLab lab={lab} />
  const liveDevices = Object.values(sessions).map((s) => s.device)
  const results = lab.objectives.map((objective) => ({
    ...objective,
    pass: evaluateCheck(sessions[objective.device]?.device, objective.check),
  }))
  const allPass = results.every((r) => r.pass)
  const nodes = layoutNodes(lab.devices.map((d) => d.name), lab.links)
  return (
    <div>
      {celebrate && <Confetti />}
      <div className="kicker">{lab.difficulty} · {lab.minutes} min</div>
      <h1>{lab.title}</h1>
      <p className="lede">{lab.scenario}</p>
      <div className="lab-grid">
        <div>
          <div className="card">
            <h2>Topology</h2>
            <p className="muted">{lab.topologyNote}</p>
            <Topology nodes={nodes} links={lab.links.map((l) => ({ a: l.a, b: l.b, label: l.label }))} />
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
              <pre key={block.device} className="cli">{block.device}{'\n'}{block.lines.join('\n')}</pre>
            ))}
          </div>
        </div>
        <div>
          <Terminal
            devices={liveDevices}
            sessions={sessions}
            active={active}
            onActive={setActive}
            onChange={(name, session) => setSessions((prev) => syncLabNeighbors(lab, { ...prev, [name]: session }))}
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

function syncLabNeighbors(lab: typeof labById[string] | undefined, sessions: Record<string, Session>) {
  if (!lab) return sessions
  const next = Object.fromEntries(Object.entries(sessions).map(([name, session]) => [name, {
    ...session,
    device: { ...session.device, cdpNeighbors: [] as typeof session.device.cdpNeighbors, ospfNeighbors: [] as typeof session.device.ospfNeighbors },
  }]))
  for (const link of lab.links) {
    const a = next[link.a]
    const b = next[link.b]
    if (!a || !b) continue
    a.device.cdpNeighbors.push({ localIf: link.aIf, remoteId: b.device.hostname, remoteIf: link.bIf, platform: b.device.kind })
    b.device.cdpNeighbors.push({ localIf: link.bIf, remoteId: a.device.hostname, remoteIf: link.aIf, platform: a.device.kind })
    const aIf = a.device.interfaces[link.aIf] ?? Object.values(a.device.interfaces).find((iface) => iface.name.toLowerCase() === link.aIf.toLowerCase())
    const bIf = b.device.interfaces[link.bIf] ?? Object.values(b.device.interfaces).find((iface) => iface.name.toLowerCase() === link.bIf.toLowerCase())
    if (a.device.ospf && b.device.ospf && aIf?.ip && bIf?.ip && !aIf.shutdown && !bIf.shutdown) {
      a.device.ospfNeighbors.push({ rid: b.device.ospf.rid ?? bIf.ip, address: bIf.ip, iface: aIf.name, state: 'FULL/  -' })
      b.device.ospfNeighbors.push({ rid: a.device.ospf.rid ?? aIf.ip, address: aIf.ip, iface: bIf.name, state: 'FULL/  -' })
    }
  }
  return next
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
  const { setProgress } = useProgress()
  const [answer, setAnswer] = useState('')
  const [result, setResult] = useState<string | null>(null)
  const expected = (lab.jsonAnswer ?? '').trim().toLowerCase()
  return (
    <div>
      <div className="kicker">{lab.difficulty} · {lab.minutes} min</div>
      <h1>{lab.title}</h1>
      <p className="lede">{lab.scenario}</p>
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
          setResult(ok ? 'Correct. The hostname is R1, the first interface is Gi0/0, and Gi0/1 is disabled.' : 'Not yet. Read each key and the first array element, then try again.')
          if (ok) setProgress((prev) => markLab(prev, lab.id))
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
        <NavLink className="card" to="/practice/subnet"><h3>Subnetting trainer</h3><p className="muted">Unlimited generated problems with explanations.</p></NavLink>
        <NavLink className="card" to="/practice/flashcards"><h3>Flashcards</h3><p className="muted">Spaced repetition for exam facts.</p></NavLink>
        <NavLink className="card" to="/practice/exam"><h3>Timed practice exam</h3><p className="muted">50 questions in CCNA domain weights, 120 minutes.</p></NavLink>
      </div>
    </div>
  )
}

function SubnetPage() {
  const { progress, setProgress } = useProgress()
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
      </form>
      {result && <p>{result}</p>}
    </div>
  )
}

function FlashPage() {
  const { progress, setProgress } = useProgress()
  const due = flashcards.filter((card) => (progress.flashcards[card.id]?.due ?? 0) <= Date.now())
  const deck = due.length ? due : flashcards
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const card = deck[index % deck.length]
  return (
    <div>
      <h1>Flashcards</h1>
      <p className="muted">{due.length} due now · {flashcards.length} in the deck</p>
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
      </div>
    </div>
  )
}

function ExamPage() {
  const { setProgress } = useProgress()
  const [exam, setExam] = useState<ExamQuestion[] | null>(null)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, unknown>>({})
  const [left, setLeft] = useState(120 * 60)
  const [done, setDone] = useState(false)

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
  }

  useEffect(() => {
    if (!exam || done) return
    const id = window.setInterval(() => {
      setLeft((n) => (n <= 1 ? 0 : n - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [exam, done])

  useEffect(() => {
    if (exam && !done && left === 0) finish()
  }, [left, exam, done])

  if (!exam) {
    return (
      <div className="card">
        <h1>Practice exam</h1>
        <p>50 questions weighted like CCNA 200-301 v1.1. You have 120 minutes. Multiple choice, multi-select, ordering, matching, and simlets are included.</p>
        <button className="btn primary" onClick={() => { setExam(buildExam(50)); setAnswers({}); setIndex(0); setDone(false); setLeft(120 * 60) }}>Start exam</button>
      </div>
    )
  }

  const question = exam[index]

  if (done) {
    const score = exam.filter((q) => grade(q, answers[q.id])).length
    return (
      <div>
        <h1>Exam review</h1>
        <p className="lede">{score} / {exam.length} · {Math.round((score / exam.length) * 100)}%</p>
        {exam.map((q) => (
          <div key={q.id} className="card">
            <strong>{q.prompt}</strong>
            <p className={grade(q, answers[q.id]) ? 'ok' : 'bad'}>{grade(q, answers[q.id]) ? 'Correct' : 'Incorrect'}</p>
            <p className="muted">Your answer: {describeAnswer(q, answers[q.id])}</p>
            <p className="muted">Correct answer: {describeAnswer(q, correctValue(q))}</p>
            <p className="muted">{q.explain}</p>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span>Question {index + 1} of {exam.length}</span>
        <span className="mono">{formatTime(left)}</span>
      </div>
      <h2>{question.prompt}</h2>
      {question.exhibit && <pre className="cli">{question.exhibit}</pre>}
      <QuestionInput question={question} value={answers[question.id]} onChange={(value) => setAnswers((prev) => ({ ...prev, [question.id]: value }))} />
      <div className="row">
        <button className="btn" disabled={index === 0} onClick={() => setIndex((v) => v - 1)}>Back</button>
        {index < exam.length - 1 && (
          <button className="btn primary" onClick={() => setIndex((v) => v + 1)}>Next</button>
        )}
        <button className="btn" onClick={finish}>Submit exam</button>
      </div>
    </div>
  )
}

function QuestionInput({ question, value, onChange }: { question: ExamQuestion; value: unknown; onChange: (value: unknown) => void }) {
  if (question.kind === 'order' && question.orderItems) {
    const order = (value as number[] | undefined) ?? question.orderItems.map((_, i) => i)
    return (
      <div>
        {order.map((itemIndex, position) => (
          <div key={itemIndex} className="order-row">
            <span className="choice">{position + 1}. {question.orderItems![itemIndex]}</span>
            <button className="btn" onClick={() => onChange(move(order, position, -1))}>Up</button>
            <button className="btn" onClick={() => onChange(move(order, position, 1))}>Down</button>
          </div>
        ))}
      </div>
    )
  }
  if (question.kind === 'match' && question.matchLeft && question.matchRight) {
    const current = (value as number[] | undefined) ?? question.matchLeft.map(() => -1)
    return (
      <div>
        {question.matchLeft.map((left, i) => (
          <label key={left} className="row">
            <span>{left}</span>
            <select value={current[i]} onChange={(e) => {
              const next = [...current]
              next[i] = Number(e.target.value)
              onChange(next)
            }}>
              <option value={-1}>Choose…</option>
              {question.matchRight!.map((right, idx) => <option key={right} value={idx}>{right}</option>)}
            </select>
          </label>
        ))}
      </div>
    )
  }
  const selected = question.kind === 'multi' ? ((value as number[] | undefined) ?? []) : value
  return (
    <div>
      {question.choices?.map((choice, index) => {
        const active = question.kind === 'multi' ? (selected as number[]).includes(index) : selected === index
        return (
          <button
            key={choice}
            className={`choice ${active ? 'selected' : ''}`}
            onClick={() => {
              if (question.kind === 'multi') {
                const set = new Set(selected as number[])
                if (set.has(index)) set.delete(index)
                else set.add(index)
                onChange([...set].sort())
              } else onChange(index)
            }}
          >
            {choice}
          </button>
        )
      })}
    </div>
  )
}

function correctValue(question: ExamQuestion): unknown {
  if (question.kind === 'order') return question.orderAnswer
  if (question.kind === 'match') return question.matchAnswer
  return question.answer
}

function describeAnswer(question: ExamQuestion, value: unknown): string {
  if (value === undefined || value === null) return 'No answer'
  if (question.kind === 'order' && question.orderItems && Array.isArray(value)) {
    return value.map((index) => question.orderItems![index as number]).join(' → ')
  }
  if (question.kind === 'match' && question.matchLeft && question.matchRight && Array.isArray(value)) {
    return question.matchLeft.map((left, index) => {
      const rightIndex = value[index] as number
      const right = rightIndex >= 0 ? question.matchRight![rightIndex] : 'unanswered'
      return `${left} = ${right}`
    }).join('; ')
  }
  if (question.kind === 'multi' && question.choices && Array.isArray(value)) {
    return value.length ? value.map((index) => question.choices![index as number]).join(', ') : 'No answer'
  }
  if (typeof value === 'number' && question.choices) return question.choices[value] ?? 'No answer'
  return 'No answer'
}

function grade(question: ExamQuestion, value: unknown): boolean {
  if (question.kind === 'order') return JSON.stringify(value ?? question.orderItems?.map((_, i) => i)) === JSON.stringify(question.orderAnswer)
  if (question.kind === 'match') return Array.isArray(value) && JSON.stringify(value) === JSON.stringify(question.matchAnswer)
  if (question.kind === 'multi') return JSON.stringify(value ?? []) === JSON.stringify([...(question.answer as number[])].sort())
  return value === question.answer
}

function move(order: number[], index: number, dir: number) {
  const next = [...order]
  const target = index + dir
  if (target < 0 || target >= next.length) return next
  ;[next[index], next[target]] = [next[target], next[index]]
  return next
}

function formatTime(total: number) {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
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
      <div className="hero">
        <div>
          <div className="kicker">Overall</div>
          <h2 style={{ fontSize: '4rem', margin: 0 }}>{ready}%</h2>
          <p className="lede">Readiness blends lesson completion, quiz scores, labs, and the latest practice exam.</p>
        </div>
        <div>
          {scores.map(({ domain, score }) => (
            <div key={domain.id} style={{ marginBottom: 10 }}>
              <div className="row" style={{ justifyContent: 'space-between', marginTop: 0 }}><span>{domain.name}</span><span>{score}%</span></div>
              <div className="progress"><span style={{ width: `${score}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid cards" style={{ marginTop: 16 }}>
        <div className="card"><h3>{progress.completedLessons.length}/{lessons.length}</h3><p className="muted">Lessons completed</p></div>
        <div className="card"><h3>{progress.completedLabs.length}/{labs.length}</h3><p className="muted">Labs completed</p></div>
        <div className="card"><h3>{progress.examScores.at(-1) ? `${progress.examScores.at(-1)!.score}/${progress.examScores.at(-1)!.total}` : '—'}</h3><p className="muted">Latest exam score</p></div>
        <div className="card"><h3>{progress.streak}</h3><p className="muted">Day streak</p></div>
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
        {!list.length && <p className="card">No glossary terms match that filter.</p>}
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
      {!q && <p className="card">Type a lesson, lab, command, or glossary term in the search box.</p>}
      {q && <p className="muted">Results for “{q}”</p>}
      {q && !lessonHits.length && !labHits.length && !termHits.length && !cmdHits.length && <p className="card">No matches. Try a shorter term such as OSPF, VLAN, or NAT.</p>}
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
    <div className="card">
      <h1>Page not found</h1>
      <NavLink className="btn primary" to="/">Back home</NavLink>
    </div>
  )
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden>
      {Array.from({ length: 24 }).map((_, i) => (
        <i key={i} style={{ left: `${(i * 17) % 100}%`, background: i % 2 ? '#3ee0c5' : '#f5b942', animationDelay: `${i * 30}ms` }} />
      ))}
    </div>
  )
}
