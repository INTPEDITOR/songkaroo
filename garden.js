const defaultMusic=''
let gardenStarted=false
const garden={enabled:localStorage.gardenMusic!=='off',volume:Math.max(0,Math.min(1,Number(localStorage.musicVol??.32)||0)),track:null}
function gardenVolume(v){
 garden.volume=Number(v);localStorage.musicVol=v
 if(garden.track)garden.track.volume=garden.volume
}
function gardenSync(){
 if(!garden.track&&defaultMusic&&gardenStarted&&sound&&garden.enabled&&!document.hidden){
  const music=new Audio(defaultMusic)
  music.loop=true
  music.volume=garden.volume
  garden.track=music
 }
 const t=garden.track
 if(!t)return
 if(!gardenStarted||!sound||!garden.enabled||document.hidden){t.pause();return}
 if(t.paused)t.play().catch(e=>{if(e.name==='NotSupportedError')notice('재생할 수 없는 음원입니다')})
}
function loadSong(file){
 if(!file)return
 if(garden.track){garden.track.pause();if(garden.track.src.startsWith('blob:'))URL.revokeObjectURL(garden.track.src)}
 let t=garden.track=new Audio(URL.createObjectURL(file))
 t.loop=true;t.volume=garden.volume
 gardenStarted=true;garden.enabled=true;localStorage.gardenMusic='on'
 gardenSync();settings()
}
function gardenGesture(){gardenStarted=true;gardenSync()}
for(let event of ['click','keydown'])document.addEventListener(event,gardenGesture,true)
document.addEventListener('visibilitychange',gardenSync)
window.addEventListener('pagehide',()=>garden.track?.pause())
window.addEventListener('pageshow',gardenSync)

function settings(){
 popup('<h2>환경 설정</h2><div class="mix">'+
 '<label>전체 소리<input type=checkbox '+(sound?'checked':'')+' onchange="sound=this.checked;localStorage.sound=sound?\'on\':\'off\';gardenSync()"></label>'+
 '<label>효과음 음량<input type=range min=0 max=1 step=.01 value="'+levelFx('fxVol')+'" oninput="localStorage.fxVol=this.value" onchange="fx(\'pick\')"></label>'+
 '<label>배경음악<input type=checkbox '+(garden.enabled?'checked':'')+' onchange="garden.enabled=this.checked;localStorage.gardenMusic=this.checked?\'on\':\'off\';gardenSync()"></label>'+
 '<button type=button onclick="document.getElementById(&quot;bgmFile&quot;).click()">'+(garden.track?'음원 교체':'음원 선택')+'</button><input hidden id=bgmFile type=file accept="audio/*" onchange="loadSong(this.files[0])">'+
 '<label>음악 음량<input type=range min=0 max=1 step=.01 value="'+garden.volume+'" oninput="gardenVolume(this.value)"></label>'+
 '<label>이동 전 확인<input type=checkbox '+(careful?'checked':'')+' onchange="careful=this.checked;localStorage.confirmMoves=careful?\'yes\':\'no\'"></label>'+
 '<label>움직임 줄이기<input type=checkbox '+(low?'checked':'')+' onchange="low=this.checked;localStorage.low=low?\'yes\':\'no\';document.body.classList.toggle(\'low\',low)"></label></div>')
}
let ctx
function say(k){fx(k)}
