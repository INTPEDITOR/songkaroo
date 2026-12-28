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



const mintFull=new Image()
mintFull.src='mint-fine.png'
const mintReady=mintFull.decode().then(()=>true,()=>false)
function fitScreen(){
 const scene=document.querySelector('.lobby.enter,.lobby.room,.game .play')
 if(!scene)return
 const target=scene.querySelector(':scope > .panel')||scene
 const home=scene.matches('.lobby.enter')
 if(home){
  const hero=scene.querySelector('.sprite img')
  if(hero&&!hero.dataset.loading){
   hero.dataset.loading='1'
   mintReady.then(ok=>{if(ok&&hero.isConnected)hero.src=mintFull.src})
  }
 }
 const room=scene.classList.contains('room')
 const narrow=home&&matchMedia('(max-width:820px),(max-aspect-ratio:1/1)').matches
 const available=innerHeight-(home?2*scene.querySelector('.mintSign').offsetHeight:0)-(home?(narrow?Math.min(innerHeight*.335,innerWidth*.68):32):room?30:5)
 let height=target.offsetHeight
 if(!room&&!home&&!target.querySelector('.side.special')){
  const board=target.querySelector('.arena'),hand=target.querySelector('.cards')
  if(board&&hand){
   const css=getComputedStyle(board)
   height=board.offsetHeight+parseFloat(css.marginTop)+parseFloat(css.marginBottom)+hand.offsetHeight+parseFloat(getComputedStyle(target).paddingTop)+14
   if(innerWidth<=900)height+=110
  }
 }
 const ratio=Math.min(1,available/Math.max(1,height),innerWidth/Math.max(1,target.offsetWidth))
 const zoom=String(Math.max(.25,Math.floor(ratio*1000)/1000))
 if(!room&&!home){target.style.setProperty('--stageScale',zoom);return} if(target.style.zoom!==zoom)target.style.zoom=zoom; if(home)scene.style.setProperty('--panelW',target.getBoundingClientRect().width+'px');if(home)scene.style.setProperty('--menuH',target.getBoundingClientRect().height+'px')
}
let fitFrame
function scheduleFit(){cancelAnimationFrame(fitFrame);fitFrame=requestAnimationFrame(fitScreen)}
const layoutWatch=new ResizeObserver(scheduleFit)
let watched
function watchLayout(){const el=document.querySelector('.lobby .panel,.game .play');if(el!==watched){layoutWatch.disconnect();if(el)layoutWatch.observe(el);watched=el}scheduleFit()}
window.addEventListener('resize',scheduleFit)
document.addEventListener('load',scheduleFit,true)
document.fonts.addEventListener('loadingdone',scheduleFit)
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
new MutationObserver(()=>{if(tipOwner&&!tipOwner.isConnected)hideEarned();watchLayout()}).observe(document.body,{childList:true,subtree:true})
scheduleFit()

function discardHand(markup,hint){
 const end=markup.lastIndexOf('</div>')
 return end<0?markup:markup.slice(0,end)+hint+markup.slice(end)
}

function handActions(html){
 return html?'<section class="handActions">'+html+'</section>':''
}

function dockTurnNotice(){separateDraft();
 const side=document.querySelector('.play .side:not(.special)')
 const cards=side?.querySelector('.cards')
 const title=side?.querySelector(':scope > .turnTitle')
 if(!cards||!title)return
 if(!title.textContent.trim()||cards.querySelector('.discard')){title.remove();return}
 let dock=cards.querySelector('.handActions')
 if(!dock){dock=document.createElement('section');dock.className='handActions';cards.append(dock)}
 dock.prepend(title)
}

function separateDraft(){
 const panel=document.querySelector('.side.special')
 if(!panel)return
 panel.classList.add('draftOnly')
 panel.querySelector('.reactions')?.remove()
 panel.querySelector('.buffline')?.remove()
 const tools=panel.querySelector('.tools')
 const result=panel.querySelector('.result')
 if(result){
  const actions=document.createElement('div')
  actions.className='resultActions'
  const restart=result.querySelector('button.primary')||document.createElement('button')
  restart.className='primary'
  restart.textContent='다시 시작'
  restart.disabled=g.me!==0
  if(restart.disabled)restart.title='방장만 다시 시작할 수 있어요'
  const leaveButton=tools.querySelector('button[onclick="leave()"]')
  actions.append(restart,leaveButton)
  tools.remove()
  result.append(actions)
  panel.classList.remove('draftOnly')
  panel.classList.add('resultOnly')
  return
 }
 if(tools){
  const bar=document.createElement('aside')
  bar.className='side draftControls'
  bar.append(tools)
  panel.before(bar)
 }
}
