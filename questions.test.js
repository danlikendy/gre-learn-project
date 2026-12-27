import test from 'node:test'
import assert from 'node:assert/strict'
import {sections,courses,solution,grade,issues} from './practice/course.js'
import {integrateAtlas} from './atlas-ui.mjs'
import {readFileSync,existsSync} from 'node:fs'
test('GRE structure and answer keys',()=>{
  assert.deepEqual(sections.map(s=>s.minutes),[30,18,21,23,26])
  assert.deepEqual(sections.map(s=>s.items?.length||0),[0,12,12,15,15])
  const items=sections.flatMap(s=>s.items||[])
  assert.equal(new Set(items.map(q=>q.prompt)).size,54)
  for(const q of items){
    assert(grade(q,q.key))
    assert(!grade(q,[]))
    assert(solution(q)&&q.why)
    if(q.groups)assert.equal(q.key.length,q.groups.length)
    if(q.multi)assert(!grade(q,q.key.slice(1)))
    q.key.forEach((k,i)=>assert(q.groups?q.groups[i][k]:q.options?q.options[k]:Number.isFinite(+k)))
  }
  assert(issues.every((_,i)=>courses['w'+i]))
})
test('numeric entries',()=>{
  const q={type:'Numeric Entry',key:['0.375']}
  for(const x of ['3/8','0,375','.375'])assert(grade(q,[x]))
  for(const x of ['3/0','','','3/8/1','0x1','0.38'])assert(!grade(q,[x]))
})
test('integrate current atlas',{skip:!existsSync('atlas/src/App.tsx')},()=>{
  assert.match(integrateAtlas(readFileSync('atlas/src/App.tsx','utf8')),/GRE General Test/)
})

test('numeric entry requires exactly one decimal or integer fraction',()=>{
  const q={type:'Numeric Entry',key:['0.5']}
  for(const invalid of [['1/2','0'],['1.5/3'],[['0.5']]]) assert(!grade(q,invalid))
  for(const valid of [[0.5],['1/2'],['.5']]) assert(grade(q,valid))
})
