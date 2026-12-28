function activeSeat(){return g.win!=null?-1:g.offer?.i??g.request?.i??g.t}
function turnStrip(){
 const i=activeSeat()
 if(i<0)return ''
 let own=i===g.me
 let state=g.offer?'증강 선택':g.request?'효과 선택':'차례'
 return '<div class="turnStrip '+(own?'mine':'')+'" role="status" aria-live="polite" style="--c:'+colors[i]+'"><i>'+marks[i]+'</i><strong>'+esc(g.names[i])+(own?' (나)':'')+'</strong><span>'+team(i)+'</span><b>'+(own?'내 ':'')+state+'</b></div>'
}
function medallion(){
 let i=g.win??activeSeat()
 let c=sel>=0&&!busy?g.hand[sel]:g.last?.c
 let headline=g.win!=null?team(i)+' 승리':i===g.me?'내 차례':esc(g.names[i])
 return '<div class="center seal" style="--seat:'+colors[i]+'"><small>✦ '+marks[i]+' '+team(i)+(g.level?' · '+g.level+'R':'')+' ✦</small><b>'+headline+'</b><span>'+(g.win!=null?'경기 종료':g.offer?'증강 선택 중':g.request?'효과 선택 중':g.burnTo===i?'카드 1장 버리기':g.last?.forced&&sel<0?'카드 버림':c?(sel>=0&&!busy?'선택 · ':'직전 · ')+desc[c][1]:'카드 선택')+'</span></div>'
}
function levelFx(kind){return Math.min(1,Math.max(0,Number(localStorage[kind]??.65)))}
function unlockFx(){
 if(!sound||!window.AudioContext)return
 try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}
}
for(let key of ['pointerdown','keydown'])document.addEventListener(key,unlockFx,true)
function fx(k,d=0){
 if(!sound||!ctx||!levelFx('fxVol'))return
 const ping=(from,to,len,delay=0,gain=.095,type='sine')=>{
 let t=ctx.currentTime+d+delay,o=ctx.createOscillator(),a=ctx.createGain()
 o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len)
 a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(gain*levelFx('fxVol'),t+.004);a.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(a).connect(ctx.destination);o.start(t);o.stop(t+len+.01)
 }
 if(['pick','card','pass','deal'].includes(k)){
 let n=Math.floor(ctx.sampleRate*(k==='pick'?.055:.14)),buf=ctx.createBuffer(1,n,ctx.sampleRate),ar=buf.getChannelData(0)
 for(let i=0;i<n;i++)ar[i]=(Math.random()-.5)*Math.sin(Math.PI*i/n)**2
 let src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),a=ctx.createGain();src.buffer=buf;f.type='bandpass';f.frequency.value=k==='pass'?900:3300;a.gain.value=.22*levelFx('fxVol');src.connect(f).connect(a).connect(ctx.destination);src.start(ctx.currentTime+d)
 if(k==='pick')ping(760,560,.06)
 return
 }
 if(k==='step'){ping(1250,950,.073,0,.043);ping(2600,2400,.06,0,.019);return}
 if(k==='hit'||k==='catch'){glass();ping(210,48,.32,0,.24,'triangle');ping(1500,470,.12);ping(2160,1300,.15,.04,.045);if(k==='hit')ping(460,135,.42,.06);return}
 if(k==='swap'){ping(320,1100,.29);ping(1100,320,.29,.06);return}
 let pitches=({out:[400,800],split:[610,920],safe:[880,1320,1760],win:[523,784,1046,1568],lose:[490,330,245],silver:[1450,2180],gold:[740,1110,1480],prism:[660,990,1320,1650,1980],emote:[680,870]})[k]
 pitches?.forEach((p,j)=>{ping(p,p,.47,j*.072);ping(p*2,p*2,.24,j*.072,.015)})
}
function sceneChange(old,x){
 if(!x.p)return
 if(x.win!=null&&old?.win==null&&team(x.win)===team(x.me))finale()
 if(!old?.p||old.win!=null&&x.win==null||old.level!==x.level)for(let i=0;i<4;i++)fx('deal',i*.07)
 if(x.offer&&x.offer.i===x.me&&old?.offer?.choices?.join()!==x.offer.choices?.join())fx(['silver','gold','prism'][x.offer.tier],.28)
 if(x.aug&&old?.picks)for(let i of ids(x.n)){
 let id=x.picks[i].at(-1)
 if(x.picks[i].length>old.picks[i].length){
 fx(['silver','gold','prism'][Math.floor(id/20)])
 notice(x.names[i]+' · '+gifts[id][0]+' 획득')
 }}
}
function impact(l){
 for(let i of l.hits){
 let el=$('b'+i);if(!el)continue
 burst(i,l.old[i])
 let [x,y]=coord(i,-1)
 el.animate([{scale:1.45,filter:'brightness(2)'},{left:x+'%',top:y+'%',scale:.7,opacity:.25}],{duration:260,easing:'ease-out',fill:'forwards'})
 }
 if(l.hits.length)$('board').animate([{translate:'0'},{translate:'3px -2px'},{translate:'-3px 1px'},{translate:'0'}],{duration:155})
}

