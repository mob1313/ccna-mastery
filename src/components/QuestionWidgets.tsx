import type { ExamQuestion } from '../types'

export function QuestionInput({ question, value, onChange }: { question: ExamQuestion; value: unknown; onChange: (value: unknown) => void }) {
  if (question.kind === 'order' && question.orderItems) {
    const order = (value as number[] | undefined) ?? question.orderItems.map((_, i) => i)
    return (
      <div>
        {order.map((itemIndex, position) => (
          <div key={itemIndex} className="order-row">
            <span className="choice">{position + 1}. {question.orderItems![itemIndex]}</span>
            <button className="btn" type="button" onClick={() => onChange(move(order, position, -1))}>Up</button>
            <button className="btn" type="button" onClick={() => onChange(move(order, position, 1))}>Down</button>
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
            type="button"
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

export function grade(question: ExamQuestion, value: unknown): boolean {
  if (question.kind === 'order') return JSON.stringify(value ?? question.orderItems?.map((_, i) => i)) === JSON.stringify(question.orderAnswer)
  if (question.kind === 'match') return Array.isArray(value) && JSON.stringify(value) === JSON.stringify(question.matchAnswer)
  if (question.kind === 'multi') return JSON.stringify(value ?? []) === JSON.stringify([...(question.answer as number[])].sort())
  return value === question.answer
}

export function correctValue(question: ExamQuestion): unknown {
  if (question.kind === 'order') return question.orderAnswer
  if (question.kind === 'match') return question.matchAnswer
  return question.answer
}

export function describeAnswer(question: ExamQuestion, value: unknown): string {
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

export function formatTime(total: number) {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function move(order: number[], index: number, dir: number) {
  const next = [...order]
  const target = index + dir
  if (target < 0 || target >= next.length) return next
  ;[next[index], next[target]] = [next[target], next[index]]
  return next
}
