import fs from 'node:fs'
import assert from 'node:assert/strict'
const core=fs.readFileSync('worker/index.js','utf8').split('let init')[0]
const {gifts,begin,play,options,acceptGift,nextGift,extraMoves}=new Function(core+';return {gifts,begin,play,options,acceptGift,nextGift,extraMoves}')()
assert.equal(new Set(gifts.map(x=>x[0])).size,60)
for(let id=0;id<60;id++){
 let s={n:4,aug:true};begin(s);s.picks[0]=[id]
 let valid=false
 for(let len=1;len<=4&&!valid;len++)for(let v of [-1,0,1,4,60,63,15]){
 s.h[0]=Array(len).fill(3);s.p[0]=v;s.p[1]=35;s.p[4]=3
 if(Array.from({length:13},(_,i)=>extraMoves(s,i+1)).some(a=>a.some(m=>m.perk===id))){valid=true;break}
 }
 assert(valid,gifts[id][0])
}
for(let n of [2,4])for(let run=0;run<5;run++){
 let s={n,aug:true};begin(s);let turns=0
 while(s.win==null&&turns++<2500){
 if(s.offer){
 let {choices,tier,i}=s.offer
 assert.equal(choices.length,3);assert.equal(new Set(choices).size,3)
 assert(choices.every(x=>Math.floor(x/20)===s.order[s.picks[i].length]&&!s.picks[i].includes(x)))
 assert.equal(tier,s.order[s.picks[i].length]);assert.equal(options(s).length,0)
 assert.throws(()=>acceptGift(s,i,-1));acceptGift(s,i,choices[0]);continue
 }
 let opts=options(s).flatMap((a,k)=>a.map((m,b)=>({k,b,score:m.r.reduce((z,v,i)=>z+((n===2?i>>2===s.t:(i>>2)%2===s.t%2)?1:-1)*(v<0?-15:v),0)})))
 let pick=opts.sort((a,b)=>b.score-a.score)[0];play(s,pick.k,pick.b)
 }
 assert(s.win!=null);assert.equal(s.picks[s.win].length,3)
 assert(s.picks.every(a=>a.length<=3))
}
let s={n:4,aug:true};begin(s);s.stats[0][2]=2;nextGift(s);acceptGift(s,0,s.offer.choices[0]);assert(s.offer);acceptGift(s,0,s.offer.choices[0]);assert.equal(s.offer,null)
console.log('60 perks, 10 matches and simultaneous entry passed')

