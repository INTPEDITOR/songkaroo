import {EventEmitter} from 'node:events'
import {runInNewContext} from 'node:vm'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const sessions=new Map()
class Peer extends EventEmitter{
 constructor(id){super();sessions.set(id,this);queueMicrotask(()=>this.emit('open'))}
 connect(key){let a=new EventEmitter(),b=new EventEmitter();a.open=b.open=true
 a.send=m=>queueMicrotask(()=>b.emit('data',structuredClone(m)));b.send=m=>queueMicrotask(()=>a.emit('data',structuredClone(m)))
 queueMicrotask(()=>{sessions.get(key).emit('connection',b);a.emit('open')});return a}
}
let source=fs.readFileSync('docs/index.html','utf8').split('<script>')[1].split('const $=')[0]
let clients=Array.from({length:4},()=>runInNewContext(source+';gameRequest',{Peer,window:{addEventListener(){}},notice(){},g:null,busy:true,document:{getElementById(){}},Response,crypto,localStorage:{},sessionStorage:{},setTimeout,clearTimeout}))
let code
let call=async(i,act,extra={})=>{let r=await clients[i]('/',{body:JSON.stringify({id:crypto.randomUUID(),code,act,n:4,name:'user'+i,...extra})});return r.json()}
let g=await call(0,'create',{aug:true});code=g.code
assert((await call(1,'join',{name:'user0'})).error)
for(let i of [1,2,3]){assert.equal((await call(i,'join')).me,i);await call(i,'ready')}
g=await call(0,'start')
assert.equal(g.hand.length,4)
let choices=0,actions=0,responses=0
for(let n=0;n<1800&&g.win==null;n++){
 let i=g.offer?.i??g.request?.i??g.t
 let x=await call(i,'get');assert.deepEqual(x.p,g.p);assert.equal(x.v,g.v)
 if(x.offer){
 assert.equal(x.offer.choices.length,3);assert.equal((await call((i+1)%4,'get')).offer.choices.length,0)
 assert((await call((i+1)%4,'augment',{v:x.v,k:x.offer.choices[0]})).error)
 choices++
 g=await call(i,'augment',{v:x.v,k:x.offer.choices[0]})
 }else if(x.request){
 assert(x.request.opts.length);assert.equal((await call((i+1)%4,'get')).request.opts.length,0)
 responses++
 g=await call(i,'respond',{v:x.v,k:0})
 }else if(x.available.length&&actions<40){
 actions++
 g=await call(i,'skill',{v:x.v,k:0})
 }else{
 let m=x.opts.flatMap((opts,k)=>opts.map((r,b)=>({k,b,v:x.v,score:r.r.reduce((z,p,j)=>z+((j>>2)%2===i%2?1:-1)*(p<0?-20:p),0)}))).sort((a,b)=>b.score-a.score)[0]
 g=await call(i,'play',m)
 if(!n)assert((await call(i,'play',m)).error)
 }
 assert(!g.error,g.error)
}
assert(g.win!=null)
assert(choices>=6);console.log('4 peer simulation',choices,'picks',actions,'power actions',responses,'responses')
let fresh=await call(0,'start')
assert(fresh.picks.every(a=>!a.length));assert.equal(fresh.level,1);assert.deepEqual(fresh.flags,[])

