import {DatabaseSync} from 'node:sqlite'
import {createServer} from 'node:http'
import {randomBytes,scrypt,timingSafeEqual,createHash} from 'node:crypto'
import {promisify} from 'node:util'
import worker from './worker/index.js'
const db=new DatabaseSync(process.env.DB_PATH||'rooms.sqlite')
db.exec(`CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY,salt TEXT,key BLOB);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,name TEXT,expires INTEGER);
CREATE TABLE IF NOT EXISTS results(game TEXT,name TEXT,n INTEGER,ai INTEGER,won INTEGER,taken INTEGER,lost INTEGER,safe INTEGER,turns INTEGER,stamp INTEGER,PRIMARY KEY(game,name));`)
const DB={prepare(sql){const st=db.prepare(sql);let args=[];return {bind(...x){args=x;return this},run(){
db.exec('BEGIN IMMEDIATE')
try{let meta=st.run(...args)
if(meta.changes&&sql.startsWith('UPDATE rooms')){
let s=JSON.parse(args[0])
if(s.p&&s.win!=null)s.u.forEach((u,i)=>{if(u?.account)db.prepare('INSERT OR IGNORE INTO results VALUES(?,?,?,?,?,?,?,?,?,?)').run(s.game,u.account,s.n,+s.u.some(x=>x?.bot),+(s.n===2?i===s.win:i%2===s.win%2),...s.stats[i],Date.now())})
}
db.exec('COMMIT');return {meta}
}catch(e){db.exec('ROLLBACK');throw e}
},first(){return st.get(...args)}}}}
const hash=t=>createHash('sha256').update(t).digest('hex')
const attempts=new Map()
export async function handler(req){
const reply=(x,c)=>Response.json(x,{headers:c?{'Set-Cookie':c}:{}})
if(req.method==='GET')return worker.fetch(req,{DB})
if(req.headers.get('sec-fetch-site')==='cross-site'||!req.headers.get('content-type')?.startsWith('application/json'))return reply({error:'잘못된 요청'})
const token=hash(req.headers.get('cookie')?.match(/(?:^|; *)song=([a-f0-9]+)/)?.[1]||'')
const user=db.prepare('SELECT name FROM sessions WHERE token=? AND expires>?').get(token,Date.now())?.name
let x=await req.json(),{act,username,password}=x
const cookie=t=>'song='+t+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+(t?604800:0)+(req.url.startsWith('https:')?'; Secure':'')
if(act==='account')return reply({user,results:user?db.prepare('SELECT * FROM results WHERE name=? ORDER BY stamp DESC').all(user):[]})
if(act==='logout'){db.prepare('DELETE FROM sessions WHERE token=?').run(token);return reply({},cookie(''))}
if(act==='login'||act==='register'){
 if(typeof username!=='string'||!/^[a-zA-Z0-9가-힣_]{2,16}$/.test(username)||typeof password!=='string'||password.length<8||password.length>128)return reply({error:'아이디 2~16자(한글·영문·숫자·밑줄), 비밀번호 8~128자를 입력하세요.'})
 let now=Date.now(),a=(attempts.get(username)||[]).filter(t=>now-t<60000)
 if(a.length>=8)return reply({error:'1분 뒤 다시 시도하세요.'})
 attempts.set(username,[...a,now])
 let row=db.prepare('SELECT * FROM users WHERE name=?').get(username),salt=row?.salt||randomBytes(16).toString('hex')
 let key=await promisify(scrypt)(password,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024})
 if(act==='register'){
 if(!db.prepare('INSERT OR IGNORE INTO users VALUES(?,?,?)').run(username,salt,key).changes)return reply({error:'이미 사용 중인 아이디입니다.'})
 }else if(!row||!timingSafeEqual(key,row.key))return reply({error:'아이디 또는 비밀번호를 확인하세요.'})
 let t=randomBytes(32).toString('hex')
 db.prepare('DELETE FROM sessions WHERE expires<? OR token=?').run(now,token)
 db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(hash(t),username,now+604800000)
 attempts.delete(username);return reply({user:username},cookie(t))
}
return worker.fetch(new Request(req.url,{method:'POST',body:JSON.stringify(x)}),{DB,user})
}
if(process.env.TEST!=='1'){
let port=Number(process.env.PORT||8790)
createServer(async(req,res)=>{try{
 let chunks=[],length=0;for await(const c of req){length+=c.length;if(length>16384){res.writeHead(413);res.end();return}chunks.push(c)}
 let r=await handler(new Request((req.headers['x-forwarded-proto']==='https'?'https':'http')+'://localhost/',{method:req.method,headers:req.headers,body:req.method==='POST'?Buffer.concat(chunks):undefined}))
 res.writeHead(r.status,{'cache-control':'no-store','x-content-type-options':'nosniff',...Object.fromEntries(r.headers)});res.end(Buffer.from(await r.arrayBuffer()))
}catch{res.writeHead(400);res.end('{}')}}).listen(port,'0.0.0.0',()=>console.log('Songkaru http://localhost:'+port))
}
