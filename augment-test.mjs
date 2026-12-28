import fs from 'node:fs'
import assert from 'node:assert/strict'
const core=fs.readFileSync('worker/index.js','utf8').split('let init')[0]
const {gifts,begin,play,options,acceptGift,nextGift,extraMoves,skillList,useSkill,pump,resolveChoice,refresh,startRound,has,softMove,guarded,afterHit,liveBalls,triggerMove,resetGifts,powerView,cycle,swapAt,shielded,geometric}=new Function(core+';return {gifts,begin,play,options,acceptGift,nextGift,extraMoves,skillList,useSkill,pump,resolveChoice,refresh,startRound,has,softMove,guarded,afterHit,liveBalls,triggerMove,resetGifts,powerView,cycle,swapAt,shielded,geometric}')()
assert.equal(new Set(gifts.map(x=>x[0])).size,60)
const choose=a=>a[Math.floor(Math.random()*a.length)]
const create=(n=4)=>{let s={n,aug:true,u:[0,1,2,3].map(i=>({name:'P'+i}))};begin(s);return s}
function valid(s){
 let on=s.p.flatMap((x,j)=>x>=0&&x<76?[(x+19*(j>>2))%76]:[])
 assert.equal(new Set(on).size,on.length,'duplicate '+s.p)
 assert(s.p.every(v=>Number.isInteger(v)&&v>=-1&&v<80))
 for(let i of [0,1,2,3]){
 let v=s.p.slice(i*4,i*4+4).filter(x=>x>=76)
 assert.equal(v.length,new Set(v).size)
 assert.equal(v.length,s.stats[i][2],'safety '+JSON.stringify(s.p))
 assert(s.h[i].every(x=>Number.isInteger(x)&&x>=1&&x<=13))
 assert(s.picks[i].length<=3)
 assert(s.fx[i].bag.length<=2)
 }
 assert(s.win!=null||s.offer||s.jobs.length||s.h[s.t].length)
 assert(JSON.stringify(s).length<100000)
}
function advance(s,random=false){
 if(s.offer){
 let {choices,tier,i}=s.offer
 assert.equal(choices.length,3);assert.equal(new Set(choices).size,3)
 assert(choices.every(x=>Math.floor(x/20)===s.order[s.picks[i].length]&&!s.picks[i].includes(x)))
 assert.equal(tier,s.order[s.picks[i].length]);assert.equal(options(s).length,0)
 assert.throws(()=>acceptGift(s,i,-1));acceptGift(s,i,choose(choices));return
 }
 if(s.jobs.length){
 let j=s.jobs[0];assert(j.opts.length)
 resolveChoice(s,j.i,random?Math.floor(Math.random()*j.opts.length):0);return
 }
 let actions=skillList(s,s.t)
 if(actions.length&&!s.fx[s.t].spent.any&&(!random||Math.random()<.67)){useSkill(s,s.t,Math.floor(Math.random()*actions.length));return}
 let opts=options(s).flatMap((a,k)=>a.map((m,b)=>({k,b,score:m.r.reduce((z,v,i)=>z+((s.n===2?i>>2===s.t:(i>>2)%2===s.t%2)?1:-1)*(v<0?-15:v>=76?v+45:v),0)})))
 let pick=random?choose(opts):opts.sort((a,b)=>b.score-a.score)[0]
 assert(pick);play(s,pick.k,pick.b)
}
let current,steps=0,pairs=0
function run(s,count,random){
 current=s
 for(let j=0;j<count&&s.win==null;j++){
 advance(s,random);valid(s);steps++
 }
}
try{
 for(let a=0;a<60;a++)for(let b=a+1;b<60;b++){
 let s=create()
 s.p=[76,77,4,9,76,6,8,12,76,2,6,11,76,2,6,10]
 s.stats.forEach((x,i)=>x[2]=i===0?2:1)
 s.picks=[[a,b],[b],[a],[b]]
 s.h=s.h.map(()=>[2,7,11,13]);s.fx[0].toll=5;s.fx[0].rage=2
 refresh(s);run(s,12,true);pairs++
 }
 console.log('pairs',pairs,'transitions',steps)
 for(let n of [2,4])for(let k=0;k<20;k++){
 let s=create(n);run(s,1800,false);assert(s.win!=null,'unfinished '+JSON.stringify(s.picks))
 }
 console.log('40 games, total transitions',steps)
}catch(e){fs.writeFileSync('../failure.json',JSON.stringify(current));console.error('pair',pairs,current?.picks,current?.phase,current?.t,current?.jobs[0],current?.last);throw e}

