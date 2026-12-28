const feelings=['미소','분노','윙크','환호']
let mood=0,emoteUntil=0,emoteTimer,emoteNow
function emotes(){
 return '<div class="reactions"><span>감정표현</span>'+feelings.map((s,i)=>'<button type="button" aria-label="'+s+' 보내기" title="'+s+'" onclick="sendFace('+i+')" class="face f'+i+'"></button>').join('')+'</div>'
}
function sendFace(n){
 if(!g?.p||Date.now()<emoteUntil)return
 if(g.me&&!wire?.open)return notice('방장과 다시 연결한 뒤 보내 주세요')
 emoteUntil=Date.now()+1200
 if(g.me)wire.send({react:n})
 else relayFace(0,n)
}
function relayFace(i,n){
 if(!g?.p||!g.names[i]||!Number.isInteger(n)||n<0||n>3)return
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
 $('board').insertAdjacentHTML('beforeend','<div id=expression data-seat="'+i+'" role=status style="--c:'+colors[i]+'"><div class="face f'+n+'"></div><span>'+marks[i]+' '+esc(g.names[i])+' · '+feelings[n]+'</span></div>')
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
 if(v<0)return quarter(w,32.8+4.2*(i%2),87.5+4.2*(i%4>>1))
 if(v>=76)return quarter(w,50,88-4*(v-76))
 return road((w*19+v)%76)
}
function ornaments(){
 let out='<svg class="engraving" aria-hidden="true" viewBox="0 0 100 100"><defs><linearGradient id="rim" x2=".75" y2="1"><stop stop-color="#a5722c"/><stop offset=".35" stop-color="#fff1b8"/><stop offset=".74" stop-color="#ad7c36"/><stop offset="1" stop-color="#fff1bd"/></linearGradient><pattern id="grain" width="18" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 1 Q6 0 12 1T24 1M0 2Q6 1 12 2T24 2M0 4H18" fill="none" stroke="#ac7728" opacity=".085" stroke-width=".14"/></pattern></defs>'
 const edge='M31 1H69L99 31V69L69 99H31L1 69V31Z'
 out+='<path d="'+edge+'" fill="url(#grain)" stroke="#21655c" stroke-width="2"/><path d="'+edge+'" fill="none" stroke="url(#rim)" stroke-width=".68"/>'
 out+='<circle cx="50" cy="50" r="19.1" fill="#15574e" stroke="url(#rim)" stroke-width=".7"/><circle cx="50" cy="50" r="18.4" fill="none" stroke="#fbdea0" stroke-width=".2"/>'
 for(let w=0;w<4;w++){
 let live=ids(g.n).includes(w),c=live?colors[w]:'#e6cc96'
 out+='<g transform="rotate('+w*90+' 50 50)"><circle cx="34.9" cy="89.6" r="5.95" stroke="url(#rim)" stroke-width=".52" fill="#18534d"/><rect x="47.55" y="73.35" width="4.9" height="17" rx="2.45" fill="'+c+'" stroke="#796237" stroke-width=".15"/><path d="M46 76V91H41M54 76V91" stroke="#a77937" opacity=".4" stroke-width=".15" fill="none"/><path d="M48.85 72.6L50 71.1L51.15 72.6Z" fill="#166357"/>'
 if(!live)out+='<path d="M35 85L36 88.5L39.5 89.6L36 90.7L35 94L34 90.7L30.5 89.6L34 88.5Z" fill="#f7d999"/>'
 out+='<g transform="translate(18 82) rotate(45)">'+(w%2===0?'<rect x="-10" y="-2.5" width="20" height="5" rx="2" fill="#216158" stroke="url(#rim)" stroke-width=".65"/><path d="M-7 0H-2M2 0H7M0 -1.4L1.4 0L0 1.4L-1.4 0Z" stroke="#ffe2a3" stroke-width=".32" fill="#ffe2a3"/>':'<path d="M-10 0H-3M3 0H10M0 -3L2 0L0 3L-2 0Z" stroke="#957333" stroke-width=".4" fill="#237064"/>')+'</g></g>'
 for(let j=1;j<=18;j++){
 let [x,y]=road(j)
 if(j<=4)x+=3.45
 else if(j<=10){x+=2.3;y-=2.3}
 else if(j<=15){[x,y]=quarter(1,54.5,76+(j-11)*4)}
 else x-=3.4
 ;[x,y]=quarter(w,x,y)
 out+='<text x="'+x+'" y="'+(y+.62)+'" text-anchor="middle" fill="#74512d" font-size="1.8" font-weight="700">'+j+'</text>'
 }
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
 return '<div class="players count'+g.n+'">'+ids(g.n).map(i=>{
 let count=g.p.slice(i*4,i*4+4).filter(v=>v>=76).length
 return '<div class="person '+(activeSeat()===i?'turn':' ')+'" style="--c:'+colors[i]+'"><i>'+marks[i]+'</i><div><b>'+(activeSeat()===i?'<span class=nowArrow aria-label="현재 차례">▶ </span>':'')+esc(g.names[i])+(g.me===i?' (나)':'')+'</b><small>'+team(i)+' · '+count+'/4</small></div></div>'
 }).join('')+'</div>'
}
const rankText=[null,['출발','또는 1·11칸'],['앞으로','2칸'],['앞으로','3칸'],['뒤로','4칸'],['아무 말','5칸 전진'],['앞으로','6칸'],['7칸 이동','나누기 가능'],['앞으로','8칸'],['앞으로','9칸'],['앞으로','10칸'],['다른 말과','자리 교환'],['앞으로','12칸'],['출발 또는','13칸 쓸기']]
function sigil(c){return artCard(c)}
function hand(pass){
 return '<div class=cards>'+g.hand.map((c,k)=>{
 let kind=[1,13].includes(c)?'golden':c===4?'rose':[5,11,7].includes(c)?'lilac':'green'
 let off=g.me===g.t&&!g.opts[k]?.length
 return '<button class="card '+kind+(off?' blocked':'')+(sel===k?' selected':'')+'" aria-pressed="'+(sel===k)+'" id=c'+k+' onclick="choose('+k+')" aria-label="'+desc[c][1]+(off?' 이동 불가':pass?' 버리기':'')+'"><span class=corner>'+(off?'×':pass?'−':'✦')+'</span>'+sigil(c)+'<b>'+rankText[c][0]+'</b><span>'+rankText[c][1]+'</span></button>'
 }).join('')+'</div>'
}
function render(){
 if(!g.p)return lobby()
 let first=!document.body.classList.contains('game')
 if(first){mood=0;emoteNow=null}
 document.body.classList.add('game')
 let my=!g.request&&!g.offer&&g.t===g.me,win=g.win!=null,m=stage().final,pass=my&&g.opts.some(a=>a.length)&&g.opts.every(a=>!a.some(b=>b.steps.length))
 let title=g.request?gifts[g.request.id][0]:g.offer?(g.offer.i===g.me?tiers[g.offer.tier]+' 증강 하나 선택':'증강 선택 중'):win?team(g.win)+' 승리!':my?(pass?'버릴 카드를 누르세요':sel<0?'카드를 선택하세요':'선택한 카드'):'다음 차례를 기다려 주세요'
 const guideHtml=sel>=0?powers()+guide():''
 app.innerHTML='<div class="play '+(first?'enter':'')+'"><div class=tableWrap><div class=board id=board>'+board(g.p,m)+overlay()+'</div></div><section class="panel stack side '+(sel>=0?'picking':'')+'"><div class=tools>'+bar()+'</div>'+turnStrip()+roster()+giftRow()+'<div class=turnTitle><strong>'+title+'</strong><small>'+(g.request?'효과 선택':g.offer?(g.picks[g.offer.i].length+1)+'/3':win?'경기 종료':my?'':team(activeSeat()))+'</small></div>'+(g.request?requestPanel():g.offer?draft():win?'<div class=result><div class="dealer face f'+(team(g.win)===team(g.me)?3:1)+'"></div>'+scoreboard()+ (g.me?'호스트가 다시 시작할 수 있어요.':'<button class=primary onclick="send(\'start\')">다시 시작</button>')+'</div>':actionBar()+hand(pass)+guideHtml)+emotes()+'</section></div>'
 paintFace()
 boardControls()
}

