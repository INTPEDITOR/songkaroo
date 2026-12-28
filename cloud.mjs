import game from './worker/index.js'
const enc=new TextEncoder()
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')
const token=()=>hex(crypto.getRandomValues(new Uint8Array(32)))
const digest=async t=>hex(await crypto.subtle.digest('SHA-256',enc.encode(t)))
async function derive(password,salt){
 const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits'])
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),hash:'SHA-256',iterations:100000},key,256))
}
let ready
async function setup(db){
 const schema=[
 'CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY,data TEXT,v INTEGER)',
 'CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY,salt TEXT,derived TEXT)',
 'CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,name TEXT,expires INTEGER)',
 'CREATE TABLE IF NOT EXISTS throttle(bucket TEXT PRIMARY KEY,n INTEGER,until INTEGER)',
 'CREATE TABLE IF NOT EXISTS results(game TEXT,name TEXT,n INTEGER,ai INTEGER,won INTEGER,taken INTEGER,lost INTEGER,safe INTEGER,turns INTEGER,stamp INTEGER,PRIMARY KEY(name,game))',
 `CREATE TRIGGER IF NOT EXISTS finish AFTER UPDATE ON rooms
 WHEN json_extract(NEW.data,'$.win') IS NOT NULL AND json_extract(OLD.data,'$.win') IS NULL
 BEGIN INSERT OR IGNORE INTO results
 SELECT json_extract(NEW.data,'$.game'),json_extract(u.value,'$.account'),json_extract(NEW.data,'$.n'),
 EXISTS(SELECT 1 FROM json_each(NEW.data,'$.u') z WHERE json_extract(z.value,'$.bot')=1),
 CASE WHEN json_extract(NEW.data,'$.n')=2 THEN u.key=json_extract(NEW.data,'$.win') ELSE u.key%2=json_extract(NEW.data,'$.win')%2 END,
 json_extract(NEW.data,'$.stats['||u.key||'][0]'),json_extract(NEW.data,'$.stats['||u.key||'][1]'),
 json_extract(NEW.data,'$.stats['||u.key||'][2]'),json_extract(NEW.data,'$.stats['||u.key||'][3]'),json_extract(NEW.data,'$.time')
 FROM json_each(NEW.data,'$.u') u WHERE json_extract(u.value,'$.account') IS NOT NULL; END`
 ]
 await db.batch(schema.map(sql=>db.prepare(sql)))
}
export default {async fetch(req,env){
 if(req.method==='GET')return game.fetch(req,env)
 const reply=(x,c)=>Response.json(x,{headers:c?{'Set-Cookie':c}:{}})
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('origin')&&req.headers.get('origin')!==new URL(req.url).origin)return reply({error:'잘못된 요청'})
 const db=env.DB
 await (ready??=setup(db).catch(e=>{ready=null;throw e}))
 const raw=await req.text()
 if(raw.length>8192)return reply({error:'요청 크기 초과'})
 let x=JSON.parse(raw),{act,username,password}=x
 const cookie=t=>'song='+t+'; Path=/; HttpOnly; SameSite=Strict; Secure; Max-Age='+(t?604800:0)
 let session=req.headers.get('cookie')?.match(/(?:^|; *)song=([a-f0-9]{64})/)?.[1],key=session?await digest(session):'',now=Date.now()
 let user=key?(await db.prepare('SELECT name FROM sessions WHERE token=? AND expires>?').bind(key,now).first())?.name:null
 if(act==='account')return reply({user,results:user?(await db.prepare('SELECT * FROM results WHERE name=? ORDER BY stamp DESC').bind(user).all()).results:[]})
 if(act==='logout'){await db.prepare('DELETE FROM sessions WHERE token=?').bind(key).run();return reply({},cookie(''))}
 if(act==='login'||act==='register'){
 if(typeof username!=='string'||!/^[a-zA-Z0-9가-힣_]{2,16}$/.test(username)||typeof password!=='string'||password.length<8||password.length>128)return reply({error:'아이디 2~16자, 비밀번호 8~128자를 입력하세요.'})
 let bucket=await digest(req.headers.get('CF-Connecting-IP')||'local')
 let count=await db.prepare('INSERT INTO throttle VALUES(?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=CASE WHEN until<? THEN 1 ELSE n+1 END,until=CASE WHEN until<? THEN excluded.until ELSE until END RETURNING n').bind(bucket,now+60000,now,now).first()
 if(count.n>15)return reply({error:'잠시 후 다시 시도하세요.'})
 let row=await db.prepare('SELECT salt FROM users WHERE name=?').bind(username).first()
 let salt=row?.salt||token(),derived=await derive(password,salt)
 if(act==='register'){
 if(!(await db.prepare('INSERT OR IGNORE INTO users VALUES(?,?,?)').bind(username,salt,derived).run()).meta.changes)return reply({error:'사용 중인 아이디입니다.'})
 }else if(!await db.prepare('SELECT 1 FROM users WHERE name=? AND derived=?').bind(username,derived).first())return reply({error:'아이디 또는 비밀번호를 확인하세요.'})
 let t=token()
 await db.batch([db.prepare('DELETE FROM sessions WHERE expires<? OR token=?').bind(now,key),db.prepare('INSERT INTO sessions VALUES(?,?,?)').bind(await digest(t),username,now+604800000)])
 return reply({user:username},cookie(t))
 }
 return game.fetch(new Request(req.url,{method:'POST',body:raw}),{DB:db,user})
}}
