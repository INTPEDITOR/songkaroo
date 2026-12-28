const emblems='🛡️ 👁️ 🃏 🐇 🪙 🏁 🦂 🐢 🪃 🥺 👣 💰 🤝 🛑 🍏 🎭 👛 📏 🎟️ 🎆 🌊 🚋 🎩 💣 🪂 🏹 🐍 🔰 🎲 🚧 🪝 📜 🌀 🎯 ✂️ 🚕 🛒 📑 📡 🔥 ⏳ 👻 ✌️ 🪆 ♾️ 🕳️ 🎁 🪞 💀 🤝🏻 👑 🌪️ 🪽 💾 🥷 🕯️ 🎰 💞 🪐 🩰'.replace('🤝🏻','✒️').split(' ')
function icon(id){
 const shape=['M20 1 38 10 35 31 20 39 5 31 2 10Z','M20 1 39 20 20 39 1 20Z','M12 1H28L39 12V28L28 39H12L1 28V12Z'][Math.floor(id/20)]
 return '<svg class="badgeArt" viewBox="0 0 40 40" role="img" aria-label="'+gifts[id][0]+'"><path d="'+shape+'" fill="#153b46" stroke="currentColor" stroke-width="1.5"/><circle cx="20" cy="20" r="15" fill="#ffffff15" stroke="#ffe4a4"/><text x="20" y="27" text-anchor="middle" font-size="20" font-family="Segoe UI Emoji,Apple Color Emoji,Noto Color Emoji,sans-serif">'+emblems[id]+'</text></svg>'
}
function lounge(){
 let seats=ids(g.n).map(i=>{
 let user=g.names[i],bot=g.bots[i],ok=user&&(!i||bot||g.ready[i])
 return '<article style="--c:'+colors[i]+'" class="chair '+(ok?'lit':'')+'"><div class=coin>'+marks[i]+'</div><div><small>'+team(i)+(bot?' · AI':i===0?' · 방장':user?' · 게스트':'')+'</small><b>'+esc(user||'빈 자리')+(i===g.me?' (나)':'')+'</b><span>'+(ok?'✓ 준비 완료':user?'준비 중':'참가 대기')+'</span></div>'+(!g.me&&i&&(!user||bot)?'<button class=mini onclick="send(\'bot\','+i+')">'+(bot?'AI 빼기':'+ AI 추가')+'</button>':'')+'</article>'
 })
 return '<div class="seats seats'+g.n+'">'+seats.join('')+'</div>'
}
function scoreboard(){
 let a=g.summary||[0,0,0,0]
 return '<h2>'+(team(g.win)===team(g.me)?'승리했어요!':'아쉬운 패배')+'</h2><div class=score>'+['잡은 말','잡힌 말','도착','사용 카드'].map((t,i)=>'<div>'+t+'<b>'+a[i]+'</b></div>').join('')+'</div>'
}
function artCard(c){
 let art={
 1:'<path d="M39 29Q16 16 16 39C16 60 32 68 40 60C51 68 65 54 64 37Q62 18 39 29Z"/><path d="M40 27Q39 10 56 13Q55 26 40 27Z" fill="#78cb88"/><path d="M26 36Q22 40 26 47" fill="none" stroke-width="4"/>',
 4:'<circle cx="40" cy="40" r="19" fill="none" stroke="currentColor" stroke-width="5"/><path d="M40 27V41L49 45" stroke="currentColor" stroke-width="4" fill="none"/><path d="M31 11L13 24L34 30Z"/>',
 5:'<path d="M40 12L48 30 68 33 53 47 57 66 40 56 23 66 27 47 12 33 32 30Z"/><path d="M40 14V42L56 64L40 55L24 64L40 42L14 33L33 31Z" fill="#fff5"/>',
 7:'<path d="M35 65V49L20 32L13 39V15H36L29 23L40 36L51 23L44 15H67V39L60 32L45 49V65Z"/><path d="M40 62V45L56 25" fill="none" stroke="#ffdc79" stroke-width="3"/>',
 11:'<g fill="none" stroke="currentColor" stroke-width="4"><ellipse cx="20" cy="40" rx="8" ry="20"/><ellipse cx="60" cy="40" rx="8" ry="20"/></g><path d="M17 27H44V20L59 31L44 42V35H17ZM63 53H36V60L21 49L36 38V45H63Z"/>',
 13:'<path d="M12 25L28 36L40 15L52 36L68 25L60 55H20ZM20 57H60V63H20Z"/><path d="M40 32L47 42L40 52L33 42Z" fill="#19a985"/><circle cx="40" cy="14" r="4" fill="#ffe283"/>'
 }[c]||'<path d="M40 12L58 36H47V64H33V36H22Z"/><path d="M31 44L11 35Q13 47 31 50ZM49 44L69 35Q67 47 49 50ZM31 53L17 49Q22 59 31 59ZM49 53L63 49Q58 59 49 59Z" fill="#39bfa4"/>'
 return '<svg class=sigil viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="white" stroke="#c59643"/><circle cx="40" cy="40" r="34" fill="var(--pale)" stroke="#c59643" stroke-dasharray="2 3"/><g fill="currentColor" stroke="white" stroke-linejoin="round">'+art+'</g></svg>'
}
function duelDecor(){
 return [135,315].map(a=>'<g transform="rotate('+a+' 500 500)"><path d="M500 119L510 163L548 187L510 201L500 247L490 201L452 187L490 163Z" fill="#e7c581" opacity=".72"/><path d="M500 144L518 185L500 225L482 185Z" fill="#104a4c"/><circle cx="500" cy="185" r="9" fill="#fce4ab"/></g>').join('')
}
function stream(i,v){
 let dot=document.createElement('i')
 dot.className='stardust';dot.style.cssText=xy(coord(i,v))+'background:'+colors[i>>2]+';color:'+colors[i>>2]
 $('board')?.append(dot);setTimeout(()=>dot.remove(),420)
}
function flourish(l,k){
 if(low)return
 for(let a of l.steps){
 let time=280+a.path.length*42,board=$('board')
 a.path.forEach((v,j)=>setTimeout(()=>{if(board===$('board')&&board?.contains(anchor))stream(a.i,v)},time*(j+1)/a.path.length*.78))
 let anchor=$('b'+a.i)
 if(k==='swap')portal(a.i,l.old[a.i])
 }
}
function portal(i,v){
 let p=document.createElement('i');p.className='portal';p.style.cssText=xy(coord(i,v));$('board')?.append(p);setTimeout(()=>p.remove(),650)
}
function finale(){
 if(low)return
 for(let j=0;j<44;j++){
 let p=document.createElement('i');p.className='petal';p.style.cssText='left:'+Math.random()*100+'%;background:'+['#ffca62','#7ae5cb','#cb94ef','#ffad99'][j%4]+';animation-delay:'+Math.random()*.6+'s'
 document.body.append(p);setTimeout(()=>p.remove(),2600)
 }
}
function glass(){
 if(!ctx||!sound)return
 for(let hz of [1750,2840,4430,5890]){
 let o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime
 o.frequency.value=hz*(1+Math.random()*.035);a.gain.setValueAtTime(levelFx('fxVol')*.038,t);a.gain.exponentialRampToValueAtTime(.00001,t+.2)
 o.connect(a).connect(ctx.destination);o.start();o.stop(t+.21)
 }
}
let clubAudio
function musicUI(){return '<h3>배경음악</h3><small>현재 탭에서만 재생됩니다.</small><input type=file accept="audio/*" onchange="setTrack(this.files[0])"><label>음악 음량<input type=range min=0 max=1 step=.05 value="'+(localStorage.musicVol||.22)+'" oninput="localStorage.musicVol=this.value;if(clubAudio)clubAudio.volume=this.value"></label><button onclick="toggleTrack()">재생 / 일시정지</button>'}
function setTrack(file){
 if(!file)return
 if(clubAudio){clubAudio.pause();URL.revokeObjectURL(clubAudio.src)}
 clubAudio=new Audio(URL.createObjectURL(file));clubAudio.volume=Number(localStorage.musicVol||.22);clubAudio.loop=true
 if(sound)toggleTrack()
}
function toggleTrack(){
 if(!clubAudio)return notice('먼저 음악 파일을 선택하세요')
 if(!sound)return notice('소리를 켜 주세요')
 if(clubAudio.paused)clubAudio.play().catch(()=>notice('재생 가능한 음악 파일을 선택하세요'))
 else clubAudio.pause()
}
