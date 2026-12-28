let augMode=false,perkChoice=null
function setAug(v,e){
 augMode=v
 for(let b of e.parentNode.children)b.classList.toggle('on',b===e)
 $('explainMode').textContent=v?'구슬이 도착할 때마다 증강 선택 · 최대 3개':'기본 카드 효과로 플레이합니다'
}
function powerBadge(id){
 return '<span class="tier t'+Math.floor(id/20)+'">'+icon(id)+['S','G','P'][Math.floor(id/20)]+String(id%20+1).padStart(2,'0')+' '+gifts[id][0]+'</span>'
}
function giftBook(){
 popup('<h2>증강 현황</h2><p>처음 세 번의 안전지대 진입마다 한 개를 선택합니다. 다른 사람과 같은 증강을 가져도 됩니다. 라운드는 모두의 손패가 소진될 때 끝납니다.</p><p>✦ 소모품과 직접 사용하는 능력은 내 차례의 증강 사용에서 선택하세요. 트랙 번호는 아래 민트 출발점이 1번이고 시계 방향입니다.</p>'+ids(g.n).map(i=>'<h3>'+marks[i]+' '+esc(g.names[i])+'</h3>'+g.order.map((tier,j)=>{
 let id=g.picks[i][j];return '<p>'+(id==null?tiers[tier]+' · 미획득':powerBadge(id)+(g.effects[i].includes(id)?'':' · 일시 정지')+'<br>'+gifts[id][1])+'</p>'
 }).join('')+g.effects[i].filter(x=>!g.picks[i].includes(x)).map(x=>'<p>'+powerBadge(x)+'<br>'+gifts[x][1]+'</p>').join('')).join('')+'<h3>최근 효과</h3>'+g.events.map(esc).join('<br>')+'<h3>표식</h3>✹ 지뢰 · ◉ 차원문 · ♧ 청사과 · ☁ 유령 · ◇ 보호 · ♛ 왕 · ∞ 연결 · − 감속')
}
function giftRow(){
 if(!g.aug)return ''
 return '<button class=giftbar onclick="giftBook()">'+g.level+'라운드　증강 '+g.picks[g.me].length+'/3 '+g.order.map((x,j)=>'<span class="tier t'+x+'">'+(g.picks[g.me].length>j?icon(g.picks[g.me][j]):'')+tiers[x]+'</span>').join('')+'</button>'+((g.flags.length||g.events.length)?'<div class="buffline" role=status>'+g.flags.map(x=>'<span>'+esc(x)+'</span>').join('')+'<small>'+esc(g.events[0]||'')+'</small></div>':'')
}
function draft(){
 if(g.offer.i!==g.me)return '<div class=waiting>'+esc(g.names[g.offer.i])+' 님이 '+tiers[g.offer.tier]+' 증강을 선택하고 있어요.</div>'
 return '<div class=draft><div class="dealer face f2"></div>'+g.offer.choices.map(id=>'<button class="tier t'+g.offer.tier+'" onclick="send(\'augment\','+id+')"><i>'+icon(id)+'</i><b>'+gifts[id][0]+'</b><span>'+gifts[id][1]+'</span></button>').join('')+'</div>'
}
function requestPanel(){
 let r=g.request
 if(r.i!==g.me)return '<div class=waiting>'+esc(g.names[r.i])+' 님이 '+gifts[r.id][0]+' 효과를 선택하고 있어요.</div>'
 return '<div class="pending"><b>'+r.title+'</b><div class=pickgrid>'+r.opts.map((o,j)=>'<button onclick="send(\'respond\','+j+')">'+esc(o)+'</button>').join('')+'</div></div>'
}
function actionBar(){
 if(!g.aug||!g.available?.length||g.request||g.offer||sel>=0)return ''
 let keys=[...new Set(g.available.map(([key])=>key))]
 return '<div class=abilities><small>증강 사용</small>'+keys.map(k=>'<button class="tier t'+Math.floor(k/20)+'" onclick="skillMenu('+k+')">'+icon(k)+gifts[k][0]+'</button>').join('')+'</div>'
}
function skillMenu(id){
 if(busy)return
 let choices=g.available.flatMap(([key,label],k)=>key===id?['<button onclick="cast('+k+','+g.v+')">'+esc(label)+'</button>']:[])
 popup('<h2>'+gifts[id][0]+'</h2><p>'+gifts[id][1]+'</p>'+(id===36?'<small>'+itemNames.map((x,i)=>x+' · '+itemHelp[i]).join('<br>')+'</small>':'')+([23,30,32,36].includes(id)?'<p>트랙 1번은 아래, 17번은 왼쪽, 33번은 위, 49번은 오른쪽입니다.</p>':'')+'<div class=pickgrid>'+choices.join('')+'</div>')
}
function cast(k,v){modal.close();if(g?.v!==v)return notice('턴이 변경되었습니다');send('skill',k)}
function boardTokens(){
 if(!g.aug)return ''
 let symbols={mine:'✹',gate:'◉',apple:'♧',ghost:'☁',fake:'●',decoy:'●',trap:'✹'}
 return g.tokens.map(([x,kind,i])=>'<span class="token '+kind+'" style="'+xy(angle(x,45))+'--c:'+colors[i]+'">'+symbols[kind]+'</span>').join('')+g.buffs.map(([j,symbol])=>'<span class="token buff" style="'+xy(coord(j,g.p[j]))+'">'+symbol+'</span>').join('')+[0,8,16,24,32,40,48,56].map(x=>'<span class=tick style="'+xy(angle(x,40.9))+'">'+(x+1)+'</span>').join('')
}
function powers(){
 if(sel<0||!g.opts[sel])return ''
 let all=[...new Set(g.opts[sel].map(m=>m.perk??-1))]
 if(all.length<2&&all[0]===-1)return ''
 return '<div class=powers>'+all.map(id=>'<button class="'+(id===perkChoice?'on':'')+'" onclick="perkChoice='+id+';trail=[];redraw()">'+(id<0?'기본':gifts[id][0])+'</button>').join('')+'</div>'
}
function cardEffect(){return g.hand[sel]}
function powerTitle(){return perkChoice>=0&&perkChoice!==null?gifts[perkChoice][0]:desc[g.hand[sel]][1]}

