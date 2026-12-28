let augMode=false,perkChoice=null
function setAug(v,e){
 augMode=v
 for(let b of e.parentNode.children)b.classList.toggle('on',b===e)
 $('explainMode').textContent=v?'구슬이 도착할 때마다 증강 선택 · 최대 3개':'기본 카드 효과로 플레이합니다'
}
function giftBook(){
 popup('<h2>증강 현황</h2><p>처음 세 번의 안전지대 진입마다 세 후보 중 하나를 선택합니다. 순서는 모두 같으며 다른 사람과 같은 증강을 가질 수 있어요. 선택한 효과는 이번 경기 내내 기본 효과 대신 사용할 수 있습니다.</p>'+ids(g.n).map(i=>'<h3>'+marks[i]+' '+esc(g.names[i])+'</h3>'+g.order.map((tier,j)=>{
 let id=g.picks[i][j];return '<p><b>'+tiers[tier]+' · '+(id==null?'미획득':gifts[id][0])+'</b>'+(id==null?'':'<br>'+gifts[id][1])+'</p>'
 }).join('')).join(''))
}
function giftRow(){
 if(!g.aug)return ''
 return '<button class=giftbar onclick="giftBook()">증강 '+g.picks[g.me].length+'/3　'+g.order.map((x,j)=>'<span class="tier t'+x+'">'+(g.picks[g.me].length>j?'✓ ':'')+tiers[x]+'</span>').join('')+'</button>'
}
function draft(){
 if(g.offer.i!==g.me)return '<div class=waiting>'+esc(g.names[g.offer.i])+' 님이 '+tiers[g.offer.tier]+' 증강을 선택하고 있어요.</div>'
 return '<div class=draft>'+g.offer.choices.map(id=>'<button class="tier t'+g.offer.tier+'" onclick="send(\'augment\','+id+')"><i>✦</i><b>'+gifts[id][0]+'</b><span>'+gifts[id][1]+'</span></button>').join('')+'</div>'
}
function powers(){
 if(sel<0||!g.opts[sel])return ''
 let all=[...new Set(g.opts[sel].map(m=>m.perk??-1))]
 if(all.length<2&&all[0]===-1)return ''
 return '<div class=powers>'+all.map(id=>'<button class="'+(id===perkChoice?'on':'')+'" onclick="perkChoice='+id+';trail=[];redraw()">'+(id<0?'기본':gifts[id][0])+'</button>').join('')+'</div>'
}
function cardEffect(){let m=g.opts[sel]?.find(x=>(x.perk??-1)===perkChoice);return m?.effect??g.hand[sel]}
function powerTitle(){return perkChoice>=0&&perkChoice!==null?gifts[perkChoice][1]:desc[g.hand[sel]][1]}

