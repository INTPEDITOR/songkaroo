import {DatabaseSync} from 'node:sqlite'
import {createServer} from 'node:http'
import worker from './worker/index.js'
const db=new DatabaseSync(':memory:')
const DB={prepare(sql){const st=db.prepare(sql);let args=[];return {bind(...x){args=x;return this},run(){return {meta:st.run(...args)}},first(){return st.get(...args)}}}}
const fetch=(url,opts)=>worker.fetch(new Request(url,opts),{DB});import assert from 'node:assert/strict'
for(let n of [2,4]){
let code,users=Array.from({length:4},()=>crypto.randomUUID()),ids=n===2?[0,2]:[0,1,2,3]
async function call(i,act,extra={}){let x=await (await fetch('http://127.0.0.1:8787/',{method:'POST',body:JSON.stringify({code,act,id:users[i],n,name:'P'+i,...extra})})).json();if(x.error)throw Error(x.error);return x}
code=(await call(0,'create')).code
for(let i of ids.slice(1)){await call(i,'join');await call(i,'ready')}
let g=await call(0,'start'),j=0
while(g.win==null&&j++<2000){
let x=await call(g.t,'get')
assert.deepEqual(g.p,x.p);assert.equal(g.v,x.v)
let opts=x.opts.flatMap((a,k)=>a.map((m,b)=>({k,b,score:m.r.reduce((z,v,i)=>z+((n===2?i>>2===g.t:(i>>2)%2===g.t%2)?1:-1)*(v<0?-15:v),0)})))
g=await call(g.t,'play',{...opts.sort((a,b)=>b.score-a.score)[0],v:g.v})
}
console.log(n,j,g.win);assert(g.win!=null);assert.equal((await call(0,'start')).hand.length,4);await call(0,'leave')
}

