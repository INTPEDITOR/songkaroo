function comicClick(e){
 const button=e.target.closest?.('button,input[type=checkbox]')
 if(!button||button.disabled||button.matches('.card,.point,.reactionGrid button,[aria-disabled=true]'))return
 if(button.type==='checkbox'&&!button.checked&&button.getAttribute('onchange')?.startsWith('sound='))return
 unlockFx()
 fx(button.matches('.primary,.join')?'goPop':'tapPop')
}
document.addEventListener('click',comicClick,true)
document.addEventListener('change',e=>{
 if(e.target.matches?.('input[type=checkbox]')&&e.target.getAttribute('onchange')?.startsWith('sound=')&&sound){unlockFx();fx('tapPop')}
})



function revealDealer(){
 const stage=document.querySelector('.poster:not(.artReady)')
 if(!stage)return
 stage.classList.add('artReady')
 const parts=Object.fromEntries([...stage.querySelectorAll('[data-part]')].map(el=>[el.dataset.part,el]))
 const set=(key,value)=>parts[key].setAttribute('transform',value)
 let prev=-1,start=performance.now()
 function tick(now){
  if(!stage.isConnected)return
  const low=document.body.classList.contains('low')||matchMedia('(prefers-reduced-motion: reduce)').matches
  const frame=low?0:Math.floor((now-start)*24/1000)%96
  if(frame!==prev){
   prev=frame
   const t=Math.max(0,Math.min(1,(frame-21)/30)),arc=4*t*(1-t),wave=Math.sin(frame*Math.PI/48)
   const pulse=(n,w)=>Math.exp(-(((frame-n)/w)**2))
   const lift=6*pulse(17,3)-6*pulse(24,4)+6*pulse(53,3)
   const angle=lift*Math.PI/180
   set('arm','rotate('+lift+' 541 597)')
   set('ball','translate('+(541+99*Math.cos(angle)+250*Math.sin(angle)+14*Math.sin(2*Math.PI*t))+' '+(597+99*Math.sin(angle)-250*Math.cos(angle)-206*arc)+')')
   parts.shadow.setAttribute('opacity',.28*(1-arc))
   set('head','rotate('+(wave-4*arc)+' 386 395)')
   set('fan','rotate('+(-3*arc+wave*1.3)+' 193 588)')
   set('left','rotate('+(3*wave+8*pulse(43,10))+' 0 0)')
   set('right','rotate('+(-2*wave+7*pulse(42,10))+' 0 0)')
   const close=Math.max(0,Math.min(1,(6-Math.abs(frame-36))/3))
   set('eyes','translate(0 '+(211*close)+') scale(1 '+(1-close)+')')
   parts.lashes.setAttribute('opacity',close===1?1:0)
   parts.smile.setAttribute('d','M346 306Q368 '+(326-17*arc)+' 391 304Q370 '+(324+39*arc)+' 346 306Z')
  }
  requestAnimationFrame(tick)
 }
 tick(start)
}
function earnedCards(i){
 if(!g.aug||!g.picks?.[i]?.length)return ''
 return '<aside class="earned">'+[...new Set([...g.picks[i],...g.effects[i]])].map(id=>{
 const label=tiers[Math.floor(id/20)]+' · '+gifts[id][0]+(g.effects[i].includes(id)?'':' (일시 정지)')
 return '<button type="button" data-earned="'+id+'" class="token rank'+Math.floor(id/20)+'" aria-label="'+esc(label+' '+gifts[id][1])+'">'+icon(id)+'</button>'
 }).join('')+'</aside>'
}
let tipOwner
function hideEarned(){document.getElementById('giftTip')?.remove();tipOwner=null}
function showEarned(el){
 if(!el||tipOwner===el)return
 hideEarned()
 const tip=document.createElement('div'),id=Number(el.dataset.earned)
 tipOwner=el;tip.id='giftTip';tip.role='tooltip'
 tip.innerHTML='<strong>'+esc(el.getAttribute('aria-label').slice(0,-gifts[id][1].length))+'</strong>'+esc(gifts[id][1])
 document.body.append(tip)
 const r=el.getBoundingClientRect()
 tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,r.left+r.width/2-tip.offsetWidth/2))+'px'
 tip.style.top=(r.top>tip.offsetHeight+10?r.top-tip.offsetHeight-7:r.bottom+7)+'px'
}
for(const type of ['focusin','pointerover','click'])document.addEventListener(type,e=>showEarned(e.target.closest?.('[data-earned]')))
document.addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&tipOwner?.contains(e.target)&&!tipOwner.contains(e.relatedTarget))hideEarned()})
document.addEventListener('focusout',e=>{if(tipOwner===e.target)hideEarned()})
document.addEventListener('pointerdown',e=>{if(!tipOwner?.contains(e.target))hideEarned()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideEarned()})
window.addEventListener('resize',hideEarned)
window.addEventListener('scroll',hideEarned,true)
new MutationObserver(()=>{if(tipOwner&&!tipOwner.isConnected)hideEarned();revealDealer()}).observe(document.body,{childList:true,subtree:true})
revealDealer()

function discardHand(markup,hint){
 const end=markup.lastIndexOf('</div>')
 return end<0?markup:markup.slice(0,end)+hint+markup.slice(end)
}
