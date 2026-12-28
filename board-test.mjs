import fs from 'node:fs'
import assert from 'node:assert/strict'
const s=fs.readFileSync('docs/index.html','utf8')
const {moves,pos}=new Function(s.split('<script>')[1].split('let init')[0]+';return {moves,pos}')()
const {coord,road}=new Function(s.slice(s.indexOf('function quarter('),s.indexOf('function ornaments('))+';return {coord,road}')()
assert.equal(new Set(Array.from({length:76},(_,i)=>road(i).join())).size,76)
for(let t=0;t<4;t++){
 const i=t*4,p=Array(16).fill(-1),g={p,t,n:4}
 for(let x=0;x<76;x++)assert.deepEqual(coord(i,x),road(pos(i,x)))
 function test(start,c,end){
 p[i]=start;assert(moves(g,c).some(m=>m.r[i]===end),[t,start,c,end].join('/'))
 }
 test(0,4,72);test(72,3,76);test(74,1,76);test(75,1,0);test(73,2,76);test(74,3,78);test(78,1,79)
 p[i]=74;p[i+1]=76
 assert(!moves(g,2).some(m=>m.steps[0].i===i))
}
console.log('76 unique cells, 4 gates, backward shortcut, branch and safe blocks OK')
