import {DatabaseSync} from 'node:sqlite'
import app from './cloud.mjs'
const db=new DatabaseSync(':memory:')
const DB={prepare(sql){let args=[];return {bind(...x){args=x;return this},run(){return {meta:db.prepare(sql).run(...args)}},first(){return db.prepare(sql).get(...args)},all(){return {results:db.prepare(sql).all(...args)}}}},batch(ps){return ps.map(s=>s.run())}}
const handler=req=>app.fetch(req,{DB})
import assert from 'node:assert/strict'
let cookies=['',''],users=[crypto.randomUUID(),crypto.randomUUID()],code
async function call(i,act,extra={}){
 let r=await handler(new Request('https://localhost/',{method:'POST',headers:{'content-type':'application/json',cookie:cookies[i]},body:JSON.stringify({act,id:users[i],n:2,code,...extra})}))
 if(r.headers.get('set-cookie'))cookies[i]=r.headers.get('set-cookie').split(';')[0]
 let x=await r.json();if(x.error)throw Error(x.error);return x
}
let info={username:'tester',password:crypto.randomUUID()}
await call(0,'register',info);await call(0,'logout');await call(0,'login',info)
code=(await call(0,'create')).code
await call(1,'join');await call(1,'ready');let g=await call(0,'start')
for(let j=0;g.win==null&&j<2500;j++){
let i=g.t/2,x=await call(i,'get');assert.deepEqual(g.p,x.p)
let opt=x.opts.flatMap((a,k)=>a.map((m,b)=>({k,b,v:x.v,s:m.r.reduce((z,v,l)=>z+(l>>2===x.t?1:-1)*(v<0?-15:v),0)}))).sort((a,b)=>b.s-a.s)[0]
g=await call(i,'play',opt)
}
assert.equal((await call(0,'account')).results.length,1)
assert.equal((await call(1,'account')).results.length,0)
await call(0,'leave')
code=(await call(0,'create')).code
await call(0,'bot',{k:2});g=await call(0,'start')
await call(0,'play',{v:g.v,k:g.opts.findIndex(o=>o.length),b:0})
await new Promise(r=>setTimeout(r,1800))
assert.equal((await call(0,'get')).t,0)
console.log('Account, guest, statistics, AI OK')
