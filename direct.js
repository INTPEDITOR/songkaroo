let careful=localStorage.confirmMoves==='yes'
function quickHint(s){
 const left=cardEffect()===7&&s.z>=2&&!s.final?' · 남은 '+(7-s.f.m.steps[0].d)+'칸':''
 if(s.final)return s.final.steps.length?(s.final.hits.length?s.final.hits.length+'개 잡기 · ':'')+'이동 확인':'카드 버리기'
 if(s.swap)return s.z?'교환할 구슬을 누르세요':'내 구슬을 누르세요'
 if(!s.ball)return '빛나는 도착 칸을 누르세요'+left
 if(s.z)return '두 번째 구슬을 누르세요'+left
 return '빛나는 구슬을 누르세요'
}
function burnTen(){
 if(busy||sel<0||g.me!==g.t||trail.length)return
 const b=g.opts[sel]?.findIndex(m=>m.burn!=null)
 if(b>=0){index=b;send('play')}
}
function guide(){
 if(g.me!==g.t||sel<0)return ''
 let s=stage()
 const target=g.opts[sel]?.find(m=>m.burn!=null)?.burn
 if(target!=null&&!trail.length){
 return '<div class="guide ten"><b>'+(s.items.length?'전진하려면 빛나는 구슬을 누르세요':'현재 전진할 수 없어요')+'</b><div class=row><button class=on onclick="burnTen()">'+esc(g.names[target])+' 카드 1장 버리게 하기</button><button onclick="cancelPick()">취소</button></div><small>다음 사람이 직접 한 장을 버리고 차례를 마쳐요.</small></div>'
 }
 if(!s.f)return ''
 return '<div class="guide tapguide"><div aria-live=polite><b>'+quickHint(s)+'</b></div><div class=row>'+(s.z?'<button onclick="backStep()">이전</button>':'')+'<button onclick="cancelPick()">취소</button>'+(s.final?'<button class=on onclick="confirmMove()">'+(s.final.steps.length?'확정':'버리기')+'</button>':'')+'</div></div>'
}
function backStep(){
 if(busy)return
 trail.pop()
 if(trail.length%2&&!stage().swap&&stage().items.length===1)trail.pop()
 redraw()
}
let movingFocus=false
function redraw(){
 movingFocus=true
 render()
 document.querySelector('.guide .on,.point,.card.selected,.card')?.focus({preventScroll:true})
 movingFocus=false
}
function selectStep(v){
 if(busy||sel<0||g.me!==g.t||!stage().items.some(x=>x.v===v))return
 trail.push(v)
 let s=stage()
 if(!s.final&&!s.ball&&s.items.length===1){
  trail.push(s.items[0].v)
  s=stage()
 }
 if(s.final&&!careful)return confirmMove()
 fx('pick');redraw()
}
function boardControls(){
 if(sel<0||!g.p)return
 const board=$('board'),s=stage()
 if(!board||!s.f)return
 const pts=Array.from(board.querySelectorAll('.point'))
 pts.forEach((el,j)=>{
  const item=s.items[j]
  el.tabIndex=0
  if(s.ball){
   const b=$('b'+item.i)
   b?.classList.add('available')
   el.style.setProperty('--tint',colors[item.i>>2])
   const matches=(g.opts[sel]||[]).filter(m=>(m.perk??-1)===perkChoice&&m.steps[s.z>>1]?.i===item.i&&(!s.z||s.swap||m.steps[0].i===trail[0]&&m.steps[0].path.at(-1)===trail[1]))
   const a=matches[0]?.steps[s.z>>1]
   if(!s.swap&&a&&matches.every(m=>m.steps[s.z>>1].path.at(-1)===a.path.at(-1))){
    el.setAttribute('aria-label',item.label+' · '+(a.stay?'정지':!a.d?'출발':a.d+'칸'))
    const preview=()=>{
     board.querySelector('.hoverPath')?.remove()
     let points=[g.p[a.i],...a.path].map(v=>coord(a.i,v).join(',')).join(' ')
     board.insertAdjacentHTML('beforeend','<svg class="hoverPath" viewBox="0 0 100 100"><polyline points="'+points+'" fill="none" stroke="#ffdd82" stroke-dasharray="1 .65" stroke-width=".7"/><circle cx="'+coord(a.i,a.path.at(-1))[0]+'" cy="'+coord(a.i,a.path.at(-1))[1]+'" r="1.85" stroke="#fff" stroke-width=".35" fill="#ffae32"/></svg>')
    }
    el.onpointermove=e=>{if(e.pointerType!=='touch'&&!board.querySelector('.hoverPath'))preview()}
    el.onfocus=()=>{if(!movingFocus&&el.matches(':focus-visible'))preview()}
    el.onmouseleave=el.onblur=()=>board.querySelector('.hoverPath')?.remove()
   }
   }else {
   el.textContent=item.a.stay?'●':item.a.d===0?'★':item.a.d
   const showRoute=()=>{
    board.querySelector('.hoverPath')?.remove()
    let points=[g.p[item.i],...item.a.path].map(v=>coord(item.i,v).join(',')).join(' ')
    board.insertAdjacentHTML('beforeend','<svg class="hoverPath" viewBox="0 0 100 100"><polyline points="'+points+'" fill="none" stroke="#ffdd82" stroke-dasharray="1 .65" stroke-width=".7"/></svg>')
   }
   el.onpointermove=e=>{if(e.pointerType!=='touch'&&!board.querySelector('.hoverPath'))showRoute()}
   el.onfocus=()=>{if(!movingFocus&&el.matches(':focus-visible'))showRoute()}
   el.onmouseleave=el.onblur=()=>board.querySelector('.hoverPath')?.remove()
  }
 })
 // Resolve enlarged touch areas by distance, including adjacent marbles and split endpoints.
 board.addEventListener('click',e=>{
  if(!e.detail||busy||!pts.length)return
  let nearest,dist=Infinity
  for(let el of pts){
   let r=el.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
   if(d<dist){dist=d;nearest=el}
  }
  if(dist<=Math.max(22,board.clientWidth*.025)){
   e.preventDefault();e.stopImmediatePropagation()
   selectStep(s.items[pts.indexOf(nearest)].v)
  }
 },true)
}
function cancelPick(){if(busy)return;sel=-1;trail=[];redraw()}
function confirmMove(){if(busy)return;let s=stage();if(s.final){index=s.f.b;send('play')}}
