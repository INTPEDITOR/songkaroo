function quarter(w,x,y){
 for(let n=0;n<w;n++) [x,y]=[100-y,x]
 return [x,y]
}
function road(x){
 let k=x%19,w=Math.floor(x/19)
 let p=k<=4?[42,92-k*4]:k<=10?[41.6-(k-5)*2.64,71.6-(k-5)*2.64]:k<=15?[24-(k-11)*4,58]:[8,58-(k-15)*4]
 return quarter(w,...p)
}
function coord(i,v){
 let w=i>>2
 if(v<0)return quarter(w,32.8+4.2*(i%2),87.5+4.2*(i%4>>1))
 if(v>=76)return quarter(w,50,86.45-4*(v-76))
 return road((w*19+v)%76)
}
function ornaments(){
 let out='<svg class="engraving" aria-hidden="true" viewBox="0 0 100 100"><defs><linearGradient id="rim" x2=".75" y2="1"><stop stop-color="#a5722c"/><stop offset=".35" stop-color="#fff1b8"/><stop offset=".74" stop-color="#ad7c36"/><stop offset="1" stop-color="#fff1bd"/></linearGradient><pattern id="grain" width="18" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 1 Q6 0 12 1T24 1M0 2Q6 1 12 2T24 2M0 4H18" fill="none" stroke="#ac7728" opacity=".085" stroke-width=".14"/></pattern></defs>'
 const edge='M31 1H69L99 31V69L69 99H31L1 69V31Z'
 out+='<path d="'+edge+'" fill="url(#grain)" stroke="#21655c" stroke-width="2"/><path d="'+edge+'" fill="none" stroke="url(#rim)" stroke-width=".68"/>'
 out+='<circle cx="50" cy="50" r="19.1" fill="#15574e" stroke="url(#rim)" stroke-width=".7"/><circle cx="50" cy="50" r="18.4" fill="none" stroke="#fbdea0" stroke-width=".2"/>'
 for(let w=0;w<4;w++){
 let live=ids(g.n).includes(w),c=live?colors[w]:'#e6cc96'
 out+='<g transform="rotate('+w*90+' 50 50)"><circle cx="34.9" cy="89.6" r="5.95" stroke="url(#rim)" stroke-width=".52" fill="#18534d"/><rect x="47.55" y="72.1" width="4.9" height="16.7" rx="2.45" fill="'+c+'" stroke="#796237" stroke-width=".15"/><path d="M46 76V91H41M54 76V91" stroke="#a77937" opacity=".4" stroke-width=".15" fill="none"/><path d="M49 71.55L50 70.35L51 71.55Z" fill="#166357"/>'
 if(!live)out+='<path d="M35 85L36 88.5L39.5 89.6L36 90.7L35 94L34 90.7L30.5 89.6L34 88.5Z" fill="#f7d999"/>'
 out+='<g transform="translate(18 82) rotate(45)">'+(w%2===0?'<rect x="-10" y="-2.5" width="20" height="5" rx="2" fill="#216158" stroke="url(#rim)" stroke-width=".65"/><path d="M-7 0H-2M2 0H7M0 -1.4L1.4 0L0 1.4L-1.4 0Z" stroke="#ffe2a3" stroke-width=".32" fill="#ffe2a3"/>':'<path d="M-10 0H-3M3 0H10M0 -3L2 0L0 3L-2 0Z" stroke="#957333" stroke-width=".4" fill="#237064"/>')+'</g></g>'
 for(let j=1;j<=18;j++){
 let [x,y]=road(j)
 if(j<=4)x+=3.45
 else if(j<=10){x+=2.3;y-=2.3}
 else if(j<=15){[x,y]=quarter(1,54.5,76+(j-11)*4)}
 else x-=3.4
 ;[x,y]=quarter(w,x,y)
 out+='<text x="'+x+'" y="'+(y+.62)+'" text-anchor="middle" fill="#74512d" font-size="1.8" font-weight="700">'+j+'</text>'
 }
 }
 return out+'</svg>'
}

function roadLines(a,start){
 if(!a.d||a.stay||start<0)return ''
 let v=start,lines=''
 for(let t of a.path){
  let linked=v<76&&t<76&&(Math.abs(v-t)===1||Math.abs(v-t)===75)
  if(!linked&&!(v===74&&t===76)&&!(v>=76&&t===v+1&&t<=79))return ''
  let [x,y]=coord(a.i,v),[u,w]=coord(a.i,t)
  lines+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+w+'" stroke-linecap="round"/>'
  v=t
 }
 return lines
}
