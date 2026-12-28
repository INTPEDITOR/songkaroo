if(sessionStorage.room&&sessionStorage.boardVersion!=='76'){delete sessionStorage.room;delete sessionStorage.host}
sessionStorage.boardVersion='76'
const DB={prepare(sql){let a;return {bind(...args){a=args;return this},first(){return JSON.parse(localStorage['octagon_'+a[0]]||'null')},run(){
if(sql.startsWith('INSERT'))localStorage['octagon_'+a[0]]=JSON.stringify({data:a[1],v:0})
if(sql.startsWith('DELETE'))delete localStorage['octagon_'+a[0]]
if(sql.startsWith('UPDATE'))localStorage['octagon_'+a[1]]=JSON.stringify({data:a[0],v:a[2]+1})
return {meta:{changes:1}}
}}}}
let peer,wire,ownerCode,opening,queue=Promise.resolve(),pending=new Map(),clients=new Set(),failed=false
function stopPeer(){
 ownerCode=null;wire=null
 for(let c of clients)c.close()
 clients.clear()
 if(peer)peer.destroy()
 peer=null
 for(let cb of pending.values())cb({error:'방장과 연결이 끊겼어요'})
 pending.clear()
}
function statusText(t){
 let x=document.getElementById('status')
 if(x)x.textContent=t
}
function ping(){
 for(let c of clients)if(c.open)c.send({refresh:true})
 setTimeout(()=>{if(g&&!busy)sync()},50)
}
async function local(x){
 const run=async()=>{
 if(x.act==='create'||x.act==='join'){
 if(typeof x.name!=='string'||!x.name.trim()||x.name.length>10||/[<>]/.test(x.name))return {error:'닉네임을 1~10자로 입력하세요. 꺾쇠는 사용할 수 없어요.'}
 x.name=x.name.trim()
 if(x.act==='join'){
 const data=JSON.parse(localStorage['octagon_'+x.code]||'null')?.data
 if(data&&JSON.parse(data).u.some(u=>u&&u.id!==x.id&&u.name.toLowerCase()===x.name.toLowerCase()))return {error:'이미 사용 중인 닉네임이에요.'}
 }
 }
 let before=localStorage['octagon_'+x.code]
 let r=await worker.fetch({method:'POST',json:async()=>x},{DB})
 let result=await r.json()
 if(x.code&&before!==localStorage['octagon_'+x.code])ping()
 return result
 }
 let p=queue.then(run,run);queue=p.catch(()=>{});return p
}
function serve(c){
 clients.add(c)
 c.on('close',()=>clients.delete(c))
 c.on('error',()=>clients.delete(c))
 c.on('data',async msg=>{
 if(!ownerCode)return
 if(Number.isInteger(msg?.react)&&c.bound&&g?.p){
 if(Date.now()-(c.reacted||0)<1000)return
 c.reacted=Date.now()
 let row=JSON.parse(localStorage['octagon_'+ownerCode]||'null')
 if(!row)return
 const seat=JSON.parse(row.data).u.findIndex(u=>u?.id===c.bound)
 if(seat>0)relayFace(seat,msg.react)
 return
 }
 if(!msg?.request)return
 const x=msg.request
 if(x.code!==ownerCode||!['join','get','ready','leave','play','augment','skill','respond'].includes(x.act)||typeof x.id!=='string'||!Number.isSafeInteger(msg.seq))return
 if(c.bound&&c.bound!==x.id)return
 c.bound=x.id
 let value=await local(x)
 if(c.open)c.send({seq:msg.seq,value})
 })
}
function connect(code,hosting){
 if(typeof Peer==='undefined')return Promise.reject(Error('연결 모듈 로드 실패'))
 const key='songkaru-v6-'+code
 return new Promise((ok,no)=>{
 let done=false
 let fail=()=>{if(!done){done=true;clearTimeout(limit);no(Error('방장 연결 실패'))}}
 let success=()=>{if(!done){done=true;clearTimeout(limit);failed=false;ok()}}
 let limit=setTimeout(fail,10000)
 const p=peer=new Peer(hosting?key:undefined,{debug:0})
 p.on('error',()=>{if(!done)fail();else if(peer===p&&p.disconnected)statusText('연결 복구 중')})
 p.on('disconnected',()=>{if(peer===p&&!p.destroyed)setTimeout(()=>{if(peer===p&&p.disconnected&&!p.destroyed)p.reconnect()},1800)})
 p.on('connection',c=>{if(hosting&&peer===p)serve(c);else c.close()})
 p.on('open',()=>{
 if(done)return
 if(hosting){ownerCode=code;success();return}
 let c=wire=p.connect(key,{reliable:true,serialization:'json'})
 c.on('open',success);c.on('error',fail)
 c.on('close',()=>{if(wire===c){wire=null;statusText('방장 재연결 중…')}fail()})
 c.on('data',m=>{if(m?.reaction&&Array.isArray(m.reaction)){displayFace(m.reaction[0],m.reaction[1]);return}if(m?.refresh){if(!busy&&!polling)sync();return}pending.get(m?.seq)?.(m.value)})
 })
 })
}
let seq=0
async function remote(x){
 if(!wire?.open){
 stopPeer()
 await connect(x.code,false)
 }
 return new Promise((resolve,reject)=>{
 const n=++seq
 const timeout=setTimeout(()=>{pending.delete(n);wire?.close();reject(Error('응답 지연'))},5500)
 pending.set(n,v=>{clearTimeout(timeout);pending.delete(n);resolve(v)})
 wire.send({seq:n,request:x})
 })
}
async function fetch(url,opts){
 let x=JSON.parse(opts.body)
 let result
 if(x.act==='create'){
 stopPeer()
 result=await local(x)
 if(!result.error){
 sessionStorage.host=result.code
 notice('방 연결 중…')
 try{await connect(result.code,true)}catch{stopPeer();failed=true;notice('온라인 연결 실패 · AI 플레이 가능')}
 }
 }else{
 if(!/^[A-Z2-9]{6}$/.test(x.code))return Response.json({error:'6자리 방 코드를 확인하세요'})
 x.id=sessionStorage['pid_'+x.code]||localStorage['resume_'+x.code]||crypto.randomUUID()
 sessionStorage['pid_'+x.code]=x.id
 const host=sessionStorage.host===x.code&&localStorage['octagon_'+x.code]
 if(host){
 if(!ownerCode&&!failed&&x.act!=='leave'){try{await connect(x.code,true)}catch{stopPeer();failed=true}}
 result=await local(x)
 }else{
 try{result=await remote(x);statusText('방장과 연결됨')}catch{
 if(x.act==='leave')result={}
 else{statusText('방장 연결 대기 중');return Response.json({error:'방장에게 연결할 수 없어요. 코드와 네트워크를 확인하세요.'})}
 }
 }
 }
 if(result.error)return Response.json(result)
 if(x.act==='create'){sessionStorage['pid_'+result.code]=x.id}
 if(x.act==='join')localStorage['resume_'+x.code]=x.id
 if(x.act==='leave'){delete sessionStorage.host;delete localStorage['resume_'+x.code];stopPeer()}
 if(result.win!=null&&result.summary){
 const key='guestHistory',rows=JSON.parse(localStorage[key]||'[]')
 if(!rows.some(r=>r.game===result.matchId)){
 const [taken,lost,safe,turns]=result.summary
 rows.unshift({nickname:result.names[result.me],game:result.matchId,n:result.n,won:+(result.n===2?result.me===result.win:result.me%2===result.win%2),ai:+result.bots.some(Boolean),taken,lost,safe,turns,stamp:Date.now()})
 localStorage[key]=JSON.stringify(rows)
 }
 }
 return Response.json(result)
}
window.addEventListener('beforeunload',e=>{if(ownerCode&&g?.p&&g.win==null&&g.names.some((n,i)=>n&&i&&!g.bots[i])){e.preventDefault();e.returnValue=''}})
