import assert from 'node:assert/strict'
import { test } from 'node:test'
import { dropLabSave, dropLabSaves, type LabSaveMap } from './labStore.ts'

const saves: LabSaveMap = {
  'lab-vlan': { sessions: {}, histories: { SW1: ['vlan 10'] } },
  'lab-ospf': { sessions: {}, histories: { R1: ['router ospf 1'] } },
}

test('clearing one saved lab leaves the other lab simulator state', () => {
  const next = dropLabSave(saves, 'lab-vlan')
  assert.equal(next['lab-vlan'], undefined)
  assert.deepEqual(next['lab-ospf'].histories.R1, ['router ospf 1'])
  assert.ok(saves['lab-vlan'])
})

test('clearing a domain of saved labs leaves labs outside that domain', () => {
  const next = dropLabSaves(saves, ['lab-vlan'])
  assert.equal(next['lab-vlan'], undefined)
  assert.ok(next['lab-ospf'])
})
