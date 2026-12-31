import type { DomainId, Lesson } from '../types'
import { foundationLessons } from './lessons-foundations'
import { domain1Lessons } from './lessons-d1'
import { domain2Lessons } from './lessons-d2'
import { domain3Lessons } from './lessons-d3'
import { domain4Lessons } from './lessons-d4'
import { domain5Lessons } from './lessons-d5'
import { domain6Lessons } from './lessons-d6'
import { v2Lessons } from './lessons-v2'
import { applyDepth } from './depth'
import { applyDeeper } from './deeper'

export const lessons: Lesson[] = applyDeeper(applyDepth([
  ...foundationLessons,
  ...domain1Lessons,
  ...domain2Lessons,
  ...domain3Lessons,
  ...domain4Lessons,
  ...domain5Lessons,
  ...domain6Lessons,
  ...v2Lessons,
]))

export const lessonById = Object.fromEntries(lessons.map((lesson) => [lesson.id, lesson]))

export function lessonsForDomain(domain: DomainId): Lesson[] {
  return lessons.filter((lesson) => lesson.domain === domain)
}

export function nextLesson(id: string): Lesson | undefined {
  const index = lessons.findIndex((lesson) => lesson.id === id)
  return index >= 0 ? lessons[index + 1] : undefined
}

export function prevLesson(id: string): Lesson | undefined {
  const index = lessons.findIndex((lesson) => lesson.id === id)
  return index > 0 ? lessons[index - 1] : undefined
}
