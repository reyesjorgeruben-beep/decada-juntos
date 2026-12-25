'use strict'
const $=id=>document.getElementById(id)
const {jorge:j,ester:e,both:b,start,end,days}=window.resumen
const num=n=>n.toLocaleString('es-ES',{useGrouping:'always',minimumFractionDigits:Number.isInteger(n)?0:2})
const date=d=>new Date(d+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})
const duo='<img class="duo" src="duo.svg" alt="Un zorro y un delfín">'
const team='<div class="pair"><span>🦊 Jorge</span><span>Ester 🐬</span></div>'
const cards=[]
const messages=j.messages+e.messages
const wordMillions=((j.words+e.words)/1e6).toFixed(1).replace('.',',')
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
 add('<h2>'+title+'</h2><div class="rank '+(icon?'emojis':'')+'">'+list(b,'Entre los dos',3)+'<div class="split">'+list(j,'Jorge',5)+list(e,'Ester',5)+'</div></div>'+(icon?'<p>¡Estamos sincronizados!<br>El <b>'+window.resumen.syncPct.toLocaleString('es-ES')+' %</b> de las veces nos respondemos con el mismo emoji.</p>':field==='topWords'?'<p>Hemos usado <b>'+num(window.resumen.distinct)+' palabras distintas</b><br>Aunque el diccionario diga que solo '+num(window.resumen.recognized)+' de ellas existen 🙄</p>':''),16)
}
add(duo+'<h1>Década<br>Juntos<br>Wrapped</h1><p>'+date(start)+' — '+date(end)+'</p>',10,'Empezar')

const {wait,music,tense}=window.resumen
const tenses=['En el pasado','En el presente','En el futuro','En universos paralelos']
const most=tense.indexOf(Math.max(...tense)),least=tense.indexOf(Math.min(...tense))
const eras=[...new Set(music.artists.map(a=>a.year))]
const timeline='<div class="eras">'+eras.map(year=>'<div><b>'+year+'</b><span>'+music.artists.filter(a=>a.year===year).map(a=>a.name).join(' · ')+'</span></div>').join('')+'</div>'
const rounds=[
 {question:'¿Cuántas veces me ha tenido que esperar Estercita?',answers:['20 veces','50 veces','100 veces 🤨','200 veces 😡'],correct:[20,50,100,200].indexOf(wait.ester),icon:'⌚',fact:'En cambio, Jorge solo tuvo que esperar '+wait.jorge+' veces. Y no puedo poner la excusa de que me estaba peinando. 🤷‍♂️'},
 {question:'¿Cuál de estas cuatro comidas se repite más cuando preguntamos qué hay para comer?',answers:['Tortilla de patata','Lentejas','Guisantes','Ensalada'],correct:1,icon:'🥄',fact:'Si quieres las comes y si no… también.'},
 {question:'¿En qué pensamos más?',answers:tenses,correct:most,icon:'🔮',fact:'Más que en el futuro, ¡y eso que hemos dicho <b>mañana</b> '+num(music.tomorrow)+' veces.'},
 {question:'¿Qué emoji superó los 30.000 envíos?',answers:['🥺','😍','😂','🤗'],correct:2,icon:'💬',fact:'31.851 veces. ¡Casi 15 carcajadas por día de chat!'},
 {question:'¿Cuántas veces hemos hablado de música?',answers:[128,246,music.count,512].map(n=>n+' veces'),correct:2,icon:'🎧',fact:'¿Cuándo aparecieron por primera vez en nuestro chat?'}
]
const picks=[]
function trivia(i){
 const q=rounds[i]
 const counter='<div class="quizCount">¿Te acuerdas?</div>'
 add('<div class="quiz">'+counter+'<h2>'+q.question+'</h2>'+q.answers.map((a,k)=>'<button data-answer="'+k+'">'+a+'</button>').join('')+'</div>',25,'Ver respuesta')
 add(counter+'<div class="icon">'+q.icon+'</div><p id="verdict">La respuesta era…</p><h2>'+q.answers[q.correct]+'</h2>'+(q.fact?'<p>'+q.fact+'</p>':'')+(i===4?timeline:''),i===4?18:13)
 cards.at(-2).round=cards.at(-1).round=i
}
function setupTrivia(){
 const i=cards[index].round
 const question=rounds[i]
 if($('verdict'))$('verdict').textContent=picks[i]===undefined?'La respuesta era…':picks[i]===question.correct?'¡Acertaste!':'La respuesta era…'
 for(const el of document.querySelectorAll('[data-answer]')){
  el.onclick=()=>{picks[i]=+el.dataset.answer;show(index+1)}
 }
}


ask('🦜','¿Quién es<br>más cotorro?')
result(winner('messages')+' se lleva el premio',bar('messages','Mensajes')+bar('words','Palabras')+bar('emojiCount','Emojis'),'A 250 palabras por página, llenaríamos <b>'+num(Math.round((j.words+e.words)/250))+' páginas</b>. ¡Casi 15 libros de 300 páginas!')
trivia(1)
ask('🌅','¿Quién abre el día?<br>¿Y quién lo cierra?')
const {opening,closing}=window.resumen
const hhmm=m=>[Math.floor(m/60)%24,m%60].map(n=>String(n).padStart(2,'0')).join(':')
const span=closing-opening
const duration=span%60===30?Math.floor(span/60)+' horas y media':Math.floor(span/60)+' h '+span%60+' min'
result('Un día entre los dos',bar('first','Abre el día')+bar('last','Cierra el día'),'De media, empezamos a hablar a las <b>'+hhmm(opening)+'</b> y acabamos a las <b>'+hhmm(closing)+'</b>.<br>¡Eso son <b>'+duration+'</b> de cháchara!')

const cal=window.resumen.calendar
ask('🔥','¿Cuál ha sido nuestra racha más larga?')
add('<h2>Nuestra mejor racha</h2><div class="streak">'+cal.longest+'<span>🔥</span></div><h2>días seguidos</h2><p>¡Y sin escudos de Duolingo!</p><p>Del '+date(cal.from)+' al '+date(cal.until)+'</p><div class="totals"><div><b>'+num(days)+'</b> días con mensajes</div><div><b>'+num(cal.silent)+'</b> días sin mensajes</div></div><p>¡Nos escribimos el <b>'+Math.round(100*days/(days+cal.silent))+' % de los días</b>!</p>',13)
ask('🤐','¿Cuánto podemos aguantar sin hablarnos?')
add('<h2>Como mucho…</h2><div class="streak frozen">'+cal.dry+'<span>🥶</span></div><h2>días sin hablarnos</h2><p>Nuestra mejor racha hablando duró <b>'+num(cal.longest/cal.dry)+' veces más</b>.</p>',10)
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
 if(manual&&!paused)toggle(false)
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

trivia(0)
const hours=window.resumen.hours
const order=Array.from({length:24},(_,i)=>(i+7)%24)
const maxHour=Math.max(...hours)
const clock=h=>String(h).padStart(2,'0')+':00'
const columns=order.map((h,i)=>'<div data-slot="'+i+'" style="--height:'+hours[h]/maxHour*100+'%;--warm:'+Math.round(100*Math.max(0,Math.min(1,(16-i)/10)))+'%"><i></i><small>'+(i%4===0?clock(h).slice(0,2):'')+'</small></div>').join('')
ask('⏰','¿A qué hora hablamos más?')
add('<h2>De medianoche a la una</h2><div class="sky"><span>☀️</span><span>🌙</span></div><div id="hours" tabindex="0" role="slider" aria-label="Hora del día" aria-valuemin="1" aria-valuemax="24">'+columns+'</div><div id="hourText"></div><p>Más de uno de cada ocho mensajes llegó entre las doce y la una de la noche.</p>',16)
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
  if(manual&&!paused)toggle(false)
 }
 select(slot,false)
 chart.onclick=ev=>{const target=ev.target.closest('[data-slot]');if(target)select(+target.dataset.slot)}
 chart.onkeydown=ev=>{
  if(['ArrowRight','ArrowLeft'].includes(ev.key)){ev.preventDefault();ev.stopPropagation();select(slot+(ev.key==='ArrowRight'?1:-1))}
 }
}

ask('⏳','¿Quién tarda más en contestar?')
result((j.reply>e.reply?'Jorge':'Ester')+' tarda más',bar('reply','Media')+bar('quick','En 1 min o menos'),'¡'+fastest+' gana por '+Math.abs(j.reply-e.reply).toFixed(1).replace('.',',')+' minutos! Casi lo que dura una canción.' )


const chat=window.resumen.chat
const recordTime=Math.floor(chat.record/60)+' h '+chat.record%60+' min'
ask('📱','¿Cuánto tiempo nos quedamos embobados mirando el móvil?')
add('<h2>Cuando nos ponemos a hablar…</h2><div class="chatAverage">'+chat.average.toLocaleString('es-ES')+' min</div><p>de media por conversación</p><div class="totals chatStats"><div><b>'+recordTime+'</b>La más larga</div><div><b>'+chat.isolated.toLocaleString('es-ES')+' %</b>Mensajes sueltos</div></div><p>Nos llevaría <b>'+num(Math.round(chat.minutes/60))+' horas</b> (casi 70 días) sin parar ponernos al día.</p>',16)
trivia(2)
ask('✍️','¿Quién escribe palabras más largas?')
result(winner('avgLength')+' gana por poco',bar('avgLength','Caracteres por palabra')+bar('perMessage','Palabras por mensaje'),'Nuestra palabra más larga tiene <b>'+window.resumen.longest.length+' letras</b><span class="longest">'+window.resumen.longest.replace(/^(.{18})/,'$1<wbr>')+'</span>')
ask('💬','¿Qué palabras nos delatan?')
ranking('topWords','Nuestro diccionario')
trivia(3)

ranking('topEmoji','Sin decir ni una palabra',true)
ask('👀','¿De quién cotilleamos más?')
ranking('topNames','Los nombres que más se repiten')
trivia(4)
ask('🕒','¿Sabes qué hora es?')
add('<div class="big">36</div><h2>Lo hemos escrito '+num(b.n36)+' veces</h2>'+team+bar('n36','Veces')+bar('love','Te amo<br>'+num(b.love))+bar('quiero','Te quiero<br>'+num(b.quiero))+'<p>Un te quiero al día nos duraría casi '+Math.round(b.quiero/365)+' años.</p>',17)
function cloud(){
 const seen=new Set()
 const words=b.topWords.filter(([w])=>{
  const key=w.replace(/(.)\1+$/u,'$1')
  if(w==='36'||w==='jajaja'||seen.has(key))return false
  seen.add(key)
  return true
 })
 const groups=[words.slice(0,20),b.topEmoji.filter(([v])=>v!=="❤").slice(0,15)]
 const coords=[
 [119,133],[267,161],[72,53],[34,215],[139,249],[270,40],[243,205],[140,202],[209,72],[242,250],
 [121,26],[152,80],[295,66],[64,253],[316,224],[188,39],[192,167],[321,123],[25,57],[119,156],
 [56,132],[193,128],[139,54],[38,34],[326,164],[102,87],[85,210],[195,212],[307,192],[328,51],
 [234,108],[264,19],[285,236],[166,107],[38,237]]
 return '<svg class="cloud" viewBox="-18 -10 397 290" role="img" aria-label="36 · Las veinte palabras y los quince emojis favoritos"><path fill="white" fill-opacity=".17" stroke="none" d="M19 5 C42 -4 73 -9 102 -9 C150 -9 154 12 179 12 C206 12 216 -9 280 -9 C332 -9 354 2 349 40 C345 77 342 97 310 87 C285 79 261 82 259 94 C258 101 271 96 294 96 C344 96 377 129 377 179 C377 248 325 279 251 279 C213 279 198 261 174 261 C150 261 135 279 87 279 C18 279 -20 267 -15 221 C-11 184 -5 167 26 173 C53 178 80 178 80 169 C80 159 56 165 44 159 C29 152 27 142 27 126 C27 105 36 94 52 92 C66 90 81 94 81 84 C81 73 59 72 33 82 C6 93 -5 78 -9 50 C-12 26 -6 15 19 5Z"/>' +groups.map((group,g)=>group.map(([v,n],i)=>{
 const [x,y]=coords[g*20+i]
 const ratio=(n-group.at(-1)[1])/(group[0][1]-group.at(-1)[1])
 const size=g?16+15*Math.sqrt(ratio):14+20*ratio
 const color=g?'#ff648a':i%3===0?'white':x<210?'#ffb478':'#78d8ff'
 return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="'+size+'"><title>'+num(n)+'</title>'+v+'</text>'
 }).join('')).join('')+'</svg>'
}
const ceiling=Math.max(...j.hours,...e.hours)
const splitHours=order.map((h,i)=>'<div data-hour="'+h+'" title="'+clock(h)+' · Jorge '+num(j.hours[h])+' · Ester '+num(e.hours[h])+'"><i style="height:'+48*j.hours[h]/ceiling+'%"></i><b style="height:'+48*e.hours[h]/ceiling+'%"></b><small>'+(i%4===0?clock(h).slice(0,2):'')+'</small></div>').join('')
add('<section class="recap"><h3>Década Juntos Wrapped</h3><h1>'+num(messages)+'</h1><p>mensajes entre los dos</p><h2>'+wordMillions+' M</h2><p>de palabras</p>'+cloud()+'<div class="legendDuo"><span>🦊</span><span>🐬</span></div><div class="mirrored" tabindex="0" role="group" aria-label="Mensajes por hora de Jorge arriba y de Ester abajo">'+splitHours+'</div></section>',15,'Volver a empezar')

let index=0,elapsed=0,previous=performance.now(),paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const last=cards.length-1
const segments=cards.map((_,i)=>{const s=document.createElement('span');if(cards[i].round!==undefined)s.className='triviaSegment';s.append(document.createElement('i'));$('track').append(s);return s.firstChild})
const files=['olivia.mp3','walls.mp3']
const musicStart=cards.findIndex(c=>c.round===4)
const player=new Audio()
player.loop=true
let muted=false,active=-1,needsTap=false
function soundLabel(){
 $('sound').textContent=muted||player.paused?'♫':'♬'
 $('sound').setAttribute('aria-label',muted||player.paused?'Activar música':'Silenciar música')
 $('sound').setAttribute('aria-pressed',String(!muted&&!player.paused))
}
function soundtrack(){
 const next=index>=musicStart?1:0
 if(paused||document.hidden||muted){player.pause();soundLabel();return}
 if(next!==active){
  const src=files[next]
  player.src=src.startsWith('data:')?src:src+'?v=2'
  active=next
 }
 if(player.paused)player.play().catch(err=>{
  if(err.name==='NotAllowedError'&&index===0&&!paused&&!muted){
   needsTap=true
   $('action').textContent='Empezar con música'
   $('play').innerHTML='▶'
   $('play').setAttribute('aria-label','Reproducir con música')
  }
  soundLabel()
 })
}
player.onpause=soundLabel
player.onplaying=()=>{
 if(needsTap){
  needsTap=false
  previous=performance.now()
  $('action').textContent=cards[index].action
  sync()
 }
 soundLabel()
}
$('sound').onclick=()=>{
 if(needsTap){soundtrack();return}
 if(paused){muted=false;toggle();return}
 muted=!player.paused
 soundtrack()
}
function unlock(ev){
 if(ev.target.closest('#sound,#play')||ev.code==='Space')return
 if(!muted&&!paused&&player.paused)soundtrack()
}
document.addEventListener('click',unlock,true)
document.addEventListener('keydown',unlock,true)
document.addEventListener('touchend',unlock,true)
document.addEventListener('visibilitychange',soundtrack)
function sync(){
 soundtrack()
 const label=paused?'Reproducir':'Pausar'
 $('play').setAttribute('aria-label',label)
 $('play').title=label
 $('play').innerHTML=paused?'▶':'Ⅱ'

}
let outgoing
function prepareTransition(next){
 const panel=$('glass'),content=$('card')
 outgoing?.remove()
 for(const el of [panel,content])el.getAnimations().forEach(a=>a.cancel())
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const rise=next===index+1 && cards[index].round!==undefined && cards[next].round===undefined
 if((!rise&&cards[next].round===undefined)||!content.firstChild||next===index)
  return ()=>content.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:380})
 const dir=next>index?1:-1
 const old=panel.cloneNode(true)
 old.removeAttribute('id')
 old.className='outgoing'
 old.firstElementChild.className='oldContent'
 old.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
 old.inert=true
 old.setAttribute('aria-hidden','true')
 Object.assign(old.style,{top:panel.offsetTop+'px',left:panel.offsetLeft+'px',width:panel.offsetWidth+'px',height:panel.offsetHeight+'px'})
 panel.before(old)
 old.firstElementChild.scrollTop=content.scrollTop
 outgoing=old
 if(rise)return ()=>{
  const exit=old.animate([{transform:'none',opacity:1},{transform:'translateY(-3%) scale(.96)',opacity:.9,offset:.46},{transform:'translateY(-8%) scale(.88)',opacity:0}],{duration:630,easing:'ease-in-out',fill:'forwards'})
  exit.onfinish=()=>old.remove()
  panel.animate([{transform:'translateY(94%) scale(1.24)',opacity:0},{transform:'translateY(47%) scale(1.16)',opacity:.86,offset:.32},{transform:'translateY(9%) scale(1.055)',opacity:1,offset:.65},{transform:'translateY(0) scale(1)',opacity:1}],{duration:780,easing:'cubic-bezier(.42,0,.29,1)'})
 }
 const pose=(x,angle,scale)=>'perspective(1000px) translateX('+dir*x+'%) rotateY('+dir*angle+'deg) rotateZ('+dir*angle*.32+'deg) scale('+scale+')'
 return ()=>{
  const exit=old.animate([{transform:'none',opacity:1},{transform:pose(-38,17,.84),opacity:.65,offset:.55},{transform:pose(-76,32,.73),opacity:0}],{duration:430,easing:'cubic-bezier(.45,0,.68,1)',fill:'forwards'})
  exit.onfinish=()=>old.remove()
  panel.animate([{transform:pose(86,-31,.8),opacity:0},{transform:pose(54,-19,.9),opacity:1,offset:.31},{transform:pose(-1.6,1,1),offset:.85},{transform:'none'}],{duration:590,easing:'cubic-bezier(.31,.08,.23,1)'})
 }
}
// Reveal the cover in offset courses, then remove the temporary mask.
let clearIntro=()=>{}
function buildCover(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const panel=$('glass'),ns='http://www.w3.org/2000/svg'
 const svg=document.createElementNS(ns,'svg')
 svg.style.cssText='position:absolute;width:0;height:0;pointer-events:none'
 const mask=document.createElementNS(ns,'clipPath')
 mask.id='courses'
 mask.setAttribute('clipPathUnits','objectBoundingBox')
 svg.append(mask)
 document.body.append(svg)
 const overlay=document.createElement('div')
 overlay.style.cssText='position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none'
 panel.append(overlay)
 panel.style.clipPath='url(#courses)'
 const timers=[]
 for(let row=0;row<10;row++)for(let col=0;col<4+row%2;col++){
  const left=(col-row%2*.5)/4,top=(9-row)/10
  const brick=document.createElement('i')
  brick.style.cssText='position:absolute;left:'+100*left+'%;top:'+100*top+'%;width:25%;height:10%;border:2px solid transparent;border-radius:10px;background:'+(row%2===col%2?'#ff964a':'#48baff')+' padding-box;opacity:0'
  overlay.append(brick)
  timers.push(setTimeout(()=>{
   const rect=document.createElementNS(ns,'rect')
   for(const [k,v] of Object.entries({x:left-.001,y:top-.001,width:.252,height:.102}))rect.setAttribute(k,v)
   mask.append(rect)
   brick.animate([{opacity:.95,transform:'scale(.84)'},{opacity:.64,transform:'scale(1)',offset:.35},{opacity:0,transform:'scale(1)'}],{duration:480,easing:'ease-out'})
  },row*112+col*44))
 }
 clearIntro=()=>{timers.forEach(clearTimeout);panel.style.clipPath='';overlay.remove();svg.remove();clearIntro=()=>{}}
 timers.push(setTimeout(clearIntro,1750))
}
function show(n){
 clearIntro()
 const next=Math.max(0,Math.min(last,n))
 const animate=prepareTransition(next)
 index=next
 elapsed=0;previous=performance.now()
 const c=cards[index]
 if(index===0)picks.length=0
 $('card').innerHTML=c.content
 const plot=document.querySelector('.mirrored')
 if(plot){
  const legend=document.querySelector('.legendDuo'),initial=legend.innerHTML
  let selected=-1
  const compare=h=>{
   selected=h===selected?-1:h
   for(const col of plot.children)col.style.opacity=selected<0||+col.dataset.hour===selected?1:.48
   legend.innerHTML=selected<0?initial:'<span>🦊 '+num(j.hours[h])+'</span><b style="color:white">'+clock(h)+'</b><span>'+num(e.hours[h])+' 🐬</span>'
  }
  plot.onclick=ev=>{const el=ev.target.closest('[data-hour]');if(el)compare(+el.dataset.hour)}
  plot.onkeydown=ev=>{if(['ArrowLeft','ArrowRight'].includes(ev.key)){ev.stopPropagation();ev.preventDefault();compare(selected<0?7:(selected+(ev.key==='ArrowRight'?1:23))%24)}}
 }
 setupWeeks()
 setupHours()
 setupTrivia()
 $('card').scrollTop=0
 $('position').textContent=(index+1)+' / '+cards.length
 $('prev').disabled=!index
 $('next').disabled=index===last
 $('action').textContent=c.action
 segments.forEach((s,i)=>s.style.transform='scaleX('+(i<index?1:0)+')')
 animate?.()
 sync()
}
function toggle(manual=true){paused=!paused;document.body.classList.toggle("paused",manual&&paused);previous=performance.now();sync()}
$('play').onclick=()=>needsTap?soundtrack():toggle()
$('prev').onclick=()=>show(index-1)
$('next').onclick=()=>show(index+1)
$('action').onclick=()=>show(index===last?0:index+1)
document.addEventListener('visibilitychange',()=>previous=performance.now())
function tick(now){
 if(!document.hidden&&!paused&&!needsTap&&(index!==last||elapsed<cards[last].ms)){
   elapsed+=Math.max(0,now-previous)
   const fraction=Math.min(elapsed/cards[index].ms,1)
   segments[index].style.transform='scaleX('+fraction+')'
   if(fraction===1&&index<last)show(index+1)
   else if(fraction===1)elapsed=cards[last].ms // Hold the final card without pausing the soundtrack.
 }
 previous=now;requestAnimationFrame(tick)
}
document.addEventListener('keydown',ev=>{
 if(ev.ctrlKey||ev.altKey||ev.metaKey)return
 if(['ArrowRight','ArrowDown','ArrowUp','ArrowLeft','Home','End'].includes(ev.key)){
 ev.preventDefault();show(ev.key==='Home'?0:ev.key==='End'?last:index+(['ArrowRight','ArrowDown'].includes(ev.key)?1:-1))
 }else if(ev.code==='Space'&&ev.target.tagName!=='BUTTON'){ev.preventDefault();needsTap?soundtrack():toggle()}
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
 if(ev.target.closest('button,[role=slider],a,.mirrored')||performance.now()<ignoreClickUntil||window.getSelection()?.toString())return
 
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
show(deepLink?requestedCard-1:0);if(index===0)buildCover();requestAnimationFrame(tick)

