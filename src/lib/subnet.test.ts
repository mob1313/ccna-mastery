import assert from 'node:assert/strict'
import { test } from 'node:test'
import { generateSubnetProblem, usableHosts } from './subnet.ts'

test('generated subnet problems always include an answer and explanation', () => {
  for (const kind of ['network', 'broadcast', 'hosts', 'mask', 'prefix', 'belong', 'vlsm'] as const) {
    const problem = generateSubnetProblem(kind)
    assert.equal(problem.kind, kind)
    assert.ok(problem.prompt.length > 10)
    assert.ok(problem.answer.length > 0)
    assert.ok(problem.explain.length > 10)
  }
})

test('usable host counts match CCNA expectations', () => {
  assert.equal(usableHosts(24), 254)
  assert.equal(usableHosts(30), 2)
  assert.equal(usableHosts(31), 2)
})
