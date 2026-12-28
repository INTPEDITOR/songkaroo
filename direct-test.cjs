let fs=require('fs'),assert=require('node:assert/strict'),page=fs.readFileSync('docs/index.html','utf8')
let source=page.slice(page.indexOf('let trail=[]'),page.indexOf("document.addEventListener('keydown',e=>{if(!g?.p"))
let make=Function('localStorage','g',`let index,sel=-1,perkChoice=-1,busy=false,marks=['x'],names=['A'],moves=[],coord=()=>[],fx=()=>{},cardEffect=()=>g.hand[sel],render=()=>{},document={querySelector:()=>null},send=()=>moves.push(index)
`+source+';return {choose,selectStep,backStep,confirmMove,moves,stage}')
let step=(i,d)=>({i,d,path:[d]})
function test(c,list,seq,expected,check=false){
 let ui=make({confirmMoves:check?'yes':'no'},{hand:[c],opts:[list.map(steps=>({steps,hits:[]}))],me:0,t:0,p:[2,3,5]})
 ui.choose(0)
 for(let v of seq){assert(!ui.moves.length);ui.selectStep(v)}
 if(check&&seq.length){assert(!ui.moves.length);ui.confirmMove()}
 assert.deepEqual(ui.moves,[expected])
}
test(8,[[step(0,8)]],[0],0)
test(1,[[step(0,1)],[step(0,11)]],[0,11],1)
test(11,[[step(0,4),step(1,2)]],[0,1],0)
test(7,[[step(0,7)],[step(0,3),step(1,4)]],[0,3,1],1)
test(7,[[step(0,7)],[step(0,3),step(1,4)]],[0,7],0)
test(4,[[step(1,-4)]],[1],0,true)
test(6,[[]],[],0,true)
let discard=make({},{hand:[6,2],opts:[[{steps:[]}],[{steps:[]}]],me:0,t:0,p:[-1]});discard.choose(1);assert.deepEqual(discard.moves,[0])
let attack=make({},{hand:[10],opts:[[{steps:[],burn:1}]],me:0,t:0,p:[-1]});attack.choose(0);assert.deepEqual(attack.moves,[])
console.log('Direct controls OK')
