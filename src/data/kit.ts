import type { Block, Lesson, QuizItem } from '../types'

export function q(id: string, prompt: string, choices: string[], answer: number | number[], explain: string, multi = false): QuizItem {
  return { id, prompt, choices, answer, explain, multi }
}

export function L(partial: Lesson): Lesson {
  return partial
}

export const p = (text: string): Block => ({ type: 'p', text })
export const h = (text: string): Block => ({ type: 'h', text })
export const ul = (items: string[]): Block => ({ type: 'ul', items })
export const ol = (items: string[]): Block => ({ type: 'ol', items })
export const note = (kind: 'tip' | 'warn' | 'exam', text: string, title?: string): Block => ({ type: 'note', kind, text, title })
export const cli = (code: string, title?: string): Block => ({ type: 'cli', code, title })
export const table = (headers: string[], rows: string[][], caption?: string): Block => ({ type: 'table', headers, rows, caption })
export const diagram = (id: Extract<Block, { type: 'diagram' }>['id'], caption?: string): Block => ({ type: 'diagram', id, caption })
