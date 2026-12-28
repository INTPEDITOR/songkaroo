const feelings=['미소','분노','윙크','환호','오열','충격','졸려','하트','메롱','당황','씨익','폭소']
let mood=0,emoteUntil=0,emoteTimer,emoteNow
function emotes(){
 return '<div class="reactions"><button class="emoteLaunch" type=button aria-haspopup="dialog" onclick="showFaces()"><i class="face f2"></i> 감정표현 <b>⌃</b></button></div>'
}
function showFaces(){
 if(!g?.p)return
 popup('<h2 id="reactionTitle">감정표현</h2><div class="reactionGrid">'+feelings.map((name,i)=>'<button type=button aria-label="'+name+' 보내기" onclick="sendFace('+i+')"><i class="face f'+i+'"></i></button>').join('')+'</div>')
}
function sendFace(n){
 if(Date.now()<emoteUntil){notice('잠시 후 다시 보내세요');return}
 if(modal.open)modal.close()
 if(!g?.p||Date.now()<emoteUntil)return
 if(g.me&&!wire?.open)return notice('방장과 다시 연결한 뒤 보내 주세요')
 emoteUntil=Date.now()+1200
 if(g.me)wire.send({react:n})
 else relayFace(0,n)
}
function relayFace(i,n){
 if(!g?.p||!g.names[i]||!Number.isInteger(n)||n<0||n>=feelings.length)return
 displayFace(i,n)
 for(let c of clients)if(c.open&&c.bound)c.send({reaction:[i,n]})
}
function displayFace(i,n){fx("emote");
 if(!g?.p||!Number.isInteger(i)||!g.names[i]||!Number.isInteger(n)||!feelings[n])return
 let token=++faceCounter
 emoteNow={i,n,token}
 paintFace()
 clearTimeout(emoteTimer)
 emoteTimer=setTimeout(()=>{emoteNow=null;$('expression')?.remove()},2300)
}
let faceCounter=0
function paintFace(){
 if(!emoteNow||!$('board'))return
 const {i,n}=emoteNow
 $('expression')?.remove()
 $('seat'+i)?.insertAdjacentHTML('beforeend','<div id=expression data-seat="'+i+'" role=status style="--c:'+colors[i]+'"><div class="face f'+n+'"></div><span>'+marks[i]+' '+esc(g.names[i])+'</span></div>')
}
const facesFor={hit:1,lose:1,catch:2,swap:2,split:2,win:3,safe:3}
function quarter(w,x,y){
 for(let n=0;n<w;n++) [x,y]=[100-y,x]
 return [x,y]
}
function road(x){
 let k=x%19,w=Math.floor(x/19)
 let p=k<=4?[42,92-k*4]:k<=10?[41.6-(k-5)*2.64,71.6-(k-5)*2.64]:k<=15?[24-(k-11)*4,58]:[8,58-(k-15)*4]
 return quarter(w,...p)
}
function coord(i,v){
 let w=i>>2
 if(v<0)return quarter(w,31.6+4.2*(i%2),87.5+4.2*(i%4>>1))
 if(v>=76)return quarter(w,50,86.45-4*(v-76))
 return road((w*19+v)%76)
}
function ornaments(){
 let out='<svg class="engraving" aria-hidden="true" viewBox="0 0 100 100"><defs><linearGradient id="rim" x2=".75" y2="1"><stop stop-color="#a5722c"/><stop offset=".35" stop-color="#fff1b8"/><stop offset=".74" stop-color="#ad7c36"/><stop offset="1" stop-color="#fff1bd"/></linearGradient></defs>'
 const edge='M31 1H69L99 31V69L69 99H31L1 69V31Z'
 out+='<path d="'+edge+'" fill="none" stroke="#111b32" stroke-width="2.2"/><path d="'+edge+'" fill="none" stroke="#75edcd" stroke-width=".82"/>'
 out+='<circle cx="50" cy="50" r="19.1" fill="#ffdf68" stroke="#12192c" stroke-width=".7"/><circle cx="50" cy="50" r="18.4" fill="none" stroke="#fbdea0" stroke-width=".2"/>'
 for(let w=0;w<4;w++){
 let live=ids(g.n).includes(w),c=live?colors[w]:'#e6cc96'
 out+='<g opacity="'+(live?1:.24)+'" transform="rotate('+w*90+' 50 50)"><circle cx="33.7" cy="89.6" r="5.95" stroke="#111a32" stroke-width=".6" fill="#244263"/><rect x="47.55" y="72.1" width="4.9" height="16.7" rx="2.45" fill="'+c+'" stroke="#796237" stroke-width=".15"/><path d="M49 71.55L50 70.35L51 71.55Z" fill="#166357"/>'
 if(!live)out+='<path d="M35 85L36 88.5L39.5 89.6L36 90.7L35 94L34 90.7L30.5 89.6L34 88.5Z" fill="#f7d999"/>'
 out+='</g>'
 }
 return out+'</svg>'
}

function board(p,m){
 let h=ornaments()
 for(let j=0;j<76;j++){
 let w=j/19,b=ids(g.n).includes(w)
 h+='<div class="spot '+(b?'base':'')+'" style="'+xy(road(j))+(b?'--c:'+colors[w]:'')+'">'+(b?marks[w]:'')+'</div>'
 }
 for(let w of ids(g.n))for(let j=0;j<4;j++){
 h+='<div class="spot safe" style="'+xy(coord(w*4,76+j))+'--c:'+colors[w]+'">'+(j===3?'✦':'')+'</div><div class="spot nest" style="'+xy(coord(w*4+j,-1))+'"></div>'
 }
 for(let w of ids(g.n))for(let j=0;j<4;j++){
 let i=w*4+j,active=m?.steps.some(a=>a.i===i)
 h+='<div id="b'+i+'" class="ball '+(active?'target':'')+'" style="'+xy(coord(i,p[i]))+'--c:'+colors[w]+'" title="'+names[w]+' '+(j+1)+'번">'+marks[w]+'</div>'
 }
 return h+boardTokens()+medallion()
}
function roster(){
 return ids(g.n).map(i=>{
 let count=g.p.slice(i*4,i*4+4).filter(v=>v>=76).length
 let turn=activeSeat()===i
 return '<div id="seat'+i+'" class="seat s'+i+(turn?' lit':'')+'" style="--c:'+colors[i]+'"><i class=portrait></i><div><b>'+(turn?'<span class=nowArrow aria-label="현재 차례"></span>':'')+esc(g.names[i])+(g.me===i?' · 나':'')+'</b><small>'+marks[i]+' '+team(i)+'　▥ '+(g.sizes?.[i]??(i===g.me?g.hand.length:'–'))+'</small><div class=goals aria-label="도착 '+count+'개">'+[0,1,2,3].map(n=>'<i class="'+(n<count?'in':'')+'"></i>').join('')+'</div></div></div>'
 }).join('')
}
const rankText=[null,['출발','또는 1·11칸'],['앞으로','2칸'],['앞으로','3칸'],['뒤로','4칸'],['아무 말','5칸 전진'],['앞으로','6칸'],['7칸 이동','나누기 가능'],['앞으로','8칸'],['앞으로','9칸'],['10칸 전진','또는 버리기 공격'],['다른 말과','자리 교환'],['앞으로','12칸'],['출발 또는','13칸 쓸기']]
function sigil(c){
 const shapes={
 1:'<path d="M36 24Q4 11 11 47Q20 74 36 63Q56 74 63 42Q68 15 36 24" fill="#73efb8"/><path d="M35 21Q36 5 56 8Q56 20 35 21Z" fill="#1db78f"/><path d="M22 34L19 41" stroke="white"/>',
 4:'<path d="M8 31L34 7V20Q70 18 61 63Q54 37 34 44V57Z" fill="#bc91ff"/>',
 5:'<path d="M10 59L43 26L51 34L18 67Z" fill="#97c3ff"/><path d="M46 5L51 19L67 19L55 29L60 45L46 36L33 45L37 29L25 19L41 19Z" fill="#ffdb54"/>',
 7:'<path d="M28 64V44L14 30L6 38V10H34L25 19L36 31L48 19L40 10H67V38L59 30L44 45V64Z" fill="#74ecde"/>',
 10:'<path d="M9 11H49L28 32L36 39L9 56Z M63 16V62H22L48 40L40 33Z" fill="#ff7395"/>',
 11:'<circle cx="17" cy="38" r="12" fill="#6befc3"/><circle cx="55" cy="38" r="12" fill="#d8a3ff"/><path d="M13 17Q32 2 51 16L42 17M60 57Q40 72 21 58L30 57" fill="none"/>',
 13:'<path d="M7 18L23 32L36 8L49 32L65 18L56 58H16Z" fill="#ffcf54"/><path d="M18 48H54"/><path d="M36 26L43 35L36 44L29 35Z" fill="#68ffce"/>'}
 const arrow='<path d="M7 27L26 34V51L12 45ZM65 27L46 34V51L60 45Z" fill="white"/><path d="M36 5L60 33H46V63H26V33H12Z" fill="#5ce1b7"/>'
 return '<svg class=gemArt viewBox="0 0 72 72" aria-hidden="true"><g stroke="#12182a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">'+(shapes[c]||arrow)+'</g></svg>'
}
function hand(pass){
 return '<div class=cards>'+g.hand.map((c,k)=>{
 let kind=c===10?'rose':[1,13].includes(c)?'golden':c===4?'rose':[5,11,7].includes(c)?'lilac':'green'
 let off=g.me===g.t&&!g.opts[k]?.length
 return '<button style="--tilt:'+((k-(g.hand.length-1)/2)*2.5)+'deg;--rise:'+(Math.abs(k-(g.hand.length-1)/2)*5)+'px" class="card '+kind+(off?' blocked':'')+(sel===k?' selected':'')+'" aria-pressed="'+(sel===k)+'" id=c'+k+' onclick="choose('+k+')" aria-label="'+desc[c][1]+(off?' 이동 불가':pass?' 버리기':'')+'"><span class=corner>'+(off?'×':pass?'−':'✦')+'</span>'+sigil(c)+'<b>'+rankText[c][0]+'</b><span>'+rankText[c][1]+'</span></button>'
 }).join('')+'</div>'
}
function render(){
 if(!g.p)return lobby()
 let first=!document.body.classList.contains('game')
 if(first){mood=0;emoteNow=null}
 document.body.classList.add('game')
 let my=!g.request&&!g.offer&&g.t===g.me,win=g.win!=null,m=stage().final,pass=my&&g.opts.some(a=>a.length)&&g.opts.every(a=>!a.some(b=>b.steps.length||b.burn!=null))
 let title=g.burnTo===g.t?(my?'방해받음 · 버릴 카드 1장 선택':esc(g.names[g.t])+' · 버릴 카드 선택 중'):g.request?gifts[g.request.id][0]:g.offer?(g.offer.i===g.me?tiers[g.offer.tier]+' 증강 하나 선택':'증강 선택 중'):win?team(g.win)+' 승리!':my&&pass?'버릴 카드를 누르세요':''
 const discarding=pass&&sel>=0&&m&&!m.steps.length
 if(discarding)title=''
 const guideHtml=discarding?'<div class="guide discard" role=status><b>'+esc(desc[g.hand[sel]][1])+'</b><button onclick="cancelPick()">취소</button><button class=on onclick="confirmMove()">버리기</button></div>':sel>=0?powers()+guide():''
 app.innerHTML='<div class="play '+(first?'enter':'')+'"><div class=arena>'+roster()+'<div class=tableWrap><div class=plinth aria-hidden=true></div><div class=board id=board>'+board(g.p,m)+overlay()+'</div></div></div><section class="side '+(g.request||g.offer||win?'special ':'')+''+(sel>=0?'picking':'')+'"><div class=tools>'+bar()+'</div>'+giftRow()+'<div class="turnTitle '+(pass?'discard':'')+'"><strong>'+title+'</strong><small>'+(g.request?'효과 선택':g.offer?(g.picks[g.offer.i].length+1)+'/3':win?'경기 종료':'')+'</small></div>'+(g.request?requestPanel():g.offer?draft():win?'<div class=result>' + (team(g.win)===team(g.me)?'<div class=champ role=img aria-label="우승 트로피를 든 송민트"></div>':'<div class="dealer face f1"></div>')+''+scoreboard()+ (g.me?'호스트가 다시 시작할 수 있어요.':'<button class=primary onclick="send(\'start\')">다시 시작</button>')+'</div>':actionBar()+hand(pass)+guideHtml)+emotes()+'</section></div>'
 paintFace()
 boardControls()
 document.querySelectorAll(".turnTitle").forEach(el=>{if(!el.textContent.trim())el.remove()})
}

function roadLines(a,start){
 if(!a.d||a.stay||start<0)return ''
 let v=start,lines=''
 for(let t of a.path){
  let linked=v<76&&t<76&&(Math.abs(v-t)===1||Math.abs(v-t)===75)
  if(!linked&&!(v===74&&t===76)&&!(v>=76&&t===v+1&&t<=79))return ''
  let [x,y]=coord(a.i,v),[u,w]=coord(a.i,t)
  lines+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+w+'" stroke-linecap="round"/>'
  v=t
 }
 return lines
}

function shock(i,v,goal=false){
 if(low||!$('board'))return
 const el=document.createElement('div')
 el.className='shock'+(goal?' goal':'')
 el.style.cssText=xy(coord(i,v))
 el.innerHTML=Array.from({length:10},(_,j)=>'<i style="--a:'+36*j+'deg">'+(goal?'✦':'♦')+'</i>').join('')
 $('board').append(el)
 setTimeout(()=>el.remove(),720)
}
