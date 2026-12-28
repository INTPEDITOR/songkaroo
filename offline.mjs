import fs from 'node:fs'
import worker from './worker/index.js'
const html=await (await worker.fetch(new Request('https://local/'))).text()
const code=fs.readFileSync('worker/index.js','utf8').split('const html=')[0].replace('export default','const worker=')
const shim=`
const DB={prepare(sql){let a;return {bind(...args){a=args;return this},first(){return JSON.parse(localStorage['room_'+a[0]]||'null')},run(){
if(sql.startsWith('INSERT'))localStorage['room_'+a[0]]=JSON.stringify({data:a[1],v:0})
if(sql.startsWith('DELETE'))delete localStorage['room_'+a[0]]
if(sql.startsWith('UPDATE'))localStorage['room_'+a[1]]=JSON.stringify({data:a[0],v:a[2]+1})
return {meta:{changes:1}}
}}}}
const fetch=(url,o)=>worker.fetch(new Request('https://local/',o),{DB})
`
const offline=html.replaceAll('home();account();','home();').replace(/<button id=account.*?<\/button>/,'').replace('<script>','<script>'+code+shim).replace('SONG MINT　✦　MARBLE CLUB','SONG MINT　✦　AI PLAY').replace('새 방 만들기','AI 대기실 열기').replace(/<div class=sep>.*?입장하기<\/button><\/div>/,'<input id=code type=hidden><small>혼자 연습하기 · 대기실의 빈 자리에 AI를 추가해 주세요. 친구와 함께하려면 서버 버전을 실행하세요.</small>').replace('onclick="invite()">방 ','disabled>연습방 ').replace(' · 초대','')
new Function(offline.split('<script>')[1].split('</script>')[0])
fs.writeFileSync('docs/index.html',offline)


