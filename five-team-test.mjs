import fs from 'node:fs'
import assert from 'node:assert/strict'
const {begin,options,play}=new Function(fs.readFileSync('worker/index.js','utf8').split('let init')[0]+';return {begin,options,play}')()
for(const aug of [true,false])for(const t of [0,1,2,3]){
 const s={n:4,aug,u:[0,1,2,3].map(i=>({name:'p'+i}))}
 begin(s);s.t=t;s.h[t]=[5,6]
 const w=(t+2)%4,i=w*4,j=(t+1)%4*4
 const moves=()=>options(s)[0].filter(m=>m.steps[0]?.i===i)
 s.p[j]=72
 assert(options(s)[0].some(m=>m.steps[0]?.i===j&&m.r[j]===1))
 s.p[i]=74;assert(!moves().length)
 s.p[i]=72;s.p[i+1]=77;assert(!moves().length)
 s.p[i+1]=-1
 assert.deepEqual(moves()[0].steps[0].path,[73,74,76,77,78])
 play(s,0,options(s)[0].findIndex(m=>m.steps[0]?.i===i))
 assert.equal(s.p[i],78)
 if(aug)assert.equal(s.offer?.i,w)
}
console.log('Team five: four seats, both modes, enemy bypass, blocking, overshoot and draft ownership passed')
