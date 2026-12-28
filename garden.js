// Mint Garden • original 32-bar miniature, 92 bpm
let gardenStarted=false
const garden = {
 enabled:localStorage.gardenMusic!=='off',
 volume:Math.max(0,Math.min(1,Number(localStorage.musicVol??.32)||0)),
 bar:0, next:0, bus:null, timer:null
}
function gardenVolume(v){
 garden.volume=Number(v)
 localStorage.musicVol=v
 if(garden.bus)garden.bus.gain.setTargetAtTime(garden.volume,ctx.currentTime,.04)
}
function gardenSync(){
 if(!gardenStarted||!sound||!garden.enabled||document.hidden){
  clearInterval(garden.timer);garden.timer=null
  if(garden.bus){
   let old=garden.bus;garden.bus=null
   old.gain.setTargetAtTime(0,ctx.currentTime,.018)
   setTimeout(()=>old.disconnect(),130)
  }
  return
 }
 unlockFx()
 if(!ctx||garden.timer!=null)return
 garden.bus=ctx.createGain()
 garden.bus.gain.value=garden.volume
 garden.bus.connect(ctx.destination)
 garden.next=ctx.currentTime+.055
 gardenTick()
 garden.timer=setInterval(gardenTick,125)
}
function gardenTick(){
 if(!garden.bus||ctx.state!=='running')return
 if(garden.next<ctx.currentTime)garden.next=ctx.currentTime+.03
 if(garden.next>ctx.currentTime+.45)return
 const beat=60/92,t=garden.next,j=garden.bar
 const voicings=[[41,57,60,64,67],[40,55,60,64,69],[38,53,57,60,64],[43,55,59,62,69],[36,52,55,59,62],[45,55,60,64,71],[46,53,57,62,65],[43,53,57,60,62]]
 const harmony=[0,1,2,3,4,5,2,7,0,1,6,0,2,3,4,4,5,1,0,4,6,0,2,7,0,1,2,3,5,7,4,4]
 const notes=[[72,76,79,81],[79,76,74],[69,72,76,74],[71,69],[67,71,74,76],[72,71,69],[65,69,72,76],[74],[76,79,84],[83,79,76],[77,81,74],[72,69],[69,74,77,76],[74,71,67],[72,76],[79],[81,84,83,79],[76,74,71],[69,72,79],[76],[77,74,69],[72,76,81],[79,77,74,69],[71,74],[72,76,81],[79,74,76],[77,76,72,69],[71,74],[76,79,72],[74,71,69],[67,71,72],[]]
 const chord=voicings[harmony[j]]
 function key(n,offset,dur,amp,kind){
  let at=t+offset*beat,hz=440*2**((n-69)/12)
  const mix=kind===0?[1,.22,.04]:kind===1?[1,.12,.035]:[1,.21,.08,.026]
  mix.forEach((part,i)=>{
   const osc=ctx.createOscillator(),gain=ctx.createGain()
   osc.frequency.value=hz*(i+1)*(1+.0005*i*i)
   let end=at+dur*beat/(1+i*.4)
   gain.gain.setValueAtTime(.00001,at)
   gain.gain.exponentialRampToValueAtTime(amp*part,at+(kind===1?.035:.009))
   gain.gain.exponentialRampToValueAtTime(.00001,end)
   osc.connect(gain).connect(garden.bus);osc.start(at);osc.stop(end+.01)
  })
 }
 key(chord[0],0,3.6,.23,0)
 if(j%4!==3)key(chord[0]+12,2.5,1.5,.09,0)
 let order=j%2?[2,1,4,3]:[1,3,2,4]
 order.forEach((index,i)=>key(chord[index],[.04,.54,1.5,2.54][i],3,.095,1))
 notes[j].forEach((n,i)=>{
  let pos=(j%3?[.5,1.25,2,3.5]:[0,1,1.5,2.5])[i]
  key(n,pos,2.65,.134,2);key(n,pos+.375,1.75,.019,1)
 })
 garden.next+=4*beat;garden.bar=(j+1)%32
}
function gardenGesture(){
 gardenStarted=true
 if(garden.timer==null||ctx?.state==='suspended')gardenSync()
}
for(let event of ['click','keydown'])document.addEventListener(event,gardenGesture,true)
document.addEventListener('visibilitychange',gardenSync)
window.addEventListener('pagehide',()=>{if(garden.timer!=null){clearInterval(garden.timer);garden.timer=null}})
window.addEventListener('pageshow',e=>{if(e.persisted)gardenSync()})
function settings(){
 popup('<h2>환경 설정</h2><div class="mix">'+
 '<label>전체 소리<input type=checkbox '+(sound?'checked':'')+' onchange="sound=this.checked;localStorage.sound=sound?\'on\':\'off\';gardenSync()"></label>'+
 '<label>효과음 음량<input type=range min=0 max=1 step=.01 value="'+levelFx('fxVol')+'" oninput="localStorage.fxVol=this.value" onchange="fx(\'pick\')"></label>'+
 '<label>배경음악 · 민트 정원<input type=checkbox '+(garden.enabled?'checked':'')+' onchange="garden.enabled=this.checked;localStorage.gardenMusic=this.checked?\'on\':\'off\';gardenSync()"></label>'+
 '<label>음악 음량<input type=range min=0 max=1 step=.01 value="'+garden.volume+'" oninput="gardenVolume(this.value)"></label>'+
 '<label>이동 전 확인<input type=checkbox '+(careful?'checked':'')+' onchange="careful=this.checked;localStorage.confirmMoves=careful?\'yes\':\'no\'"></label>'+
 '<label>움직임 줄이기<input type=checkbox '+(low?'checked':'')+' onchange="low=this.checked;localStorage.low=low?\'yes\':\'no\';document.body.classList.toggle(\'low\',low)"></label></div>')
}
let ctx
function say(k){fx(k)}
