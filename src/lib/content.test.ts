import assert from 'node:assert/strict'
import { test } from 'node:test'
import { blueprint } from '../data/blueprint.ts'
import { labs } from '../data/labs.ts'
import { lessonById, lessons } from '../data/lessons.ts'
import { buildExam, questionBank } from '../data/questions.ts'
import { flashcards } from '../data/flashcards.ts'
import { studyPlans } from '../data/reference.ts'
import { executeLine } from './cli.ts'
import { bootLabSessions, syncLabNeighbors } from './labBoot.ts'
import { evaluateCheck } from './labCheck.ts'
import { guides } from '../data/guides.ts'

test('every blueprint topic maps to existing lessons with quizzes', () => {
  assert.equal(blueprint.length, 53)
  for (const topic of blueprint) {
    assert.ok(topic.lessonIds.length > 0, topic.id)
    for (const id of topic.lessonIds) {
      const lesson = lessonById[id]
      assert.ok(lesson, `missing lesson ${id} for ${topic.id}`)
      assert.ok(lesson.blocks.length >= 4, `${id} is too thin`)
      assert.ok(lesson.quiz.length >= 3, `${id} needs a quiz`)
      assert.ok(lesson.takeaways.length >= 3, `${id} needs takeaways`)
      assert.ok(lesson.traps.length >= 2, `${id} needs traps`)
    }
  }
})

test('study plans only reference real lessons and labs', () => {
  const labIds = new Set(labs.map((lab) => lab.id))
  for (const plan of studyPlans) {
    for (const week of plan.weeks) {
      for (const id of week.lessonIds) assert.ok(lessonById[id], `plan lesson ${id}`)
      for (const id of week.labIds) assert.ok(labIds.has(id), `plan lab ${id}`)
    }
  }
})

test('every lab solution satisfies its objectives', () => {
  for (const lab of labs) {
    if (lab.mode === 'json') {
      assert.ok(lab.jsonPrompt && lab.jsonAnswer, `${lab.id} needs a JSON prompt and answer`)
      continue
    }
    const sessions = bootLabSessions(lab)
    if (lab.kind === 'troubleshoot') {
      const alreadyDone = lab.objectives.every((objective) => evaluateCheck(sessions[objective.device]?.device, objective.check))
      assert.equal(alreadyDone, false, `${lab.id} should start broken`)
    }
    for (const block of lab.solution) {
      const session = sessions[block.device]
      assert.ok(session, `${lab.id} solution device ${block.device}`)
      for (const line of block.lines) executeLine(session, line)
    }
    const checked = syncLabNeighbors(lab, sessions)
    for (const objective of lab.objectives) {
      const pass = evaluateCheck(checked[objective.device]?.device, objective.check)
      assert.equal(pass, true, `${lab.id}: ${objective.text}`)
    }
  }
})

test('question bank integrity', () => {
  const ids = new Set<string>()
  const prompts = new Set<string>()
  for (const question of questionBank) {
    assert.equal(ids.has(question.id), false, `duplicate id ${question.id}`)
    ids.add(question.id)
    const prompt = question.prompt.trim().toLowerCase()
    assert.equal(prompts.has(prompt), false, `duplicate prompt ${question.id}`)
    prompts.add(prompt)
    assert.ok(question.explain.length > 20, question.id)
    assert.equal(question.explain.includes('is wrong because the correct result is'), false, question.id)
    if (question.kind === 'single' || question.kind === 'multi' || question.kind === 'simlet') {
      assert.ok(question.explain.includes('Distractors:'), `${question.id} needs distractor reasons`)
      const chosen = new Set(question.kind === 'multi' && Array.isArray(question.answer) ? question.answer : [question.answer as number])
      for (const [index, choice] of question.choices!.entries()) {
        if (!chosen.has(index)) assert.ok(question.explain.includes(choice), `${question.id} should explain "${choice}"`)
      }
    }
    assert.ok(question.difficulty === 'easy' || question.difficulty === 'medium' || question.difficulty === 'hard', question.id)
    if (question.kind === 'single' || question.kind === 'simlet') {
      assert.ok(question.choices && question.choices.length >= 2, question.id)
      assert.equal(typeof question.answer, 'number', question.id)
      assert.ok((question.answer as number) >= 0 && (question.answer as number) < question.choices!.length, question.id)
    }
    if (question.kind === 'multi') {
      assert.ok(question.choices && Array.isArray(question.answer) && question.answer.length >= 2, question.id)
      for (const index of question.answer as number[]) assert.ok(index >= 0 && index < question.choices!.length, question.id)
    }
    if (question.kind === 'order') {
      assert.ok(question.orderItems && question.orderAnswer, question.id)
      assert.equal(new Set(question.orderAnswer).size, question.orderItems!.length, question.id)
    }
    if (question.kind === 'match') {
      assert.ok(question.matchLeft && question.matchRight && question.matchAnswer, question.id)
      assert.equal(question.matchLeft!.length, question.matchAnswer!.length, question.id)
      for (const index of question.matchAnswer!) assert.ok(index >= 0 && index < question.matchRight!.length, question.id)
    }
  }
})

test('question bank and flashcards are large enough for exam practice', () => {
  assert.ok(lessons.length >= 50)
  assert.ok(labs.length >= 50)
  assert.ok(labs.filter((lab) => lab.kind === 'troubleshoot').length >= 15)
  assert.ok(guides.length === labs.length)
  assert.ok(questionBank.length >= 1000)
  assert.ok(flashcards.length >= 70)
  for (const id of ['stp', 'ospf', 'ipv4', 'acls', 'qos', 'wireless-principles', 'sdn']) {
    assert.ok(lessonById[id].blocks.some((block) => block.type === 'deeper'), `${id} needs a Go deeper section`)
  }
  for (const domain of ['fundamentals', 'access', 'connectivity', 'services', 'security', 'automation'] as const) {
    assert.ok(labs.filter((lab) => lab.domain === domain).length >= 3, domain)
  }
  for (const kind of ['multi', 'order', 'match', 'simlet'] as const) {
    assert.ok(questionBank.filter((question) => question.kind === kind).length >= 16, kind)
  }
  for (const question of questionBank) {
    assert.ok(question.explain.length > 5, question.id)
    if (question.kind === 'single' || question.kind === 'multi' || question.kind === 'simlet') {
      assert.ok(question.choices && question.choices.length >= 2, question.id)
    }
    if (question.kind === 'multi') {
      assert.ok(Array.isArray(question.answer) && question.answer.length >= 2, question.id)
      assert.deepEqual(question.answer, [...question.answer].sort((a, b) => a - b), question.id)
    }
    if (question.kind === 'order') {
      assert.ok(question.orderItems && question.orderAnswer, question.id)
      assert.equal(question.orderItems?.length, question.orderAnswer?.length, question.id)
    }
    if (question.kind === 'match') {
      assert.equal(question.matchLeft?.length, question.matchAnswer?.length, question.id)
    }
  }
})

test('practice exams include mixed item types and scrambled ordering', () => {
  for (const seed of [1, 7, 42, 99, 1234]) {
    const exam = buildExam(50, seed)
    assert.equal(exam.length, 50)
    for (const kind of ['multi', 'order', 'match', 'simlet'] as const) {
      assert.ok(exam.some((question) => question.kind === kind), `${seed} missing ${kind}`)
    }
    for (const question of exam.filter((item) => item.kind === 'order')) {
      const identity = question.orderItems?.map((_, index) => index)
      assert.notDeepEqual(identity, question.orderAnswer, question.id)
    }
  }
})
