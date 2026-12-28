import fs from 'node:fs'
import assert from 'node:assert/strict'
const {begin,options,play}=new Function(fs.readFileSync('worker/index.js','utf8').split('let init')[0]+';return {begin,options,play}')()
for(const aug of [false,true])for(const t of [0,1,2,3]){
 const s={n:4,aug,u:[0,1,2,3].map(i=>({name:'p'+i}))}
 begin(s);s.t=t;s.h[t]=[11,1]
 const [me,a,ally,b]=[0,1,2,3].map(i=>(t+i)%4*4)
 for(const i of [me,a,ally,b])s.p[i]=4
 const idx=(i,j)=>options(s)[0].findIndex(m=>m.steps[0]?.i===i&&m.steps[1]?.i===j)
 assert(idx(me,ally)>=0&&idx(ally,a)>=0&&idx(ally,b)>=0&&idx(me,b)>=0)
 assert(idx(a,b)<0&&idx(b,a)<0)
 for(const v of [-1,0,76]){s.p[a]=v;assert(idx(ally,a)<0)}
 s.p[a]=4;s.p[a+1]=3;assert(idx(ally,a)<0);s.p[a+1]=-1
 play(s,0,idx(ally,a));assert.equal(s.p[ally],61);assert.equal(s.p[a],23);assert.equal(s.p[me],4)
}
console.log('Team swaps passed')
