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
function displayFace(i,n){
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
function ornaments(){
 let gold='#ecd196'
 let a='<svg aria-hidden="true" class="engraving" viewBox="0 0 1000 1000"><defs><linearGradient id="brass" x2="0.6" y2="1"><stop stop-color="#a96b26"/><stop offset=".32" stop-color="#fff2bc"/><stop offset=".68" stop-color="#ba8436"/><stop offset="1" stop-color="#ffeab6"/></linearGradient></defs><g fill="none" stroke="url(#brass)">'
 for(let [r,w] of [[491,9],[482,2],[420,4],[412,2],[203,2],[186,5]])a+='<circle cx="500" cy="500" r="'+r+'" stroke-width="'+w+'"/>'
 for(let j=0;j<8;j++){
 a+='<g transform="rotate('+j*45+' 500 500)"><path stroke-width="2" d="M450 304Q411 256 460 214 Q420 166 393 108 M550 304Q589 256 540 214 Q580 166 607 108" opacity=".45"/><path fill="'+gold+'" d="M500 302l5 -9 -5 -10 -5 10Z"/>'
 if(j%2){a+='<path stroke-width="3" d="M500 276Q447 255 434 198Q426 139 500 99Q574 139 566 198Q553 255 500 276Z" fill="#073e42" fill-opacity=".58"/><path fill="'+gold+'" d="M500 92l8 11 -8 10 -8 -10Z"/>'}
 a+='</g>'
 }
 for(let j=0;j<4;j++)a+='<g transform="rotate('+j*90+' 500 500)"><path fill="#be8b40" d="M604 67l10 -6 -4 10 -10 5Z"/><path fill="#e5ca83" d="M500 289l-5 10h10Z"/></g>'
 for(let w of ids(g.n))a+='<rect x="470" y="580" width="60" height="210" rx="30" transform="rotate('+w*90+' 500 500) translate(0 136)" stroke-width="3" fill="'+colors[w]+'" fill-opacity=".24"/>'
 return a+'</g></svg>'
}
function board(p,m){
 let h=ornaments()
 for(let j=0;j<64;j++){
 let w=j/16,b=ids(g.n).includes(w)
 h+='<div class="spot '+(b?'base':'')+'" style="'+xy(angle(j,45))+(b?'--c:'+colors[w]:'')+'">'+(b?marks[w]:'')+'</div>'
 }
 for(let w of ids(g.n))for(let j=0;j<4;j++){
 h+='<div class="spot safe" style="'+xy(coord(w*4,64+j))+'--c:'+colors[w]+'">'+(j===3?'✦':'')+'</div><div class="spot nest" style="'+xy(coord(w*4+j,-1))+'"></div>'
 }
 for(let w of ids(g.n))for(let j=0;j<4;j++){
 let i=w*4+j,active=m?.steps.some(a=>a.i===i)
 h+='<div id="b'+i+'" class="ball '+(active?'target':'')+'" style="'+xy(coord(i,p[i]))+'--c:'+colors[w]+'" title="'+names[w]+' '+(j+1)+'번">'+marks[w]+'</div>'
 }
 return h+boardTokens()+'<div class=center><div class="portrait face f'+mood+'"></div><div class="ribbon">'+(g.win!=null?team(g.win)+' 승리':g.offer?'증강 선택':g.request?'효과 선택':g.t===g.me?'내 차례':esc(g.names[g.t])+' 차례')+'</div></div>'
}
function roster(){
 return '<div class="players count'+g.n+'">'+ids(g.n).map(i=>{
 let count=g.p.slice(i*4,i*4+4).filter(v=>v>=64).length
 return '<div class="person '+(g.t===i?'turn':'')+'" style="--c:'+colors[i]+'"><i>'+marks[i]+'</i><div><b>'+esc(g.names[i])+(g.me===i?' (나)':'')+'</b><small>'+team(i)+' · '+count+'/4</small></div></div>'
 }).join('')+'</div>'
}
const rankText=[null,['출발','또는 1·11칸'],['앞으로','2칸'],['앞으로','3칸'],['뒤로','4칸'],['아무 말','5칸 전진'],['앞으로','6칸'],['7칸 이동','나누기 가능'],['앞으로','8칸'],['앞으로','9칸'],['앞으로','10칸'],['다른 말과','자리 교환'],['앞으로','12칸'],['출발 또는','13칸 쓸기']]
function sigil(c){
 let shape=({1:'M32 4L39 23L59 30L39 37L32 57L25 37L5 30L25 23Z',4:'M4 24L25 5V17Q60 15 57 54Q49 32 25 32V44Z',5:'M32 4L40 21L58 22L45 36L49 55L32 46L15 55L19 36L6 22L24 21Z',7:'M9 6H29L22 13L32 25L42 13L35 6H55V26L49 20L38 34V55H26V34L15 20L9 26Z',11:'M5 15H40V6L59 21L40 36V27H5ZM59 47H24V56L5 41L24 26V35H59Z',13:'M4 12L20 27L32 5L44 27L60 12L53 44H11ZM12 49H52V55H12Z'})[c]||'M32 4L59 31L45 31V54H19V31H5Z'
 return '<svg class="sigil" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="37" fill="white" stroke="#c89d55" stroke-dasharray="2 3"/><circle cx="40" cy="40" r="33" fill="var(--pale)" stroke="#cdab65"/><path transform="translate(8 9) scale(1 .99)" d="'+shape+'" fill="currentColor" stroke="white" stroke-width="1.4" stroke-linejoin="round"/><path d="M13 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2ZM64 52l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#d6a24b"/></svg>'
}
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
 let title=g.request?gifts[g.request.id][0]:g.offer?(g.offer.i===g.me?tiers[g.offer.tier]+' 증강 하나 선택':'증강 선택 중'):win?team(g.win)+' 승리!':my?(pass?'버릴 카드 한 장을 골라 주세요':sel<0?'카드를 선택하세요':'선택한 카드'):esc(g.names[g.t])+' 님의 차례'
 const guideHtml=sel>=0?powers()+guide():''
 app.innerHTML='<div class="play '+(first?'enter':'')+'"><div class=tableWrap><div class=board id=board>'+board(g.p,m)+overlay()+'</div></div><section class="panel stack side '+(sel>=0?'picking':'')+'"><div class=tools>'+bar()+'</div>'+roster()+giftRow()+'<div class=speak><b>송민트</b> '+speech+'</div><div class=turnTitle><strong>'+title+'</strong><small>'+(g.request?'효과 선택':g.offer?(g.picks[g.offer.i].length+1)+'/3':win?'경기 종료':my?'내 차례':team(g.t))+'</small></div>'+(g.request?requestPanel():g.offer?draft():win?'<div class=result>'+ (g.me?'호스트가 다시 시작할 수 있어요.':'<button class=primary onclick="send(\'start\')">다시 시작</button>')+'</div>':actionBar()+hand(pass)+guideHtml)+emotes()+'</section></div>'
 paintFace()
}

