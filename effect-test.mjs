import fs from 'node:fs'
import assert from 'node:assert/strict'
let source=fs.readFileSync('worker/index.js','utf8').split('let init')[0]
const {begin,play,options,skillList,useSkill,resolveChoice,pump,refresh,startTurn,startRound,cycle,has,guarded,triggerMove,softMove,afterHit,gifts,powerView,enter,hazards,extraMoves,geometric}=new Function(source+';return {begin,play,options,skillList,useSkill,resolveChoice,pump,refresh,startTurn,startRound,cycle,has,guarded,triggerMove,softMove,afterHit,gifts,powerView,enter,hazards,extraMoves,geometric}')()
let covered=new Set()
function game(mine=[],enemy=[]){
 let s={u:[0,1,2,3].map(i=>({name:'P'+i})),n:4,aug:true}
 begin(s)
 s.picks[0]=mine;s.picks[1]=enemy
 s.p[0]=4;s.p[1]=22;s.p[4]=65;s.p[5]=10;s.p[8]=5;s.p[12]=6
 s.h=s.h.map(()=>[2,3,6,11])
 refresh(s)
 return s
}
function check(n,fn){
 try{fn();covered.add(n)}catch(e){console.error(n,gifts[n][0]);throw e}
}
function skill(s,id,pred=()=>true){
 let k=skillList(s,s.t).findIndex(a=>a[0]===id&&pred(a));assert(k>=0,'no skill '+id);useSkill(s,s.t,k)
}
function hit(s){s.h[0][0]=4;s.p[0]=12;let k=options(s)[0].findIndex(m=>m.hits.includes(4));assert(k>=0);play(s,0,k)}
function respond(s,p=()=>true){let q=s.jobs[0];assert(q);let k=q.opts.findIndex(p);assert(k>=0);resolveChoice(s,q.i,k)}
function step(s,j,d){let prev=s.p.slice();s.p[j]+=d;triggerMove(s,{i:j,d,path:Array.from({length:d},(_,i)=>prev[j]+i+1)},prev,[])}
check(0,()=>{let s=game([],[0]);hit(s);assert.equal(s.p[4],0)})
check(1,()=>{let s=game([1]);skill(s,1);assert.equal(s.fx[0].peek.cards.length,2);assert(!powerView(s,1).flags.length)})
check(2,()=>{let s=game([2]);skill(s,2);assert.equal(s.h[0].length,4);assert(!skillList(s,0).length)})
check(3,()=>{let s=game([],[3]);step(s,0,2);assert.equal(s.p[4],67)})
check(4,()=>{let s=game();s.picks[2]=[4];hit(s);assert.equal(s.p[8],6)})
check(5,()=>{let s=game([5]);hit(s);assert.equal(s.h[0].length,4)})
check(6,()=>{let s=game([6]);s.fx[0].rev=1;hit(s);assert.equal(s.t,0)})
check(7,()=>{let s=game([],[7]);s.h[0].push(3);s.picks[0]=[25];hit(s);assert(guarded(s,5))})
check(8,()=>{let s=game([8]);assert(options(s)[0].some(m=>m.perk===8&&m.r[0]===8))})
check(9,()=>{let s=game([9]);s.p[0]=s.p[1]=-1;s.h[0]=[2];s.fx[0].luck=1;play(s,0,0);assert.equal(s.p[0],0)})
check(10,()=>{let s=game([10]);step(s,0,3);step(s,4,4);assert.equal(s.p[0],10)})
check(11,()=>{let s=game([11]);skill(s,11);startRound(s);assert.equal(s.h[0].length,5);assert.equal(s.h[0][4],2)})
check(12,()=>{let s=game([12]);s.fx[0].peace=2;play(s,0,0);assert.equal(s.jobs[0].id,12);respond(s);assert.equal(s.p[0],10)})
check(13,()=>{let s=game([],[13]);s.p[4]=62;play(s,0,0);assert(s.slow[0]);s.t=0;assert(options(s)[0].some(m=>m.r[0]===7))})
check(14,()=>{let s=game([14]);s.fx[0].apple=5;step(s,0,2);assert.equal(s.h[0].length,5)})
check(15,()=>{let s=game([15]);assert([0,1,2].includes(s.fx[0].lucky))})
check(16,()=>{let s=game([16]),p=s.fx[0].pocket;skill(s,16);assert.equal(s.h[0][0],p);assert.equal(s.fx[0].pocket,null)})
check(17,()=>{let s=game([],[17]);s.p[0]=-1;s.p[4]=60;s.h[0]=[1];play(s,0,0);assert.equal(s.p[4],63)})
check(18,()=>{let s=game([],[18]);s.fx[1].loss=1;hit(s);assert.equal(s.p[4],0)})
check(19,()=>{let s=game([19]);s.h[0]=[4];hit(s);startRound(s);assert.equal(s.h[0].length,5)})
check(20,()=>{let s=game([],[20]);hit(s);assert.equal(s.p[0],-1);assert.equal(s.p[4],-1)})
check(21,()=>{let s=game([21]);skill(s,21);step(s,4,6);respond(s);assert.equal(s.p[0],7)})
check(22,()=>{let s=game([22]);s.h[1][0]=12;skill(s,22);respond(s);assert.equal(s.h[0][0],12);assert.equal(s.h[1][0],2)})
check(23,()=>{let s=game([23]);play(s,0,0);respond(s);assert.equal(s.haz[0].x,5);softMove(s,4,-3);assert.equal(s.p[4],-1)})
check(24,()=>{let s=game([],[24]);hit(s);respond(s);assert.equal(s.p[4],10);assert.equal(s.p[5],-1)})
check(25,()=>{let s=game([25]);hit(s);assert.equal(s.t,0);assert.equal(s.chain,1)})
check(26,()=>{let s=game([26]);skill(s,26);s.t=1;assert(options(s)[0].some(m=>m.r[4]===63))})
check(27,()=>{let s=game([27]);s.h[0]=[1];play(s,0,options(s)[0].findIndex(m=>m.r[2]===0));assert(guarded(s,2))})
check(28,()=>{let s=game([28]);skill(s,28);assert.equal(s.h[0].length,4);assert(!skillList(s,0).length)})
check(29,()=>{let s=game([],[29]);s.p[4]=62;play(s,0,0);assert.equal(s.fx[1].toll,1);skill(s,29);assert.equal(s.fx[1].toll,0)})
check(30,()=>{let s=game([30]);skill(s,30,z=>z[2]===10);step(s,4,2);assert.equal(s.p[4],61)})
check(31,()=>{let s=game([31]);skill(s,31);hit(s);assert.equal(s.h[2].length,5)})
check(32,()=>{let s=game([32]);skill(s,32,z=>z[2]===6);step(s,0,2);respond(s);assert.equal(s.p[0],16)})
check(33,()=>{let s=game([33]);skill(s,33);hit(s);respond(s);assert.equal(s.p[0],13)})
check(34,()=>{let s=game([],[34]);hit(s);respond(s);assert.equal(s.p[4],57)})
check(35,()=>{let s=game([35]);step(s,0,5);step(s,0,2);assert.equal(s.p[4],67)})
check(36,()=>{for(let item=0;item<8;item++){let s=game([36]);assert.equal(s.jobs[0].opts.length,3);respond(s);s.fx[0].bag=[item];skill(s,36);assert.equal(s.fx[0].bag.length,0)}})
check(37,()=>{let s=game([37]);play(s,0,0);assert.equal(s.h[0].at(-1),2);assert.equal(s.h[0].length,4)})
check(38,()=>{let s=game([38]);skill(s,38);s.p[4]=58;step(s,4,1);respond(s);assert.equal(s.p[0],2)})
check(39,()=>{let s=game([],[39]);hit(s);assert.equal(s.fx[1].rage,1);assert(options(s)[0].some(m=>m.perk===39))})
check(40,()=>{let s=game([],[40]);hit(s);skill(s,40);assert.equal(s.p[0],12);assert.equal(s.p[4],65);assert.equal(s.h[0].length,3);assert.equal(s.t,1)})
check(41,()=>{let s=game([],[41]);hit(s);assert.equal(s.p[4],69)})
check(42,()=>{let s=game([42]);let m=options(s)[0].findIndex(m=>m.perk===42&&m.steps[0].i===0);assert(m>=0);play(s,0,m);assert([4,10].includes(s.p[0]));assert.equal(s.h[0].length,3)})
check(43,()=>{let s=game([43]);skill(s,43,z=>z[2]===4&&z[3]===1);assert.equal(s.p[4],66);assert.equal(s.h[0].length,4)})
check(44,()=>{let s=game([44]);hit(s);assert.equal(s.t,0);assert.equal(s.h[0].length,4)})
check(45,()=>{let s=game([45]);skill(s,45);assert.equal(s.p[4],-1);assert.equal(s.p[0],4)})
check(46,()=>{let s=game([],[46]);s.h[0]=[1];play(s,0,options(s)[0].findIndex(m=>m.r[2]===0));respond(s);assert.equal(s.p[6],56)})
check(47,()=>{let s=game([47],[39]);skill(s,47);assert(has(s,0,39));assert(!skillList(s,0).some(z=>z[0]===47))})
check(48,()=>{let s=game([],[48]);hit(s);assert.equal(s.haz.length,1);assert.equal(s.p[0],8);s.logId++;s.p[0]=6;step(s,0,3);assert.equal(s.p[0],-1)})
check(49,()=>{let s=game([49]);s.p[5]=7;assert(!options(s)[0].some(m=>m.hits.length));assert(options(s)[0].some(m=>m.r[1]===26)===false);assert(options(s)[1].some(m=>m.r[0]===10))})
check(50,()=>{let s=game([],[50]);s.t=1;skill(s,50,z=>z[2]===5);assert(guarded(s,5));s.t=0;hit(s);assert.equal(s.p[5],-1)})
check(51,()=>{let s=game([51]);s.p[0]=0;skill(s,51);assert.equal(s.p[0],0);assert.equal(s.fx[0].use[51],1)})
check(52,()=>{let s=game([52]);skill(s,52,z=>z[3]===13);assert.equal(s.h[0][0],13)})
check(53,()=>{let s=game([53]);skill(s,53);s.p[0]=10;startTurn(s);respond(s);assert.equal(s.p[0],4)})
check(54,()=>{let s=game([54],[8]);hit(s);assert(has(s,0,8));assert(!has(s,1,8));s.t=0;startTurn(s);cycle(s);assert(!has(s,0,8));assert(has(s,1,8))})
check(55,()=>{let s=game([55]);s.p.splice(1,3,76,77,78);s.stats[0][2]=3;startTurn(s);assert.equal(s.extra,1)})
check(56,()=>{let s=game([56]);skill(s,56);assert([-1,19,74,4].includes(s.p[0]));assert.equal(s.fx[0].use[56],1)})
check(57,()=>{let s=game([57]);skill(s,57);step(s,0,2);respond(s);assert.equal(s.p[8],6);assert.equal(s.jobs.length,0)})
check(58,()=>{let s=game([58]);assert.equal(s.jobs[0].opts.length,3);respond(s);assert(has(s,0,s.fx[0].loan));assert(s.fx[0].loan>=20&&s.fx[0].loan<40)})
check(59,()=>{let s=game([59]);s.n=2;s.p.splice(9,3,76,77,78);s.stats[2][2]=3;s.picks[2]=[1,2,3];refresh(s);respond(s);respond(s);assert.equal(s.h[0].length,6);assert.equal(s.fx[0].shield,1);assert(s.fx[0].danceTurn)})
console.log('Individual effects:',covered.size)


let combos=0
function combo(name,fn){try{fn();combos++}catch(e){console.error(name);throw e}}
combo('shield prevents revenge and counters',()=>{
 let s=game([25,44],[20,39]);s.fx[1].shield=1;hit(s)
 assert.equal(s.p[4],65);assert.equal(s.p[0],12);assert.equal(s.fx[1].shield,0);assert.equal(s.fx[1].rage,0);assert.equal(s.t,1)
})
combo('insurance plus afterimage',()=>{
 let s=game([],[0,41,39]);hit(s);assert.equal(s.p[4],69);assert.equal(s.fx[1].rage,1);assert.equal(s.fx[1].use[41],1)
})
combo('clone and triple combo bounded',()=>{
 let s=game([25,37,44]);s.p[5]=67;s.p[6]=69;s.p[7]=71;s.h[0]=[4,2,2,2]
 hit(s)
 assert.equal(s.h[0].length,5)
 for(let i=0;i<3;i++)play(s,0,options(s)[0].findIndex(m=>m.steps[0]?.i===0))
 assert.equal(s.fx[0].combo,3);assert.equal(s.fx[0].hunt,true);assert.equal(s.chain,4)
 assert.equal(s.h[0].length,4)
})
combo('save and load protection',()=>{
 let s=game([53],[50]);skill(s,53);s.p[0]=6;s.p[4]=61;s.fx[1].king=4;startTurn(s);respond(s)
 assert.equal(s.p[0],6);assert.equal(s.p[4],61)
})
combo('undo restores capture and cancels theft',()=>{
 let s=game([54],[40]);s.picks[2]=[40];hit(s)
 assert(!has(s,1,40));assert(has(s,0,40));s.t=2;skill(s,40)
 assert.equal(s.p[4],65);assert.equal(s.stats[0][0],0);assert(has(s,1,40));assert(!has(s,0,40))
})
combo('no undo of scoring and draft',()=>{
 let s=game([],[40]);s.p[0]=74;s.h[0][0]=1
 play(s,0,options(s)[0].findIndex(m=>m.r[0]===76))
 assert.equal(s.undo,null);assert(!skillList(s,1).some(x=>x[0]===40))
})
combo('slot and borrowed timers',()=>{
 let s=game([47],[58]);respond(s);while(s.jobs.length)respond(s);skill(s,47);assert(s.jobs.length);respond(s);while(s.jobs.length)respond(s)
 assert(has(s,0,s.fx[0].loan));startRound(s);assert.equal(s.fx[0].loan,null);assert.equal(s.jobs.length,2)
})
combo('shared advance nonrecursive',()=>{
 let s=game([57]);s.picks[2]=[57];skill(s,57);s.fx[2].link=[8,0];step(s,0,2)
 respond(s);assert.equal(s.jobs.length,0)
})
combo('P10 forbids direct capture even with double range',()=>{
 let s=game([49,42]);s.p[4]=69
 for(let m of extraMoves(s,2))assert.equal(m.hits.length,0)
})
combo('round refills only when last hand is empty',()=>{
 let s=game([11,37]);s.h=[[2,3],[],[],[]];skill(s,11);play(s,0,0)
 assert.equal(s.round,1);assert.equal(s.t,0);assert.equal(s.h[0].length,1)
 play(s,0,0);assert.equal(s.round,2);assert.equal(s.h[0].length,5)
})
combo('P20 once only at critical state',()=>{
 let s=game([59]);s.n=2;s.p.splice(9,3,76,77,78);s.stats[2][2]=3;s.picks[2]=[2,3,4]
 refresh(s);refresh(s);assert.equal(s.jobs.length,2);respond(s);respond(s);startTurn(s);assert.equal(s.extra,1);startTurn(s);assert.equal(s.extra,0)
})
combo('multikill sweep shield',()=>{
 let s=game([44],[20]);s.h[0][0]=13;s.p[5]=10;s.p[4]=65;s.fx[1].shield=1
 play(s,0,options(s)[0].findIndex(m=>m.steps[0].i===0));assert.equal(s.stats[0][0],0);assert.equal(s.p[0],4)
})
combo('45 black hole does not kill protected king',()=>{
 let s=game([45],[50]);s.fx[1].king=4;skill(s,45);assert.equal(s.p[4],65)
})
combo('two finishes create two sequential offers',()=>{
 let s=game();s.p=[74,72,...Array(14).fill(-1)];s.h[0]=[7]
 let a=options(s)[0].findIndex(m=>m.r[0]>=76&&m.r[1]>=76);assert(a>=0);play(s,0,a)
 assert.equal(s.stats[0][2],2);assert.equal(s.offer.i,0)
})
console.log('Interaction scenarios:',combos)

