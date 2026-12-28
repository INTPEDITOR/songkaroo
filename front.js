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

