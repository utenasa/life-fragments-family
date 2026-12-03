import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parseBackup} from '../src/backup.ts'
import {fresh,schedule} from '../src/engine.ts'
test('family backup round trips and rejects foreign edition and legacy imports',()=>{
 const s=schedule(fresh(),Date.now())
 const restored=parseBackup(JSON.stringify(s))
 assert.deepEqual(restored.settings,s.settings)
 assert.equal(restored.edition,'life-fragments-family')
 for(const input of [{...s,edition:undefined},{...s,edition:'life-fragments'},{version:1}]){
  assert.throws(()=>parseBackup(JSON.stringify(input)),/家庭版/)
 }
 assert.throws(()=>parseBackup(JSON.stringify({...s,settings:{...s.settings,rooms:{}}})))
})
test('family IndexedDB, cache and manifest identifiers are separate',()=>{
 const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8')
 assert.match(read('src/db.ts'),/indexedDB.open\('life-fragments-family'/)
 assert.match(read('scripts/sw.mjs'),/prefix='life-fragments-family:/)
 assert.equal(JSON.parse(read('public/manifest.webmanifest')).id,'./family')
})

