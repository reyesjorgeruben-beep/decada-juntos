'use strict'
const $=id=>document.getElementById(id)
const {jorge:j,ester:e,both:b,start,end,days}=window.resumen
const num=n=>n.toLocaleString('es-ES',{useGrouping:'always',minimumFractionDigits:Number.isInteger(n)?0:2})
const date=d=>new Date(d+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})
const duo='<img class="duo" src="duo.svg" alt="Un zorro y un delfín">'
const team='<div class="pair"><span>🦊 Jorge</span><span>Ester 🐬</span></div>'
const cards=[]
const messages=j.messages+e.messages
const affection=b.love+b.quiero
const shown=(v,label)=>label==='Media'?v.toFixed(1).replace('.',',')+' min':label==='En 1 min o menos'?v+' %':num(v)
const fastest=j.reply<e.reply?'Jorge':'Ester'

for(const p of [j,e])p.perMessage=+(p.words/p.messages).toFixed(2)
function add(content,seconds=9,action='Siguiente'){cards.push({content,ms:seconds*1000,action})}
function ask(icon,title){add('<div class="icon">'+icon+'</div><h1>'+title+'</h1>',5,'Descubrir')}
function bar(field,label){
 const left=j[field],right=e[field],pct=left+right?100*left/(left+right):50
 return '<div class="metric"><div class="line"><strong>'+shown(left,label)+'</strong><span>'+label+'</span><strong>'+shown(right,label)+'</strong></div><div class="bar"><i style="width:'+pct+'%"></i></div></div>'
}
function result(title,rows,note){add('<h2>'+title+'</h2>'+team+rows+'<p>'+note+'</p>',12)}
const winner=k=>j[k]===e[k]?'Empate':j[k]>e[k]?'Jorge':'Ester'
function ranking(field,title,icon){
 const scale=Math.max(j[field][0][1],e[field][0][1])
 const list=(who,heading,n)=>'<section><h3>'+heading+'</h3>'+who[field].slice(0,n).map(([v,c])=>'<div class="item" style="--length:'+100*c/(who===b?b[field][0][1]:scale)+'%"><b>'+v.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</b><small>'+num(c)+'</small></div>').join('')+'</section>'
 add('<h2>'+title+'</h2><div class="rank '+(icon?'emojis':'')+'">'+list(b,'Entre los dos',3)+'<div class="split">'+list(j,'Jorge',5)+list(e,'Ester',5)+'</div></div>',16)
}
add(duo+'<h1>Década<br>Juntos<br>Wrapped</h1><p>'+date(start)+' — '+date(end)+'</p>',10,'Empezar')
ask('🦜','¿Quién es<br>más cotorro?')
result(winner('messages')+' se lleva el premio',bar('messages','Mensajes')+bar('words','Palabras')+bar('emojiCount','Emojis'),'A 250 palabras por página, llenaríamos <b>'+num(Math.round((j.words+e.words)/250))+' páginas</b>. ¡Casi 15 libros de 300 páginas!')
ask('🌅','¿Quién abre el día?<br>¿Y quién lo cierra?')
result('Un día entre los dos',bar('first','Abre el día')+bar('last','Cierra el día'),'Nos escribimos en '+num(days)+' días. ¡El '+Math.round(100*days/(days+window.resumen.calendar.silent))+' % de los días desde aquel primer mensaje!')
ask('🔥','¿Cuántos días seguidos llegamos a hablar?')
const cal=window.resumen.calendar
add('<h2>Nuestra mejor racha</h2><div class="streak">'+cal.longest+'</div><h2>días seguidos</h2><p>Del '+date(cal.from)+' al '+date(cal.until)+'</p><div class="totals"><div><b>'+num(days)+'</b> días con mensajes</div><div><b>'+num(cal.silent)+'</b> días sin mensajes</div></div>',13)
const peak=Math.max(...cal.weeks)
const weekDate=n=>new Date(Date.parse(cal.monday)+n*86400000).toISOString().slice(0,10)
const weekLabel=i=>date([start,weekDate(i*7)].sort().at(-1))+' – '+date([end,weekDate(i*7+6)].sort()[0])
const tiles=cal.weeks.map((n,i)=>'<i style="--alpha:'+(n ? .12+.88*Math.sqrt(n/peak):.035).toFixed(3)+'" data-week="'+i+'"></i>').join('')
add('<h2>Semana a semana</h2><div id="weeks" tabindex="0" role="slider" aria-label="Semana" aria-valuemin="1" aria-valuemax="'+cal.weeks.length+'">'+tiles+'</div><div class="legend"><span>Sin mensajes</span><i></i><span>'+num(peak)+'</span></div><div id="detail"></div>',20)
function selectWeek(i,manual=false){
 const grid=$('weeks')
 i=Math.min(Math.max(0,i),cal.weeks.length-1)
 grid.querySelector('.selected')?.classList.remove('selected')
 grid.children[i].classList.add('selected')
 grid.setAttribute('aria-valuenow',i+1)
 const count=num(cal.weeks[i])+' mensajes'
 grid.setAttribute('aria-valuetext',weekLabel(i)+', '+count)
 $('detail').innerHTML='<b>'+count+'</b>'+weekLabel(i)
 if(manual&&!paused)toggle()
}
function setupWeeks(){
 const grid=$('weeks')
 if(!grid)return
 selectWeek(cal.weeks.indexOf(peak))
 grid.onclick=ev=>{if(ev.target.dataset.week!==undefined)selectWeek(+ev.target.dataset.week,true)}
 grid.onkeydown=ev=>{
 const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-18,ArrowDown:18}[ev.key]
 if(delta){ev.preventDefault();ev.stopPropagation();selectWeek(+grid.getAttribute('aria-valuenow')-1+delta,true)}
 }
}

const hours=window.resumen.hours
const order=Array.from({length:24},(_,i)=>(i+7)%24)
const maxHour=Math.max(...hours)
const clock=h=>String(h).padStart(2,'0')+':00'
const columns=order.map((h,i)=>'<div data-slot="'+i+'" style="--height:'+hours[h]/maxHour*100+'%;--warm:'+Math.round(100*Math.max(0,Math.min(1,(16-i)/10)))+'%"><i></i><small>'+(i%4===0?clock(h).slice(0,2):'')+'</small></div>').join('')
add('<h2>¿A qué hora hablamos más?</h2><div class="sky"><span>☀️</span><span>🌙</span></div><div id="hours" tabindex="0" role="slider" aria-label="Hora del día" aria-valuemin="1" aria-valuemax="24">'+columns+'</div><div id="hourText"></div><p>Más de uno de cada ocho mensajes llegó entre las doce y la una de la noche.</p>',16)
function setupHours(){
 const chart=$('hours')
 if(!chart)return
 let slot=order.indexOf(hours.indexOf(maxHour))
 function select(i,manual=true){
  slot=(i+24)%24
  const h=order[slot]
  chart.querySelector('.selected')?.classList.remove('selected')
  chart.children[slot].classList.add('selected')
  const interval=clock(h)+' – '+clock(h).slice(0,2)+':59'
  const value=num(hours[h])+' mensajes'
  chart.setAttribute('aria-valuenow',slot+1)
  chart.setAttribute('aria-valuetext',interval+', '+value)
  $('hourText').innerHTML='<b>'+interval+'</b>'+value
  if(manual&&!paused)toggle()
 }
 select(slot,false)
 chart.onclick=ev=>{const target=ev.target.closest('[data-slot]');if(target)select(+target.dataset.slot)}
 chart.onkeydown=ev=>{
  if(['ArrowRight','ArrowLeft'].includes(ev.key)){ev.preventDefault();ev.stopPropagation();select(slot+(ev.key==='ArrowRight'?1:-1))}
 }
}

result('¿Quién responde antes?',bar('reply','Media')+bar('quick','En 1 min o menos'),'¡'+fastest+' gana por '+Math.abs(j.reply-e.reply).toFixed(1).replace('.',',')+' minutos! Casi lo que dura una canción.' )


ask('✍️','¿Quién escribe palabras más largas?')
result(winner('avgLength')+' gana por poco',bar('avgLength','Caracteres por palabra')+bar('perMessage','Palabras por mensaje'),'Nuestra palabra más larga tiene <b>'+window.resumen.longest.length+' letras</b><span class="longest">'+window.resumen.longest.replace(/^(.{18})/,'$1<wbr>')+'</span>')
ask('💬','¿Qué palabras nos delatan?')
ranking('topWords','Nuestro diccionario')
ask('🤭','¿Y si solo pudiéramos hablar con emojis?')
ranking('topEmoji','Sin decir ni una palabra',true)
ask('👀','¿A quiénes nombramos más?')
ranking('topNames','Los nombres que más se repiten')
const quiz={question:'¿Qué emoji usamos más de 30.000 veces?',answers:['🥺','😍','😂','🤗'],correct:2}
let picked=-1
add('<div class="quiz"><p>¿Adivinas cuál?</p><h2>«'+quiz.question+'»</h2>'+quiz.answers.map((a,i)=>'<button data-answer="'+i+'">'+a+'</button>').join('')+'</div>',25,'Ver respuesta')
add('<div class="icon">💬</div><h2 id="verdict">La respuesta fue…</h2><h1>«'+quiz.answers[quiz.correct]+'»</h1>',8)
function setupTrivia(){
 if($('verdict')&&picked!==-1)$('verdict').textContent=picked===quiz.correct?'¡Acertaste!':'La respuesta era…'
 for(const el of document.querySelectorAll('[data-answer]')){
  el.onclick=()=>{picked=+el.dataset.answer;show(index+1)}
 }
}
ask('🔢','Hay un número muy nuestro.<br>¿Adivinas cuál?')
add('<div class="big">36</div><h2>Lo hemos escrito '+num(b.n36)+' veces</h2>'+team+bar('n36','Veces')+bar('love','«Te amo»<br>'+num(b.love))+bar('quiero','«Te quiero»<br>'+num(b.quiero))+'<p>Un «te quiero» al día nos duraría casi '+Math.round(b.quiero/365)+' años.</p>',17)
function cloud(){
 const positions=[[143,94],[120,42],[255,73],[44,97],[84,146],[236,139],[200,181],[33,51],[211,43],[164,142],[289,112],[103,185]]
 const groups=[b.topWords.slice(0,7),b.topEmoji.slice(0,5)]
 return '<svg class="cloud" viewBox="0 0 320 202" role="img" aria-label="Nuestras siete palabras y cinco emojis favoritos">'+groups.map((group,g)=>group.map(([v,n],i)=>{
 const [x,y]=positions[i+g*7]
 const ratio=n/group[0][1]
 const size=g?19+25*Math.sqrt(ratio):22+33*(n-group.at(-1)[1])/(group[0][1]-group.at(-1)[1]||1)
 const color=g?'white':['white','var(--fox)','var(--dolphin)','var(--fox)','white','var(--dolphin)','var(--fox)'][i]
 return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="'+size+'"><title>'+num(n)+'</title>'+v+'</text>'
 }).join('')).join('')+'</svg>'
}
const ceiling=Math.max(...j.hours,...e.hours)
const splitHours=order.map((h,i)=>'<div title="'+clock(h)+' · Jorge '+num(j.hours[h])+' · Ester '+num(e.hours[h])+'"><i style="height:'+47*j.hours[h]/ceiling+'%"></i><b style="height:'+47*e.hours[h]/ceiling+'%"></b><small>'+(i%4===0?clock(h).slice(0,2):'')+'</small></div>').join('')
add('<section class="recap"><h3>Década Juntos Wrapped</h3><h1>'+num(messages)+'</h1><p>mensajes entre los dos</p>'+cloud()+'<h2>'+num(affection)+'</h2><p>«te quiero» y «te amo»</p><div class="legendDuo"><span>🦊 Jorge ↑</span><span>Ester ↓ 🐬</span></div><div class="mirrored" aria-label="Mensajes por hora de Jorge arriba y de Ester abajo">'+splitHours+'</div></section>',15,'Volver a empezar')

let index=0,elapsed=0,previous=performance.now(),paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const last=cards.length-1
const segments=cards.map(()=>{const s=document.createElement('span');s.append(document.createElement('i'));$('track').append(s);return s.firstChild})
function sync(){
 const label=paused?'Reproducir':'Pausar'
 $('play').setAttribute('aria-label',label)
 $('play').title=label
 $('play').innerHTML=paused?'▶':'Ⅱ'
 document.body.classList.toggle('paused',paused)
}
function show(n){
 index=Math.max(0,Math.min(last,n))
 elapsed=0;previous=performance.now()
 const c=cards[index]
 if(index===0)picked=-1
 $('card').innerHTML=c.content
 setupWeeks()
 setupHours()
 setupTrivia()
 $('card').scrollTop=0
 $('position').textContent=(index+1)+' / '+cards.length
 $('prev').disabled=!index
 $('next').disabled=index===last
 $('action').textContent=c.action
 segments.forEach((s,i)=>s.style.transform='scaleX('+(i<index?1:0)+')')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('card').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:380})
 sync()
}
function toggle(){if(paused&&index===last&&elapsed>=cards[index].ms)show(0);paused=!paused;previous=performance.now();sync()}
$('play').onclick=toggle
$('prev').onclick=()=>show(index-1)
$('next').onclick=()=>show(index+1)
$('action').onclick=()=>show(index===last?0:index+1)
document.addEventListener('visibilitychange',()=>previous=performance.now())
function tick(now){
 if(!document.hidden&&!paused){
   elapsed+=Math.max(0,now-previous)
   const fraction=Math.min(elapsed/cards[index].ms,1)
   segments[index].style.transform='scaleX('+fraction+')'
   if(fraction===1&&index<last)show(index+1)
   else if(fraction===1){paused=true;sync()}
 }
 previous=now;requestAnimationFrame(tick)
}
document.addEventListener('keydown',ev=>{
 if(ev.ctrlKey||ev.altKey||ev.metaKey)return
 if(['ArrowRight','ArrowDown','ArrowUp','ArrowLeft','Home','End'].includes(ev.key)){
 ev.preventDefault();show(ev.key==='Home'?0:ev.key==='End'?last:index+(['ArrowRight','ArrowDown'].includes(ev.key)?1:-1))
 }else if(ev.code==='Space'&&ev.target.tagName!=='BUTTON'){ev.preventDefault();toggle()}
})
let lock=0,total=0
function scrollable(delta){
 const c=$('card')
 return delta>0?c.scrollTop+c.clientHeight<c.scrollHeight-2:c.scrollTop>1
}
document.addEventListener('wheel',ev=>{
 if(ev.ctrlKey||($('card').contains(ev.target)&&scrollable(ev.deltaY)))return
 const now=performance.now()
 if(now<lock){lock=Math.max(lock,now+100);return}
 total+=ev.deltaY*(ev.deltaMode?35:1)
 if(Math.abs(total)>28){show(index+Math.sign(total));lock=now+600;total=0}
},{passive:true})
let touch,ignoreClickUntil=0
document.addEventListener('click',ev=>{
 if(ev.target.closest('button,[role=slider],a')||performance.now()<ignoreClickUntil||window.getSelection()?.toString())return
 
 const next=index+(ev.clientX<innerWidth/2?-1:1)
 if(next>=0&&next<=last)show(next)
})
document.addEventListener('touchstart',ev=>{touch=ev.touches.length===1?ev.touches[0]:null},{passive:true})
document.addEventListener('touchend',ev=>{
 if(!touch)return
 const dx=touch.clientX-ev.changedTouches[0].clientX,dy=touch.clientY-ev.changedTouches[0].clientY
 const vertical=Math.abs(dy)>Math.abs(dx),delta=vertical?dy:dx
 if(Math.abs(delta)>45&&(!vertical||$('card').scrollHeight<=$('card').clientHeight+1)){ignoreClickUntil=performance.now()+400;show(index+Math.sign(delta))}
 touch=null
})
const requestedCard=Number(location.hash.slice(1))
const deepLink=Number.isInteger(requestedCard)&&requestedCard>0&&requestedCard<=cards.length
if(deepLink)paused=true
show(deepLink?requestedCard-1:0);requestAnimationFrame(tick)
