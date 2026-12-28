import fs from 'node:fs'
import assert from 'node:assert/strict'
const {begin,options,play,skillList}=new Function(fs.readFileSync('worker/index.js','utf8').split('let init')[0]+';return {begin,options,play,skillList}')()
for(let n of [2,4])for(let aug of [true,false]){
 let next=n===2?2:1
 let s={n,aug,u:[0,1,2,3].map(i=>({name:'test'+i}))}
 begin(s);s.h[0]=[10,1];s.h[next]=[1,10,4];s.p[0]=1
 let o=options(s)[0]
 assert(o.some(m=>m.r[0]===11))
 let board=s.p.slice()
 play(s,0,o.findIndex(m=>m.burn===next))
 assert.equal(s.t,next);assert.equal(s.burnTo,next)
 assert(options(s).every(a=>a.length===1&&a[0].forced))
 assert.equal(skillList(s,next).length,0)
 play(s,1,0)
 assert.deepEqual(s.h[next],[1,4]);assert.equal(s.t,n===2?0:2);assert.equal(s.burnTo,null);assert.deepEqual(s.p,board)
 begin(s);s.h[0]=[10];s.h[next]=[10]
 if(n===4)s.h[2]=s.h[3]=[]
 assert.equal(options(s)[0][0].burn,next);play(s,0,0);play(s,0,0)
 assert.equal(s.h[0].length,4);assert.equal(s.burnTo,null)
 begin(s);s.h[0]=[10,1];s.h[next]=[];assert(!options(s)[0].some(m=>m.burn!=null))
}
console.log('10: 1v1/2v2, normal/aug, discard choice, no move, no chain, round end, empty hand OK')
