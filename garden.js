function settings(){
 popup('<h2>환경 설정</h2><div class="mix">'+
 '<label>전체 소리<input type=checkbox '+(sound?'checked':'')+' onchange="sound=this.checked;localStorage.sound=sound?\'on\':\'off\'"></label>'+
 '<label>효과음 음량<input type=range min=0 max=1 step=.01 value="'+levelFx('fxVol')+'" oninput="localStorage.fxVol=this.value" onchange="fx(\'pick\')"></label>'+
 '<label>이동 전 확인<input type=checkbox '+(careful?'checked':'')+' onchange="careful=this.checked;localStorage.confirmMoves=careful?\'yes\':\'no\'"></label>'+
 '<label>움직임 줄이기<input type=checkbox '+(low?'checked':'')+' onchange="low=this.checked;localStorage.low=low?\'yes\':\'no\';document.body.classList.toggle(\'low\',low)"></label></div>')
}
let ctx
function say(k){fx(k)}
