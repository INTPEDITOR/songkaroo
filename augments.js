const tiers=['실버','골드','프리즘']
const gifts=[
['보험 들어놨지','처음 잡히면 빈 출발점으로 귀환합니다.'],
['너 패 좀 보자','라운드마다 상대 한 명의 무작위 카드 두 장을 봅니다.'],
['손은 눈보다 빠르다','라운드마다 카드 한 장을 다시 뽑습니다.'],
['겁쟁이','상대가 뒤 3칸 안에 멈추면 2칸 도망갑니다. 라운드당 한 번.'],
['뽀찌','다른 사람이 상대를 잡을 때마다 내 말 하나가 1칸 전진합니다.'],
['선착순입니다','라운드 첫 포획에 성공하면 한 장 뽑습니다.'],
['앙심','나를 마지막으로 잡은 상대를 잡으면 추가 행동을 얻습니다.'],
['쫄보의 생존법','잡히면 다음 내 턴까지 나머지 말을 보호합니다. 라운드당 한 번.'],
['고무줄','트랙에서 가장 뒤처진 내 말을 2칸 더 움직일 수 있습니다.'],
['불쌍한 사람','강제 버리기마다 행운 1개를 받습니다. 2개로 무료 출발합니다.'],
['미행','상대 바로 뒤에 멈추면 상대의 다음 이동을 최대 3칸 따라갑니다.'],
['주머니 속 비상금','라운드마다 카드 한 장을 보관해 다음 패로 넘길 수 있습니다.'],
['착한 사람 증후군','3턴 연속 상대를 잡지 않으면 내 말 하나를 4칸 전진시킵니다.'],
['멈춰!','상대가 내 말을 넘으면 그 말의 다음 이동 거리를 2칸 줄입니다.'],
['사과 한입','매 라운드 전용 청사과를 지나가면 카드 한 장을 뽑습니다.'],
['기분파','매 라운드 추가 2칸 이동, 카드 교체, 보호막 중 하나를 받습니다.'],
['수상한 주머니','라운드마다 비밀 카드 한 장을 받고 손패 한 장과 교체할 수 있습니다.'],
['안전거리 확보','상대 출발점 앞 5칸 안에 있을 때 상대가 출발하면 3칸 도망갑니다.'],
['단골손님','두 번 잡힐 때마다 대기 중인 말을 무료 출발시킵니다.'],
['마지막은 화려하게','마지막 패로 잡으면 다음 라운드에 카드 한 장을 더 받습니다.'],
['물귀신','나를 잡은 말도 귀환합니다. 라운드당 한 번.'],
['무임승차','지정한 상대가 전진하면 내 말이 절반만큼 따라갑니다. 총 3회.'],
['타짜','상대의 패를 보고 내 카드와 한 장씩 교환합니다. 총 2회.'],
['지뢰밭','지나온 칸에 지뢰를 놓습니다. 상대가 멈추면 귀환합니다. 라운드당 1개, 최대 2개.'],
['긴급 탈출','잡히기 전에 다른 내 트랙 말과 바꿔 대신 희생시킵니다. 총 2회.'],
['사냥 개시','잡으면 한 장 더 쓸 수 있습니다. 추가 행동으로 재발동하지 않습니다.'],
['민트의 저주','상대의 다음 일반 전진 카드가 후진으로 변합니다. 총 2회.'],
['무적의 방패','출발한 말은 다음 내 턴까지 잡히지 않습니다.'],
['도박사의 운명','매 라운드 시작에 손패 전체를 다시 뽑을 수 있습니다.'],
['통행료 내세요','상대가 내 말을 넘을 때마다 통행료 +1, 최대 5. 내 턴 한 번 1개로 2칸, 2개로 카드 교체, 3개로 출발.'],
['미끼 투척','가짜 말을 잡은 상대는 6칸 후진합니다. 라운드당 한 번.'],
['현상수배','표적을 아군이 잡으면 팀원마다 1장, 개인전은 2장을 뽑습니다.'],
['차원문','10칸 간격 포탈을 설치합니다. 멈추면 반대쪽으로 이동할 수 있습니다. 3회.'],
['한 놈만 팬다','지정한 상대를 잡을 때마다 내 말 하나를 5칸 전진시킵니다.'],
['꼬리 자르기','잡힐 때 귀환 대신 8칸 후진할 수 있습니다. 라운드당 한 번.'],
['강제 합승','상대 바로 앞에 멈추면 연결합니다. 다음 이동에 함께 움직입니다.'],
['민트의 암시장','매 라운드 세 소모품 중 하나를 얻습니다. 최대 2개 보관, 내 턴 한 번 사용.'],
['복제 카드','라운드 첫 사용 카드를 한 장 복제합니다. 복사본은 다시 복제되지 않습니다.'],
['위치 추적기','표적으로 지정한 상대 말이 5칸 안에 오면 위치를 바꿀 수 있습니다. 총 3회.'],
['죽을수록 강해진다','잡힐 때마다 추가 이동 거리 +1. 최대 4칸, 사용 여부 선택.'],
['시간을 달리는 민트','직전 상대 행동을 되돌립니다. 사용 카드는 소모되고 도착·증강 획득은 제외됩니다. 총 2회.'],
['그건 제 잔상입니다만?','잡히면 공격한 말의 직전 위치로 이동합니다. 총 3회.'],
['묻고 더블로 가!','일반 이동 전 도박을 선택합니다. 절반 확률로 3배 이동, 실패하면 카드만 소모합니다.'],
['꼭두각시','카드 사용 전 상대 트랙 말을 앞뒤 1~6칸 움직입니다. 총 3회.'],
['무한동력','잡으면 한 장을 뽑고 한 번 더 행동합니다. 한 턴 최대 3회.'],
['블랙홀','내 말을 중심으로 앞뒤 4칸의 보호되지 않은 말을 귀환시킵니다. 총 1회.'],
['내가 왜 거기서 나와?','상대 출발 직후 그 뒤에 내 대기 말을 등장시킬 수 있습니다. 총 2회.'],
['도플갱어','다른 플레이어의 증강 하나를 복사합니다. 도플갱어는 제외됩니다.'],
['죽은 자의 군단','잡힌 자리에 유령을 남깁니다. 통과한 상대는 귀환합니다. 최대 2개.'],
['불공평한 계약','일반 전진 거리는 두 배지만 직접 상대를 잡을 수 없습니다.'],
['왕좌의 게임','왕은 잡히지 않습니다. 다른 내 말이 잡히면 왕도 귀환합니다. 마지막 말은 지정 불가.'],
['판 엎어!','보호되지 않은 트랙 말의 위치를 섞습니다. 게임당 한 번.'],
['민트의 축복','매 라운드 손패 한 장을 원하는 카드로 바꿉니다.'],
['세이브 & 로드','턴 시작 시 내 말 위치를 저장하고 다음 턴 시작에 복원합니다. 도착한 말은 유지하고 복원 칸의 상대는 잡습니다. 총 2회.'],
['강탈의 신','잡은 상대의 무작위 증강 하나를 다음 내 턴 종료까지 빼앗습니다. 동시 한 개.'],
['마지막 희망','안전지대 밖에 말이 하나면 매 턴 카드를 두 번 쓸 수 있습니다.'],
['어차피 인생은 한 방','룰렛으로 도착 직전 25%, 15칸 전진 50%, 귀환 25%. 총 2회.'],
['영혼의 단짝','연결한 두 말 중 하나가 전진하면 다른 하나도 절반만큼 전진할 수 있습니다. 최대 6칸, 매 라운드 연결. 개인전은 내 말끼리.'],
['민트 유니버스','매 라운드 골드 후보 3개 중 하나를 골라 그 라운드 동안 사용합니다.'],
['라스트 댄스','상대 팀의 마지막 말 하나가 남으면 원하는 카드 두 장, 일회용 보호막, 다음 턴 추가 행동을 얻습니다. 총 한 번.']
]
// Stable indices: S01=0, G01=20, P01=40. P15 is absorption, P19 is the universe.
const itemNames=['방패','폭탄','자석','주사위','조커','청사과','투명 물약','덫']
const itemHelp=['포획 1회 방어','상대 5칸 후진','6칸 안의 상대 바로 뒤로','무작위 1~6칸 전진','원하는 카드로 교체','무료 출발','다음 내 턴까지 보호','빈칸에 지뢰 설치']
const shortCards=['','출발·1·11','2칸','3칸','후진','아무 말 5','6칸','분배','8칸','9칸','10칸 또는 버리기 공격','교환','12칸','쓸기']
const normalCard=c=>[2,3,6,8,9,10,12].includes(c)
const rand=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n
const pickOne=a=>a[rand(a.length)]
const range=n=>Array.from({length:n},(_,i)=>i)
const sample=(a,n)=>{let tmp=a.slice(),res=[];while(tmp.length&&res.length<n)res.push(tmp.splice(rand(tmp.length),1)[0]);return res}
const teamOf=(s,i)=>s.n===2?i:i%2
const hostile=(s,i,j)=>teamOf(s,i)!==teamOf(s,j)
const others=(s,t)=>seats(s.n).filter(i=>hostile(s,t,i))
const marbles=i=>[4*i,4*i+1,4*i+2,4*i+3]
const track=(s,j)=>s.p[j]>=0&&s.p[j]<76
const liveBalls=(s,i)=>marbles(i).filter(j=>track(s,j))
const leftCount=(s,i)=>marbles(i).filter(j=>s.p[j]<76).length
const actor=(s,i)=>s.n===4&&!leftCount(s,i)?(i+2)%4:i
const cell=(s,j)=>pos(j,s.p[j])
const atCell=(s,x)=>s.p.findIndex((v,j)=>track(s,j)&&cell(s,j)===(x+76)%76)
const fixed=(s,j)=>!track(s,j)||s.p[j]===0||atCell(s,cell(s,j)-1)>=0
const locate=(j,x)=>(x-19*owner(j)+152)%76
const ballName=j=>['♣','♥','◆','★'][owner(j)]+(j%4+1)+'번'
const copyObj=x=>JSON.parse(JSON.stringify(x))
function note(s,x){s.events.unshift(x);s.events.length=Math.min(s.events.length,12)}
function resetGifts(s){
 Object.assign(s,{order:s.aug?[rand(3),rand(3),rand(3)]:[],picks:[[],[],[],[]],offer:null,round:0,events:[],jobs:[],haz:[],serial:0,undo:null,wait:null,slow:[],roundFirst:false,phase:'idle',extra:0,chain:0,logId:0})
 s.fx=range(4).map(()=>({use:{},once:{},spent:{},bag:[],perm:[],shield:0,turn:0,toll:0,luck:0,rage:0,peace:0,loss:0,ward:[],guard:[],cool:0,rev:null,tail:null,link:null}))
}
function powersOf(s,i){
 if(!s.aug||!s.fx?.[i])return []
 const raw=j=>{
 let a=s.fx[j],list=[...s.picks[j],...a.perm]
 if(a.copy!=null&&!s.fx.some(z=>z.steal?.from===j&&z.steal.id===47))list.push(a.copy)
 if(a.loan!=null&&list.includes(58)&&!s.fx.some(z=>z.steal?.from===j&&z.steal.id===58))list.push(a.loan)
 return list.filter(id=>!s.fx.some(z=>z.steal?.from===j&&z.steal.id===id))
 }
 let list=raw(i),f=s.fx[i]
 if(f.steal){list.push(f.steal.id);if(f.steal.id===58&&f.loan!=null)list.push(f.loan)}

 return [...new Set(list)]
}
const has=(s,i,id)=>powersOf(s,i).includes(id)
const times=(a,id)=>a.use[id]||0
const spend=(a,id)=>a.use[id]=times(a,id)+1
function draw(s){if(!s.deck.length)s.deck=range(52).map(i=>i%13+1);return s.deck.splice(rand(s.deck.length),1)[0]}
function addCard(s,i,c=draw(s)){s.h[i].push(c)}
function askEffect(s,i,id,title,opts,optional=true){
 if(!opts.length)return
 if(optional)opts.push(['건너뛰기','skip'])
 s.jobs.push({i,id,title,opts})
}
function mine(s,i,x,kind='mine'){
 if(x<0)return
 const limit=kind==='fake'?1:2
 let a=s.haz.filter(z=>z.i===i&&z.kind===kind)
 if(a.length>=limit)s.haz.splice(s.haz.indexOf(a[0]),1)
 s.haz.push({i,x,kind,born:s.logId})
}
function initialize(s,i){
 const a=s.fx[i]
 for(let id of powersOf(s,i)){
 if(a.once['init'+id])continue
 a.once['init'+id]=true
 if(id===14)a.apple=rand(76)
 if(id===15){a.lucky=rand(3);if(a.lucky===2)a.roundShield=true}
 if(id===16)a.pocket=draw(s)
 if(id===36)askEffect(s,i,id,'소모품을 고르세요',sample(range(8),3).map(x=>[itemNames[x]+' · '+itemHelp[x],'item',x]),false)
 if(id===58)askEffect(s,i,id,'이번 라운드의 골드 증강',sample(range(20).map(x=>x+20).filter(x=>!has(s,i,x)),3).map(x=>[gifts[x].join(' · '),'loan',x]),false)
 }
}
function refresh(s){
 for(let r=0;r<2;r++)for(let i of seats(s.n))initialize(s,i)
 for(let i of seats(s.n)){
 let a=s.fx[i]
 if(has(s,i,59)&&!a.dance&&others(s,i).reduce((n,w)=>n+leftCount(s,w),0)===1){
 a.dance=true;a.shield++;a.danceTurn=true
 for(let j=1;j<=2;j++)askEffect(s,i,59,'추가 카드 선택 '+j+'/2',range(13).map(k=>[shortCards[k+1],'gain',k+1]),false)
 }
 }
}
function nextGift(s){
 s.offer=null
 if(!s.aug||s.win!=null)return
 for(let i of seats(s.n)){
 const level=s.picks[i].length
 if(level>=3||s.stats[i][2]<=level)continue
 const tier=s.order[level],pool=range(20).map(j=>tier*20+j).filter(j=>!has(s,i,j)&&!s.picks[i].includes(j))
 s.offer={i,tier,choices:sample(pool,3)}
 break
 }
}
function acceptGift(s,i,k){
 if(!s.offer||s.offer.i!==i||!s.offer.choices.includes(k))throw Error('현재 제시된 증강을 선택하세요')
 s.picks[i].push(k);s.offer=null;s.undo=null
 note(s,s.u[i].name+' · '+gifts[k][0]+' 획득')
 refresh(s);nextGift(s);pump(s)
}


function guarded(s,j){
 let i=owner(j),a=s.fx[i]
 return s.aug&&(a.hide||a.ward.includes(j)||a.guard.includes(j)||a.king===j&&has(s,i,50)&&leftCount(s,i)>1)
}
function geometric(s,j,d,puppet=false){
 let v=s.p[j],i=owner(j),path=[],hits=[]
 if(d===0){if(v!==-1)return;v=0;path.push(0)}
 else if(!track(s,j)||puppet&&fixed(s,j))return
 for(let k=1;k<=Math.abs(d||1);k++){
 if(d){v=d>0&&v===75?0:d>0&&!puppet&&v===74?76:v+Math.sign(d);if(v<0)v+=76;path.push(v)}
 if(v>79||puppet&&v>=76)return
 let target=v>=76?marbles(i).find(b=>s.p[b]===v)??-1:atCell(s,pos(j,v))
 if(target>=0){
 if(owner(target)===i||fixed(s,target))return
 if(k===Math.abs(d||1)){if(guarded(s,target))return;hits.push(target)}
 }
 }
 return {j,d,v,path,hits}
}
function safePut(s,j,v){
 if(s.p[j]>=76||v<0||v>75||atCell(s,pos(j,v))>=0)return false
 s.p[j]=v;return true
}
function loose(s,j){return !fixed(s,j)&&!guarded(s,j)}
function swapAt(s,j,b){
 if(j===b||!loose(s,j)||!loose(s,b))return false
 let x=cell(s,j),y=cell(s,b);s.p[j]=locate(j,y);s.p[b]=locate(b,x);return true
}
function unlink(s,j){
 for(let f of s.fx){
 if(f.link?.includes(j))f.link=null
 if(f.tail?.includes(j))f.tail=null
 if(f.tow?.includes(j))f.tow=null
 }
 let a=s.fx[owner(j)]
 a.guard=a.guard.filter(k=>k!==j);a.ward=a.ward.filter(k=>k!==j)
 if(a.king===j)a.king=null
 s.slow[j]=false
}
function homeBall(s,j){
 if(!track(s,j))return
 unlink(s,j);s.p[j]=-1
}
function freeStart(s,i){
 let j=marbles(i).find(k=>s.p[k]===-1)
 if(j!=null&&safePut(s,j,0)){if(has(s,i,27))s.fx[i].ward.push(j);return true}
 return false
}
function afterHit(s,killer,victim,source,x,oldX,method='direct',defense){
 let w=owner(victim),a=s.fx[w],f=s.fx[killer],enemy=hostile(s,killer,w)
 let king=a.king
 homeBall(s,victim)
 s.stats[w][1]++;a.loss++;a.rev=killer
 if(s.last&&s.phase==='played'&&!s.last.hits.includes(victim))s.last.hits.push(victim)
 if(has(s,w,39))a.rage=Math.min(4,a.rage+1)
 if(has(s,w,48))mine(s,w,x,'ghost')
 if(has(s,w,7)&&!a.once.fear){a.guard=liveBalls(s,w);a.once.fear=true}
 if(king!=null&&king!==victim&&has(s,w,50))homeBall(s,king)
 let returned=false
 if(defense?.[0]==='back'){
 a.once.back=true;returned=safePut(s,victim,locate(victim,x-8))
 }else if(defense?.[0]==='rescue'){
 spend(a,24);returned=safePut(s,defense[1],locate(defense[1],x))
 }else if(has(s,w,41)&&oldX!=null&&times(a,41)<3&&safePut(s,victim,locate(victim,oldX))){
 spend(a,41);returned=true
 }
 if(has(s,w,0)&&!a.insured){a.insured=true;if(!returned)safePut(s,victim,0)}
 if(has(s,w,18)&&a.loss%2===0)freeStart(s,w)
 if(!enemy)return
 s.stats[killer][0]++
 if(has(s,w,20)&&!a.once.drag&&source!=null&&track(s,source)){a.once.drag=true;homeBall(s,source);note(s,'물귀신 · 공격자도 귀환')}
 if(!s.roundFirst&&has(s,killer,5))addCard(s,killer)
 s.roundFirst=true;f.caught=true
 if(f.rev===w&&has(s,killer,6)){f.rev=null;bonus(s,killer)}
 if(has(s,killer,25)&&!f.hunt&&s.chain===0){f.hunt=true;bonus(s,killer)}
 if(has(s,killer,44)&&(f.combo||0)<3){f.combo=(f.combo||0)+1;addCard(s,killer);bonus(s,killer)}
 if(has(s,killer,19)&&f.lastCard&&!f.reward)f.reward=true
 if(has(s,killer,54)){
 let available=s.picks[w].filter(id=>has(s,w,id))
 if(available.length){f.steal={from:w,id:pickOne(available),end:f.turn+1};note(s,'강탈 · '+gifts[f.steal.id][0])}
 }
 for(let i of seats(s.n)){
 let z=s.fx[i]
 if(!hostile(s,killer,i)&&has(s,i,31)&&z.bounty===victim){
 z.bounty=null;addCard(s,i);addCard(s,s.n===2?i:(i+2)%4)
 }
 if(i!==killer&&has(s,i,4)&&method!=='bonus')autoWalk(s,i,1)
 }
 if(has(s,killer,33)&&f.focus===w&&method!=='bonus')askWalk(s,killer,33,5)
 note(s,s.u[killer].name+' · '+ballName(victim)+' 포획')
}
function bonus(s,i){if(i===s.t)s.extra++;else s.fx[i].credit=(s.fx[i].credit||0)+1}
function shielded(s,j){
 const a=s.fx[owner(j)]
 if(a.roundShield){a.roundShield=false}
 else if(a.shield>0)a.shield--
 else return false
 note(s,ballName(j)+' · 방패로 방어');return true
}
function enter(s,j,v){
 if(s.p[j]<76&&v>=76){unlink(s,j);s.stats[owner(j)][2]++;s.undo=null}
 s.p[j]=v
}
function softMove(s,j,d,killer=owner(j),puppet=false,depth=0){
 if(depth>2)return false
 let m=geometric(s,j,d,puppet)
 if(!m||m.hits.length&&has(s,killer,49))return false
 let v=m.hits[0],old=track(s,j)?cell(s,j):null,x=pos(j,m.v)
 if(v!=null&&shielded(s,v))return true
 if(v!=null)s.p[v]=-1
 enter(s,j,m.v)
 if(v!=null){s.p[v]=locate(v,x);afterHit(s,killer,v,j,x,old,'bonus')}
 if(track(s,j)&&s.p[j]===m.v)hazards(s,j,m.path,depth)
 return true
}
function autoWalk(s,i,d){for(let j of liveBalls(s,i))if(softMove(s,j,d))break}
function askWalk(s,i,id,d){
 let options=liveBalls(s,i).filter(j=>geometric(s,j,d)).map(j=>[ballName(j)+' · '+d+'칸','walk',j,d])
 askEffect(s,i,id,'움직일 말을 선택하세요',options)
}
function hazards(s,j,path,depth=0){
 if(!track(s,j))return
 let i=owner(j),f=s.fx[i],last=cell(s,j),xs=path.filter(v=>v<76).map(v=>pos(j,v))
 if(has(s,i,14)&&f.apple!=null&&xs.includes(f.apple)){addCard(s,i);f.apple=null;note(s,'청사과 · 카드 한 장 획득')}
 for(let z of s.haz.slice()){
 if(!hostile(s,i,z.i)||!(z.kind==='ghost'?z.born!==s.logId&&xs.includes(z.x):last===z.x))continue
 s.haz.splice(s.haz.indexOf(z),1)
 if(z.kind==='fake'){softMove(s,j,-6,i,false,depth+1);break}
 if(!guarded(s,j)&&!shielded(s,j))afterHit(s,z.i,j,null,last,null,'trap')
 break
 }
}
function triggerMove(s,a,old,passed){
 let {i:j,d,path}=a,w=owner(j),f=s.fx[w],started=d===0,steps=d??0
 if(s.p[j]<0)return
 if(started&&has(s,w,27))f.ward.push(j)
 let x=cell(s,j),xs=path.filter(v=>v<76).map(v=>pos(j,v))
 for(let b of passed){
 let i=owner(b),z=s.fx[i]
 if(has(s,i,13))s.slow[j]=true
 if(has(s,i,29))z.toll=Math.min(5,z.toll+1)
 }
 if(s.p[j]>=76&&has(s,w,14)&&f.apple!=null&&xs.includes(f.apple)){addCard(s,w);f.apple=null}
 hazards(s,j,path)
 if(has(s,w,23)&&!f.once.mine&&steps!==0){
 let slots=(track(s,j)?xs.slice(0,-1):xs).filter(u=>atCell(s,u)<0)
 if(slots.length)askEffect(s,w,23,'지뢰를 설치할 칸',slots.map(u=>['트랙 '+(u+1)+'번','mine',u]))
 }
 if(!track(s,j))return
 x=cell(s,j)
 if(has(s,w,32)&&f.gates?.includes(x)&&times(f,32)<3){
 let dest=f.gates.find(y=>y!==x)
 if(atCell(s,dest)<0)askEffect(s,w,32,'차원문을 통과할까요?',[['이동','gate',j,dest]])
 }
 for(let i of seats(s.n)){
 let z=s.fx[i],foe=hostile(s,w,i)
 if(z.link?.includes(j)&&steps>1&&has(s,i,57)&&!s.jobs.some(q=>q.id===57&&q.opts[0]?.[2]===z.link.find(b=>b!==j))){
 let mate=z.link.find(b=>b!==j),n=Math.min(6,Math.floor(steps/2))
 if(geometric(s,mate,n))askEffect(s,i,57,'연결된 말을 움직일까요?',[[ballName(mate)+' · '+n+'칸','walk',mate,n]])
 }
 if(!foe)continue
 if(z.tail?.[1]===j&&has(s,i,10)){let b=z.tail[0];z.tail=null;if(steps)softMove(s,b,Math.sign(steps)*Math.min(3,Math.abs(steps)))}
 if(z.ride===j&&has(s,i,21)&&times(z,21)<3&&steps>1){
 spend(z,21);askWalk(s,i,21,Math.floor(steps/2))
 }
 if(started&&has(s,i,46)&&times(z,46)<2&&atCell(s,x-1)<0&&marbles(i).some(b=>s.p[b]<0))askEffect(s,i,46,'상대 출발점 뒤에 등장할까요?',[['등장','appear',(x+75)%76]])
 let near=[]
 for(let b of liveBalls(s,i)){
 let gap=(cell(s,b)-x+76)%76
 if(started&&gap>0&&gap<=5&&has(s,i,17))softMove(s,b,3)
 else if(gap>0&&gap<=3&&has(s,i,3)&&!z.once.scared&&softMove(s,b,2))z.once.scared=true
 if(z.tracker===j&&has(s,i,38)&&times(z,38)<3&&Math.min(gap,76-gap)<=5&&loose(s,j)&&loose(s,b))near.push([ballName(b)+' 교환','track',j,b])
 }
 askEffect(s,i,38,'추적 대상과 교환할까요?',near)
 }
 if(f.tow?.[0]===j){
 let b=f.tow[1];f.tow=null
 if(has(s,w,35)&&track(s,b)&&atCell(s,x-1)<0)s.p[b]=locate(b,x-1)
 }
 let ahead=atCell(s,x+1),behind=atCell(s,x-1)
 if(ahead>=0&&hostile(s,w,owner(ahead))&&has(s,w,10))f.tail=[j,ahead]
 if(behind>=0&&hostile(s,w,owner(behind))&&has(s,w,35))f.tow=[j,behind]
}


function extraMoves(s,c){
 if(!s.aug)return moves(s,c)
 const t=s.t,a=s.fx[t],unit=actor(s,t),plain=normalCard(c),main=plain||c===4
 let out=[],p=s.p,slow=s.slow
 let lead=Math.min(...liveBalls(s,unit).map(j=>p[j]))
 function add(m,perk=-1){
 if(m.hits.some(j=>guarded(s,j)||has(s,t,49)&&hostile(s,t,owner(j))))return
 if(c===11&&m.steps.some(z=>guarded(s,z.i)))return
 if(perk>=0)m.perk=perk
 out.push(m)
 }
 if(!main){
 for(let m of moves(s,c)){
 if(c===11){add(m);continue}
 const first=m.steps[0],j=first.i
 if(slow[j]&&first.d>0&&c!==7){
 const n=Math.max(0,first.d-2)
 if(!n){add({r:p.slice(),steps:[{i:j,d:0,path:[p[j]],stay:true}],hits:[]});continue}
 const q=geometric(s,j,n,owner(j)!==unit);if(!q)continue
 const r=p.slice();r[j]=q.v;for(let victim of q.hits)r[victim]=-1
 add({r,steps:[{i:j,d:n,path:q.path}],hits:q.hits});continue
 }
 add(m)
 }
 return out
 }
 let dir=c===4||a.curse?-1:1,base=plain&&has(s,t,49)?2*c:c
 for(let j of marbles(unit)){
 let choices=[[-1,0]]
 if(track(s,j)&&p[j]===lead&&has(s,t,8))choices.push([8,2])
 if(has(s,t,15)&&a.lucky===0)choices.push([15,2])
 if(has(s,t,39)&&a.rage)choices.push([39,a.rage])
 if(has(s,t,42))choices.push([42,0])
 for(let [perk,n] of choices){
 let d=dir*Math.max(0,base*(perk===42?3:1)+n-(slow[j]?2:0))
 if(!d&&track(s,j)&&perk===-1){add({r:p.slice(),steps:[{i:j,d:0,path:[p[j]],stay:true}],hits:[]});continue}
 if(!d)continue
 for(let m of moves(s,0,d))if(m.steps[0].i===j)add(m,perk)
 }
 }
 return out
}
function activeUser(s){return s.offer?.i??s.jobs?.[0]?.i??s.t}
function startRound(s){
 s.round++;s.roundFirst=false;deal(s)
 for(let i of seats(s.n)){
 let a=s.fx[i]
 a.peek=null;a.once={};a.loan=null;a.pocket=null;a.roundShield=false;a.lucky=null;a.apple=null;a.link=null
 if(a.carry){addCard(s,i,a.carry);a.carry=null}
 if(a.reward){addCard(s,i);a.reward=false}
 }
 refresh(s)
}
function startTurn(s){
 let a=s.fx[s.t]
 s.phase='card';s.chain=0;s.extra=(a.credit||0)+(a.danceTurn?1:0)
 a.turn++;a.spent={};a.credit=0;a.danceTurn=false;a.hunt=false;a.combo=0;a.guard=[];a.ward=[];a.hide=false;a.caught=false;a.lastCard=false
 if(leftCount(s,s.t)===1&&has(s,s.t,55))s.extra++
 if(s.burnTo===s.t){s.extra=0;return}
 if(a.save&&has(s,s.t,53))askEffect(s,s.t,53,'저장한 내 말 위치를 복구할까요?',[['복구','load']])
}
function cycle(s){
 let t=s.t,f=s.fx[t]
 if(f.steal&&f.turn>=f.steal.end)f.steal=null
 f.save=f.save?.turn===f.turn?f.save:null
 const order=seats(s.n),rot=order.slice(order.indexOf(t)+1).concat(order.slice(0,order.indexOf(t)+1))
 if(!order.some(i=>s.h[i].length)){startRound(s);s.undo=null}
 s.t=rot.find(i=>s.h[i].length)
 startTurn(s)
}
function victory(s){
 for(let i of seats(s.n))if(seats(s.n).filter(j=>!hostile(s,i,j)).every(j=>!leftCount(s,j))){
 s.win=i;s.offer=null;s.jobs=[];s.wait=null;s.phase='end';return true
 }
 return false
}
function pump(s){
 if(s.win!=null||!s.aug)return
 for(let turn=0;turn<20;turn++){
 if(s.offer||s.jobs.length)return
 if(s.wait){resolveCard(s);continue}
 if(victory(s))return
 refresh(s);nextGift(s)
 if(s.offer||s.jobs.length)return
 if(s.phase==='played'){
 let a=s.fx[s.t]
 if(s.extra>0&&s.h[s.t].length){
 s.extra--;s.chain++;s.phase='card';note(s,s.u[s.t].name+' · 추가 행동');return
 }
 s.phase='ending'
 if(has(s,s.t,12)){
 a.peace=a.caught?0:a.peace+1
 if(a.peace>=3){a.peace=0;askWalk(s,s.t,12,4)}
 }
 continue
 }
 if(s.phase==='ending'){cycle(s);continue}
 if(s.phase==='card'&&!s.h[s.t].length){s.phase='played';continue}
 return
 }
 throw Error('턴 상태를 다시 확인하세요')
}
function saveUndo(s){
 let possible=seats(s.n).some(i=>i!==s.t&&has(s,i,40)&&times(s.fx[i],40)<2)
 if(!possible){s.undo=null;return}
 const {undo,events,u,deck,last,...rest}=s
 s.undo=copyObj({...rest,deck,from:s.t})
}
function augmentedPlay(s,k,b){
 if(s.jobs.length||s.offer||s.win!=null||s.phase!=='card')throw Error('진행 중인 선택을 마쳐 주세요')
 let m=options(s)[k]?.[b]
 if(!m)throw Error('현재 사용할 수 없는 이동입니다')
 let t=s.t,a=s.fx[t],c=s.h[t].splice(k,1)[0]
 if(m.forced||m.burn!=null){
 s.burnTo=m.burn??null
 s.undo=null;s.extra=0;s.phase='ending';s.stats[t][3]++
 s.last={c,t,old:s.p.slice(),steps:[],hits:[],turn:++s.logId,forced:!!m.forced,burn:m.burn}
 note(s,m.forced?s.u[t].name+' · 카드 한 장 버림':s.u[m.burn].name+' · 이번 차례 카드 버리기')
 pump(s);return
 }
 saveUndo(s)
 a.once.played=true;a.lastCard=!s.h[t].length
 if(normalCard(c))a.curse=false
 if(m.perk===42){
 if(rand(2)===0){m={r:s.p.slice(),steps:[],hits:[],failed:true};note(s,'도박 실패 · 카드 소모')}
 else note(s,'도박 성공 · 3배 이동')
 }
 if(!m.steps.length&&!m.failed&&has(s,t,9)){a.luck++;if(a.luck>=2&&freeStart(s,t))a.luck-=2}
 if(m.steps.length&&has(s,t,37)&&!a.once.clone){a.once.clone=true;addCard(s,t,c)}
 s.wait={m,c,t,def:{}}
 for(let j of m.hits){
 let w=owner(j),f=s.fx[w]
 if(f.shield||f.roundShield||has(s,w,41)&&times(f,41)<3)continue
 let choices=[]
 if(has(s,w,24)&&times(f,24)<2)for(let i of liveBalls(s,w))if(i!==j&&loose(s,i)&&!m.hits.includes(i)&&!m.steps.some(x=>x.i===i))choices.push([ballName(i)+' 대신 희생','def',j,'rescue',i])
 if(has(s,w,34)&&!f.once.back&&geometric(s,j,-8)?.hits.length===0&& !m.steps.some(z=>pos(z.i,m.r[z.i])===(cell(s,j)+68)%76))choices.push(['8칸 후진','def',j,'back'])
 askEffect(s,w,choices[0]?.[3]==='rescue'?24:34,ballName(j)+' 포획 위기',choices)
 }
 pump(s)
}
function resolveCard(s){
 let {m,c,t,def}=s.wait
 s.wait=null;s.phase='played';s.stats[t][3]++
 let old=s.p.slice(),main=m.steps[0]?.i
 if(m.hits.some(j=>shielded(s,j)))m={...m,r:old.slice(),steps:[],hits:[]}
 let crossing=m.steps.map(a=>a.path.slice(0,-1).map(v=>v<76?atCell(s,pos(a.i,v)):-1).filter(b=>b>=0&&hostile(s,owner(a.i),owner(b))&&!m.hits.includes(b)))
 s.last={c,t,old,steps:m.steps,hits:[],turn:++s.logId}
 for(let a of m.steps){
 if(c!==7&&c!==11)s.slow[a.i]=false
 enter(s,a.i,m.r[a.i])
 }
 for(let j of m.hits){
 if(s.p[j]<0)continue
 let x=pos(j,old[j]),source=m.steps.find(a=>a.path.some(v=>v<76&&pos(a.i,v)===x))?.i??main
 let oldX=old[source]>=0?pos(source,old[source]):null,who=j,decision=def[j]
 if(decision?.[0]==='rescue'){
 let other=decision[1]
 if(track(s,other)){
 s.p[j]=s.p[other];who=other;spend(s.fx[owner(j)],24);decision=null
 }
 }
 afterHit(s,t,who,source,x,oldX,'direct',decision)
 }
 for(let j=0;j<m.steps.length;j++){
 let a=m.steps[j]
 if(!a.stay)triggerMove(s,a,old,crossing[j])
 }
}
function revertAction(s,i){
 let u=s.undo
 if(!u||u.from===i||s.round!==u.round)return
 let currentLog=s.logId,events=s.events,from=u.from
 delete u.from;Object.assign(s,u)
 s.logId=currentLog;s.undo=null;s.last=null;s.events=events
 s.t=from;s.phase='ending';s.extra=0;s.jobs=[];s.wait=null
 spend(s.fx[i],40);note(s,'시간 역행 · 직전 행동 취소')
}
function reloadPos(s,i){
 let a=s.fx[i],save=a.save;a.save=null
 if(!save)return
 let wanted=marbles(i).filter(j=>s.p[j]<76&&save.p[j]<76&&save.p[j]!==s.p[j])
 let blocked=new Set()
 for(let j of wanted){
 let x=save.p[j]>=0?pos(j,save.p[j]):-1,b=x<0?-1:atCell(s,x)
 if(b>=0&&owner(b)!==i&&(!loose(s,b)||has(s,i,49)||shielded(s,b)))blocked.add(j)
 }
 for(let z=0;z<4;z++)for(let j of wanted)if(save.p[j]>=0&&blocked.has(atCell(s,pos(j,save.p[j]))))blocked.add(j)
 let list=wanted.filter(j=>!blocked.has(j))
 for(let j of list)s.p[j]=-1
 for(let j of list){
 let x=save.p[j]>=0?pos(j,save.p[j]):-1,b=x<0?-1:atCell(s,x)
 if(b>=0&&owner(b)!==i)afterHit(s,i,b,null,x,null,'bonus')
 if(x>=0)safePut(s,j,save.p[j])
 }
}
function resolveChoice(s,i,k){
 const job=s.jobs[0],op=job?.opts[k]
 if(!job||job.i!==i||!Number.isInteger(k)||!op||s.offer)throw Error('선택을 확인해 주세요')
 s.jobs.shift()
 let [,type,x,y,z]=op,a=s.fx[i]
 switch(type){
 case 'def':s.wait.def[x]=[y,z];break
 case 'gain':addCard(s,i,x);break
 case 'loan':a.loan=x;break
 case 'item':if(a.bag.length<2)a.bag.push(x);else askEffect(s,i,36,'어떤 소모품을 교체할까요?',a.bag.map((v,k)=>[itemNames[v]+' 교체','replace',k,x]));break
 case 'replace':a.bag[x]=y;break
 case 'walk':softMove(s,x,y);break
 case 'tracker':case 'track':if(swapAt(s,x,y))spend(a,38);break
 case 'appear':{let j=marbles(i).find(b=>s.p[b]<0);if(j!=null&&safePut(s,j,locate(j,x)))spend(a,46);break}
 case 'gate':if(track(s,x)&&safePut(s,x,locate(x,y)))spend(a,32);break
 case 'mine':if(atCell(s,x)<0){mine(s,i,x);a.once.mine=true}break
 case 'load':reloadPos(s,i);break
 case 'stealCard':{let q=s.h[x];if(q[y]&&s.h[i][z]){[q[y],s.h[i][z]]=[s.h[i][z],q[y]];spend(a,22)}break}
 case 'skip':break
 }
 pump(s)
}


function skillList(s,i){
 if(s.burnTo===i||!s.aug||!s.p||s.offer||s.jobs.length||s.t!==i||s.win!=null||s.phase!=='card')return []
 const f=s.fx[i],list=[],h=s.h[i],en=others(s,i),mineBalls=liveBalls(s,i),targets=en.flatMap(w=>liveBalls(s,w)),empty=range(76).filter(x=>atCell(s,x)===-1)
 const add=(id,label,...args)=>list.push([id,label,...args])
 const card=k=>(k+1)+'번 '+shortCards[h[k]]
 const replace=(id,prefix,slot)=>h.forEach((c,k)=>range(13).forEach(x=>{if(x+1!==c)add(id,prefix+card(k)+' → '+shortCards[x+1],k,x+1,slot)}))
 const open=marbles(i).some(j=>s.p[j]<0)&&atCell(s,i*19)<0
 for(let id of powersOf(s,i)){
 let used=times(f,id),once=f.once[id],spent=f.spent[id]
 switch(id){
 case 1:if(!once)for(let w of en)if(s.h[w].length)add(id,s.u[w].name+' 패 보기',w);break
 case 2:case 15:case 16:
 if(!once&&(id===2||id===15&&f.lucky===1||id===16&&f.pocket))h.forEach((c,k)=>add(id,card(k)+(id===16?' ↔ '+shortCards[f.pocket]:' 다시 뽑기'),k))
 break
 case 9:if(f.luck>=2&&open)add(id,'행운 2개로 출발');break
 case 11:if(!once&&!f.carry)h.forEach((c,k)=>add(id,card(k)+' 이월',k));break
 case 21:case 31:case 38:{
 let key=id===21?'ride':id===31?'bounty':'tracker'
 if((id===31||used<3)&&!spent)for(let j of targets)if(f[key]!==j)add(id,ballName(j)+' 지정',j,key)
 break}
 case 22:if(used<2)for(let w of en)if(s.h[w].length)add(id,s.u[w].name+' 패와 교환',w);break
 case 26:if(used<2)for(let w of en)if(!s.fx[w].curse)add(id,s.u[w].name+' 저주',w);break
 case 28:if(!once&&!f.once.played)add(id,'손패 전체 교체');break
 case 29:if(!spent){
 if(f.toll)for(let j of mineBalls)if(geometric(s,j,2))add(id,'① '+ballName(j)+' 2칸 전진',1,j)
 if(f.toll>=2)h.forEach((c,k)=>add(id,'② '+card(k)+' 교체',2,k))
 if(f.toll>=3&&open)add(id,'③ 무료 출발',3)
 }break
 case 30:case 32:if(id===30?!once:!f.gates)for(let x of empty)if(id!==32||empty.includes((x+10)%76))add(id,'트랙 '+(x+1)+'번'+(id===32?' ↔ '+((x+10)%76+1)+'번':''),x);break
 case 33:if(f.focus==null)for(let w of en)add(id,s.u[w].name+' 지정',w);break
 case 36:if(!spent)f.bag.forEach((item,slot)=>{
 let name=itemNames[item]+' · '
 if([0,6].includes(item)||item===5&&open)add(id,name+itemHelp[item],0,0,slot)
 if(item===1)for(let j of targets)if(geometric(s,j,-5,true))add(id,name+ballName(j)+' 5칸 후진',j,0,slot)
 if(item===2)for(let j of mineBalls)for(let k of targets){let d=(cell(s,k)-cell(s,j)+76)%76;if(d>=2&&d<=6&&geometric(s,j,d-1))add(id,name+ballName(j)+' → '+ballName(k)+' 뒤',j,d-1,slot)}
 if(item===3)for(let j of mineBalls)add(id,name+ballName(j)+' 1~6칸',j,0,slot)
 if(item===4)replace(id,name,slot)
 if(item===7)for(let x of empty)add(id,name+'트랙 '+(x+1)+'번',x,0,slot)
 });break
 case 40:if(used<2&&s.undo&&s.undo.from!==i&&!s.chain&&!f.spent.any&&s.round===s.undo.round)add(id,'직전 행동 취소');break
 case 43:if(used<3&&!s.chain&&!spent)for(let j of targets)for(let d=-6;d<=6;d++)if(d&&geometric(s,j,d,true))add(id,ballName(j)+' '+(d>0?'+':'')+d+'칸',j,d);break
 case 45:if(!used)for(let j of mineBalls)add(id,ballName(j)+' 주변 4칸',j);break
 case 47:if(f.copy==null)for(let w of seats(s.n))if(w!==i)for(let p of s.picks[w])if(p!==47&&!has(s,i,p))add(id,s.u[w].name+' · '+gifts[p][0],p);break
 case 50:if(f.king==null&&leftCount(s,i)>1)for(let j of mineBalls)add(id,ballName(j)+' 왕 지정',j);break
 case 51:if(!used&&s.p.filter((v,j)=>loose(s,j)).length>=2)add(id,'모든 일반 말 섞기');break
 case 52:if(!once)replace(id,'');break
 case 53:if(used<2&&!s.chain&&!f.spent.any&&!f.save)add(id,'현재 내 말 위치 저장');break
 case 56:if(used<2)for(let j of mineBalls)add(id,ballName(j)+' 룰렛',j);break
 case 57:if(!once)for(let j of mineBalls)for(let b of liveBalls(s,s.n===2?i:(i+2)%4))if(s.n===4||b>j)add(id,ballName(j)+' ↔ '+ballName(b),j,b);break
 }
 }
 return list
}
function useSkill(s,i,k){
 let op=skillList(s,i)[k]
 if(!Number.isInteger(k)||!op)throw Error('지금 사용할 수 없는 증강입니다')
 let [id,,x,y,z]=op,f=s.fx[i],h=s.h[i]
 if(id!==40)s.undo=null
 f.spent.any=true;f.spent[id]=true;f.once[id]=true
 switch(id){
 case 1:f.peek={name:s.u[x].name,cards:sample(s.h[x],2)};break
 case 2:case 15:h[x]=draw(s);break
 case 9:if(freeStart(s,i))f.luck-=2;break
 case 11:f.carry=h.splice(x,1)[0];break
 case 16:h[x]=f.pocket;f.pocket=null;break
 case 21:case 31:case 38:f[y]=x;break
 case 22:askEffect(s,i,22,'상대 패 ↔ 내 패',s.h[x].flatMap((c,b)=>h.map((v,j)=>[shortCards[c]+' ↔ '+(j+1)+'번 '+shortCards[v],'stealCard',x,b,j])),false);break
 case 26:s.fx[x].curse=true;spend(f,id);break
 case 28:for(let j=0;j<h.length;j++)h[j]=draw(s);break
 case 29:f.toll-=x;if(x===1)softMove(s,y,2);if(x===2)h[y]=draw(s);if(x===3)freeStart(s,i);break
 case 30:mine(s,i,x,'fake');break
 case 32:f.gates=[x,(x+10)%76];break
 case 33:f.focus=x;break
 case 36:{
 let item=f.bag.splice(z,1)[0]
 if(item===0)f.shield++
 if(item===1)softMove(s,x,-5,i,true)
 if(item===2)softMove(s,x,y)
 if(item===3){let n=rand(6)+1;note(s,'주사위 '+n+'칸');softMove(s,x,n)}
 if(item===4)h[x]=y
 if(item===5)freeStart(s,i)
 if(item===6)f.hide=true
 if(item===7)mine(s,i,x,'trap')
 break}
 case 40:revertAction(s,i);break
 case 43:softMove(s,x,y,i,true);spend(f,id);break
 case 45:{
 let center=cell(s,x),victims=s.p.map((v,j)=>j).filter(j=>j!==x&&loose(s,j)&&Math.min((cell(s,j)-center+76)%76,(center-cell(s,j)+76)%76)<=4)
 for(let b of victims)if(track(s,b)&&!shielded(s,b))afterHit(s,i,b,null,cell(s,b),null,'bonus')
 spend(f,id);break}
 case 47:f.copy=x;break
 case 50:f.king=x;break
 case 51:{
 let balls=range(16).filter(j=>loose(s,j)),xs=sample(balls.map(j=>cell(s,j)),balls.length)
 balls.forEach((j,k)=>s.p[j]=locate(j,xs[k]));spend(f,id);break}
 case 52:h[x]=y;break
 case 53:f.save={p:s.p.slice(),turn:f.turn};spend(f,id);break
 case 56:{
 let r=rand(4);spend(f,id)
 if(!r){if(!safePut(s,x,74))note(s,'도착 직전 칸이 막혀 있습니다')}
 else if(r===3)homeBall(s,x)
 else softMove(s,x,15)
 note(s,'룰렛 · '+['도착 직전','15칸 전진','15칸 전진','귀환'][r]);break}
 case 57:f.link=[x,y];break
 }
 note(s,s.u[i].name+' · '+gifts[id][0]);pump(s)
}
function powerView(s,me){
 if(!s.aug||!s.p)return {}
 let f=s.fx[me],q=s.jobs[0],tokens=[],buffs=[],flags=[]
 for(let a of s.haz)tokens.push([a.x,a.kind==='fake'&&a.i!==me?'decoy':a.kind,a.i])
 for(let i of seats(s.n)){
 let z=s.fx[i]
 if(z.gates&&times(z,32)<3)for(let x of z.gates)tokens.push([x,'gate',i])
 for(let j of liveBalls(s,i)){
 if(guarded(s,j))buffs.push([j,z.king===j?'♛':'◇'])
 if(z.link?.includes(j))buffs.push([j,'∞'])
 if(s.slow[j])buffs.push([j,'−'])
 }
 }
 if(f.apple!=null&&has(s,me,14))tokens.push([f.apple,'apple',me])
 if(f.shield||f.roundShield)flags.push('방패 '+(f.shield+Number(!!f.roundShield)))
 if(f.toll)flags.push('통행료 '+f.toll)
 if(f.luck)flags.push('행운 '+f.luck)
 if(f.rage)flags.push('추가 이동 +'+f.rage)
 if(f.curse)flags.push('저주')
 if(f.copy!=null)flags.push('복사 · '+gifts[f.copy][0]);if(f.loan!=null)flags.push('임시 · '+gifts[f.loan][0]);if(f.steal)flags.push('강탈 · '+gifts[f.steal.id][0]);if(f.carry)flags.push('이월 '+shortCards[f.carry]);if(f.ride!=null&&times(f,21)<3)flags.push('합승 '+ballName(f.ride));if(f.bounty!=null)flags.push('현상금 '+ballName(f.bounty));if(f.tracker!=null&&times(f,38)<3)flags.push('추적 '+ballName(f.tracker));if(f.pocket)flags.push('주머니 '+shortCards[f.pocket])
 if(f.bag.length)flags.push(...f.bag.map(v=>itemNames[v]))
 if(f.save)flags.push('위치 저장됨')
 if(f.lucky!=null)flags.push('기분파 '+['추가 2칸','카드 교체','방패'][f.lucky])
 if(f.peek)flags.push(f.peek.name+' 패 · '+f.peek.cards.map(k=>shortCards[k]).join(', '))
 return {level:s.round,events:s.events,flags,tokens,buffs,available:skillList(s,me).map(([id,title])=>[id,title]),effects:s.fx.map((_,i)=>powersOf(s,i)),request:q&&!s.offer?{i:q.i,id:q.id,title:q.title,opts:q.i===me?q.opts.map(x=>x[0]):[]}:null}
}

