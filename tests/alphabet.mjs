// Node 20+ · run node tests/alphabet.mjs from the repository root.
// Checks the deployed math on upstream samples. No camera or Python needed.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const html=readFileSync('docs/index.html','utf8')
const code=html.slice(html.indexOf('const upstream='),html.indexOf('let network,vector;'))
const [load,base]=vm.runInNewContext(code+';[loadAlphabet,"https://raw.githubusercontent.com/"+upstream+"/"+rev]',{crypto,fetch,AbortSignal,console})
const predict=await load()
const response=await fetch(base+'/data/landmarks.csv')
assert(response.ok)
const rows=(await response.text()).split(/\r?\n/)
const lines=[1,5000,15000,30000,...Array.from({length:30},(_,i)=>500+i*1000)]
let total=0,hits=0,accepted=0,matched=0
const covered=new Set()
for(const n of lines){
 for(const row of rows.slice(n-1,n-1+(n%1000===500?17:36))){
  const x=row.split(','),label=x.pop().trim().toUpperCase()
  if(!/^[A-Z]$/.test(label))continue
  assert.equal(x.length,126)
  const {letter,score}=predict(x.map(Number))
  total++
  if(label===letter)hits++
  if(score>=.86){
   accepted++
   if(label===letter){covered.add(label);matched++}
  }
 }
}
console.log({total,hits,accepted,matched,letters:covered.size})
assert.equal(total,653)
assert.equal(covered.size,26)
assert.equal(hits,652)
