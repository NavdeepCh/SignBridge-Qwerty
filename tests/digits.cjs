// Synthetic hand coordinates exercise digit rules without camera access.
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('docs/index.html','utf8')
const shape=Function('return '+html.slice(html.indexOf('function numberShape'),html.indexOf('function classify(a)')))()
const patterns=['1000','1100','1110','1111','1111','0001','0000','1100','0000']
for(const [i,mask] of patterns.entries()){
 const h=[[0,0],[-18,-20],[-22,-40],[-24,-54],[-22,-60]]
 for(let j=0;j<4;j++){
  const x=-24+16*j
  h.push([x,-80],...[...(mask[j]==='1'?[[x,-110],[x,-130],[x,-154]]:[[x,-95],[x+4,-85],[x,-67]])])
 }
 if(i===4||i===7)h[4]=[-112,-60]
 if(i===6){h[6]=[-24,-123];h[7]=[-42,-127];h[8]=[-64,-105]}
 if(i===8)h[4]=[-26,38]
 for(const sign of [-1,1]){
  const points=h.map(([x,y])=>({x:.5+sign*x/640,y:.6+y/480}))
  assert.equal(shape(points),String(i+1),'digit '+(i+1))
 }
}
console.log('Passed 9 synthetic hand shapes and their reflections')
