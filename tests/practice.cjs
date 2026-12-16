const fs=require('fs'),assert=require('assert')
const nodes={},document={getElementById:id=>nodes[id]??={value:'',style:{},add(){},replaceChildren(){},setAttribute(){},querySelectorAll(){return []}},querySelector:()=>({getContext:()=>({fillRect(){},fillText(){}})}),body:{classList:{toggle(){}}}},assets=[''],Option=class{},localStorage={}
// Exercise the local UI with synthetic predictions. This does not measure recognition accuracy.
eval(fs.readFileSync('docs/index.html','utf8').split('<script>').at(-1).split('init().catch')[0]+ `

task.value='abc';changeMode()


stream=true
$('mode').onclick()
function run(v){
 $('check').onclick()
 const start=trial
 for(let i=0;i<=24;i++)vote(v,start+i*100)
}
run('B');assert.equal(answers[0],'B');assert.equal(pos,0)
run('');assert.equal(answers[0],'?')
for(let k of sequence){
 assert.equal($('target').textContent,k)
 assert.equal(task.value,letters.includes(k)?'abc':'num')

 run(k);assert.equal(answers[pos],k)
 $('next').onclick()
}
assert.match($('results').innerHTML,/35 of 35 matched/)
$('again').onclick()
$('next').onclick();assert.equal(answers[0],'-')
console.log('35 steps, retry, wrong, unclear, skip, restart passed')
`)
