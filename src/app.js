'use strict'
const {lessons,field,ref,extra,words}=DB
const $=id=>document.getElementById(id)
const root=$('root')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const norm=s=>s.toLowerCase().trim().replace(/[.,!?¿¡…:;]/g,'').replace(/\s+/g,' ')
const fold=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const shuffle=items=>{
 const a=[...items]
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
const pad=n=>String(n).padStart(2,'0')
const day=()=>{
 const d=new Date()
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
}
const fmt=d=>new Date(d*86400000).toLocaleDateString('de-AT',{timeZone:'UTC',day:'numeric',month:'short'})
const start=Date.UTC(2026,11,16)/86400000
const deadline=start+47
const storageKey='camino.ec.v2'
const blank=()=>({version:2,steps:{},cards:{},fields:{},notes:{},scores:{},pace:60,rate:.87,current:0,checkpoint:{},listening:{}})
let S=blank(),stored=true
try{Object.assign(S,JSON.parse(localStorage.getItem(storageKey)||'{}'))}catch{stored=false}
function save(){
 try{localStorage.setItem(storageKey,JSON.stringify(S));stored=true}
 catch{stored=false;notice('Speichern blockiert. Sichere deinen Stand über Einstellungen.')}
}
let noticeTimer
function notice(msg){
 $('toast').textContent=msg
 $('toast').style.display='block'
 clearTimeout(noticeTimer)
 noticeTimer=setTimeout(()=>$('toast').style.display='none',3600)
}
const paths={
 home:'M3 11 12 3l9 8v10h-6v-7H9v7H3z',
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 talk:'M4 4h16v13H9l-5 4zM8 9h8m-8 4h5',
 cards:'M6 17 2 6l12-4 1 3M8 8h13v13H8zM12 13h5m-5 4h3',
 book:'M2 5q5-3 10 0 5-3 10 0v15q-5-3-10 0-5-3-10 0zM12 5v15',
 tune:'M3 7h3m5 0h10M3 17h10m5 0h3M6 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M13 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
 right:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6-6-6 6 6 6',
 arrow:'m9 6 6 6-6 6', check:'m4 12 5 5L20 6',
 hear:'M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2zm16 0a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2z',
 mic:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11q0 7 7 7t7-7m-7 7v4',
 clock:'M12 7v5l3 2M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0',
 play:'M6 3 21 12 6 21z'
}
const icon=k=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const btn=(label,fn,cl='')=>`<button class="${cl}" onclick="${fn}">${label}</button>`
const link=(label,to,cl='primary')=>btn(label,`go('${to}')`,cl)
const back=(name,to)=>`<div>${link(icon('back')+name,to,'plain')}</div>`
const bar=(n,max)=>`<progress value="${n}" max="${max}" aria-label="Fortschritt"></progress>`
const entry=(num,title,sub,fn,cl='')=>btn(`<span class="dot ${cl}">${num}</span><span class="grow">${title}<span class="sub">${sub}</span></span>${icon('arrow')}`,fn,'entry')
const nav=[['heute','Heute','home'],['plan','Kurs','map'],['escucha','Hören','hear'],['reden','Sprechen','talk'],['karten','Karten','cards'],['buch','Wissen','book']]
const modules=[
 ['Erste Kontakte','Begrüßen, nachfragen und ankommen','Stell dich ohne Hilfe vor und reagiere auf zwei Fragen.'],
 ['Quito auf eigene Faust','Orientierung, Zimmer und Verkehr','Kläre am falschen Bussteig, wie du noch ans Ziel kommst.'],
 ['Essen und einkaufen','Wünsche, Mengen und Preise','Bestelle ein Gericht und löse ein Problem mit der Rechnung.'],
 ['Menschen kennenlernen','Freunde, Alltag und Einladungen','Erzähle von deinem Leben und stelle drei echte Rückfragen.'],
 ['Durch die Anden','Pläne, Bedingungen und Alternativen','Organisiere einen Ausflug neu, weil sich das Wetter ändert.'],
 ['Geschichten erzählen','Vergangenheit in drei Perspektiven','Erzähle eine Geschichte mit Hintergrund, Wendung und Schluss.'],
 ['Wenn etwas schiefgeht','Probleme erklären und Lösungen finden','Beschreibe einen Verlust und gib die Antwort an andere weiter.'],
 ['Ohne Drehbuch','Wünsche, Meinungen und Zukunft','Vertritt eine Meinung und führe ein fünfminütiges Gespräch.']
]
const titles=['Wörter & Klang','Grammatik','Satzbau','Hörverstehen','Rollenspiel','Frei sprechen']
const times={25:[3,3,4,4,5,6],60:[8,7,10,8,12,15],90:[12,12,14,12,20,20]}
const complete=i=>titles.every((_,j)=>S.steps[i+'-'+j])
const firstStep=i=>Math.max(0,titles.findIndex((_,j)=>!S.steps[i+'-'+j]))
const completed=()=>lessons.filter((_,i)=>complete(i)).length
const nextLesson=()=>!complete(S.current)?S.current:lessons.findIndex((_,i)=>!complete(i))
const nextField=()=>field.findIndex((_,i)=>!S.fields[i])
const bookItems=[]
function addCard(es,de,group){
 const id=bookItems.findIndex(x=>x.es===es&&x.de===de)
 if(id!==-1)return id
 return bookItems.push({es,de,group})-1
}
lessons.forEach((l,i)=>{
 l.ids=[...l.words,...l.dialog.flatMap(([a,b,c,d])=>[[a,b],[c,d]])].map(([s,g])=>addCard(s,g,'Lektion '+(i+1)))
})
const groups=words.map(([t,items])=>[t,items.map(([a,b])=>addCard(a,b,t))])
/* NEWS */
/* LISTENING */
const due=()=>Object.keys(S.cards).map(Number).filter(n=>S.cards[n].due<=day()).sort((a,b)=>S.cards[a].due-S.cards[b].due)
function enroll(n){if(!S.cards[n])S.cards[n]={due:day(),level:0}}
let sounds=[],generation=0,recording,clip,clock
const listen=(text,label='')=>`<button class="${label?'':'icon'}" aria-label="${label||'Anhören'}" onclick="speak(${sounds.push(text)-1})">${icon('sound')}${label}</button>`
function speak(n,slow=false){
 const noVoice=()=>notice('Kein Ton. Nutze den Lesetext oder aktiviere eine spanische Systemstimme.')
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return noVoice()
 const synth=speechSynthesis
 synth.cancel()
 const u=new SpeechSynthesisUtterance(sounds[n])
 const all=synth.getVoices()
 const v=['es-EC','es-CO','es-MX','es-US','es'].map(l=>all.find(x=>x.lang.replace('_','-').startsWith(l))).find(Boolean)
 if(all.length&&!v)return noVoice()
 if(v)u.voice=v
 u.lang=v?.lang||'es-EC'
 u.rate=slow?Math.max(.5,S.rate*.72):S.rate
 u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))noVoice()}
 synth.speak(u)
}
const mic=()=>`<div id="record">${btn(icon('mic')+'Aufnehmen','capture()')}</div>`
function endCapture(){
 if(recording?.state==='recording')recording.stop()
 recording?.stream.getTracks().forEach(t=>t.stop())
 recording=null
}
async function capture(){
 const place=$('record'),g=generation
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return notice('Mikrofon hier nicht verfügbar. Sprich laut und nutze den Selbstvergleich.')
 place.textContent='Mikrofon wird angefragt …'
 let stream
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true})
  if(g!==generation||!place.isConnected){stream.getTracks().forEach(t=>t.stop());return}
  const rec=new MediaRecorder(stream),parts=[]
  recording=rec
  rec.ondataavailable=e=>parts.push(e.data)
  rec.onstop=()=>{
   stream.getTracks().forEach(t=>t.stop())
   if(g!==generation||!place.isConnected)return
   if(clip)URL.revokeObjectURL(clip)
   clip=URL.createObjectURL(new Blob(parts,{type:rec.mimeType}))
   place.innerHTML=`<audio controls src="${clip}"></audio>`+btn('Neu aufnehmen','capture()')+`<a href="${clip}" download="Camino-${day()}.${rec.mimeType.includes('mp4')?'m4a':'webm'}">Speichern ↓</a>`
  }
  rec.start()
  place.innerHTML=btn('● Aufnahme stoppen','endCapture()','sun')
 }catch{
  stream?.getTracks().forEach(t=>t.stop())
  place.innerHTML=btn('Erneut versuchen','capture()')+' Kein Mikrofonzugriff. Du kannst ohne Aufnahme weiterüben.'
 }
}
function cleanup(){
 generation++
 endCapture()
 if(clip)URL.revokeObjectURL(clip)
 clip=null
 clearInterval(clock);clock=null
 window.speechSynthesis?.cancel()
 sounds=[]
}
function go(path){
 if(location.hash==='#'+path)render()
 else location.hash=path
}
function render(){
 cleanup()
 const [page,x,y]=location.hash.slice(1).split('/')
 const i=+x||0,j=+y||0
 const section=({noticias:'plan',artikel:'plan',lektion:'plan',feld:'reden',szene:'reden',plus:'reden',check:'reden',review:'karten',verben:'buch',wissen:'buch',escucha:'escucha'})[page]||page||'heute'
 $('nav').innerHTML=nav.map(([url,label,k])=>`<a ${url===section?'class="active" aria-current="page"':''} href="#${url}">${icon(k)}${label}</a>`).join('')
 $('prefs').innerHTML=icon('tune')
 const routes={noticias:()=>newsPage(i),artikel:()=>article(i,j),escucha:()=>listeningPage(x,y),szene:()=>scenes[i]?scene(i):talk(),plan,reden:talk,karten:cards,buch:book,setup:setup,review:review,verben:verbs,
  lektion:()=>lessons[i]&&titles[j]?lesson(i,j):plan(),feld:()=>field[i]?fieldPage(i):talk(),
  plus:()=>extra[i]?extraPage(i):talk(),check:()=>modules[i]?checkPage(i):talk()}
 root.innerHTML=(Object.hasOwn(routes,page)?routes[page]:home)()
 if(!stored)root.insertAdjacentHTML('afterbegin','<p class="warn">Speicher blockiert. Fortschritt bitte vor dem Schließen exportieren.</p>')
 root.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function home(){
 const i=nextLesson(),k=nextField(),l=lessons[i],j=firstStep(i),d=completed()
 const [phrase,trans]=l?l.dialog[Math.floor(j/2)].slice(2):['¡Lo logré!','Ich habe es geschafft!']
 return `<section class="hero">${$('land').innerHTML}<div class="heroText">
 <small class="eyebrow">Spanisch für Ecuador &nbsp; / &nbsp; ${l?'Lektion '+pad(i+1):'Freies Training'}</small>
 <h1>${!d&&i===0?'¡Hola, Blerta!':l?l.title:'¡Vamos a hablar!'}</h1>
 <p>${l?(i===0?'Stell dich vor, erzähl, woher du kommst, und frag dein Gegenüber zurück.':l.task):'Erzähl deine Geschichte und reagiere auf überraschende Rückfragen.'}</p>
 ${link((l?(j||complete(i)?'Weiterlernen':'Lektion starten'):'Gespräch starten')+icon('right'),l?'lektion/'+i+'/'+j:'feld/'+Math.max(0,k))}</div></section>
 <div class="grid"><div class="stack">
 <section class="card stack"><div class="spread"><h2>Dein Lernplan</h2>${link(icon('clock')+S.pace+' Min.','setup','plain')}</div>
 ${l?`<p class="muted">${l.title} · ${l.theme}</p><div class="list">${titles.map((t,r)=>entry(S.steps[i+'-'+r]?icon('check'):pad(r+1),t+' · '+times[S.pace][r]+' Min.',[l.words.length+' Wörter für heute',l.theme,'Drei Antworten selbst bilden','Eine kurze Sprachnachricht','Drei Gesprächswechsel','Deine eigene Version'][r],`go('lektion/${i}/${r}')`,S.steps[i+'-'+r]?'ok':r===j?'now':'')).join('')}</div>`:fieldList()}
 </section></div>
 <aside class="stack"><section class="card forest stack"><div class="spread"><small>Sag es laut</small>${listen(phrase)}</div><p class="quote" lang="es">${phrase}</p><p class="muted">${trans}</p></section>
 <section class="card stack"><div class="spread"><h3>Dein Kursziel</h3><span class="badge">1. Feb. 2027</span></div>${bar(d,48)}
 <div class="spread"><span>${d} von 48 Lektionen</span>${link('Kurs ansehen '+icon('arrow'),'plan','plain')}</div><p class="dim">${schedule()}</p></section>
 ${newsTeaser()}
 ${listenTeaser()}
 <section class="card stack"><h3>${due().length?due().length+' Karten fällig':'Wiederholen'}</h3>
 <p class="muted">${due().length?'Ruf die Antwort ab, bevor du nachsiehst.':'Wörter und Sätze aus deinen Lektionen kommen in deinen persönlichen Stapel.'}</p>
 ${link(due().length?'Jetzt abfragen':'Karten entdecken',due().length?'review':'karten','')}</section>
 <details class="card"><summary>So nutzt du Camino</summary>${how()}</details>
 </aside></div>`
}
function schedule(){
 const left=deadline-day()+1,remaining=48-completed()
 if(!remaining)return 'Grundkurs geschafft. Nutze die 27 freien Gespräche für den nächsten Schritt.'
 if(left<1)return 'Dein Zieldatum ist vorbei. Alle Lektionen bleiben frei zugänglich.'
 return `${left} Lerntage inklusive heute. ${remaining<=left?'Eine Lektion pro Lerntag reicht.':remaining-left<=left?'Plane an '+(remaining-left)+' Tagen eine zweite Lektion ein.':'Rechnerisch '+(remaining/left).toFixed(1)+' Lektionen täglich. Priorisiere Hören und Sprechen.'}`
}
function how(){
 return `<div class="stack"><p>Starte ohne Vorwissen oder überspringe Bekanntes über den Modulcheck. Pro Tag eine Lektion. Nutze die ersten Minuten jeder Phase zum Wiederholen. Bei 25 Minuten reicht ein Durchgang, bei 60 zwei, bei 90 drei mit neuen Details.</p><p>Sprich Antworten vor dem Lesen laut. Wechsle im zweiten Durchgang Rollen, Orte und Zeiten. Nutze im dritten keine Übersetzung. Höre deine Aufnahme an und verbessere genau eine Stelle.</p>
 <p>Nach sechs Lektionen folgt ein Gespräch ohne Skript. Plane zweimal pro Woche 15–20 Minuten mit einem echten Gegenüber ein. Im Bereich Sprechen findest du Rollenkarten. Alle App-Dialoge sind vorgegeben. Ziel ist selbstständiges Reisespanisch, kein garantiertes Sprachniveau.</p>
 <p>Ohne Stimme auf deinem Gerät? Nutze den Lesetext und lass dir die Nachricht beim nächsten Partnergespräch vorlesen.</p></div>`
}
function plan(){
 const active=Math.floor(nextLesson()/6)
 return `<div class="narrow stack"><small class="eyebrow">16. Dezember – 1. Februar</small><h1>Dein Weg nach Ecuador</h1>
 <p>${schedule()}</p>${bar(completed(),48)}
 <details class="card"><summary>Wie und wie lange üben?</summary>${how()}</details>
 ${modules.map(([name,desc,challenge],m)=>{
 const a=lessons.slice(m*6,m*6+6)
 return `<details class="group" ${m===active?'open':''}><summary><small>Modul ${m+1} · ${fmt(start+m*6)} – ${fmt(start+m*6+5)} · ${a.filter((_,r)=>complete(m*6+r)).length}/6</small><br>${name}</summary>
 <p class="muted">${desc}</p><div class="flex">${m>=5?link("Noticias · "+newsLevels[m-5][0],"noticias/"+(m-5),"plain"):""}${link('Hörlabor · Modul '+(m+1),'escucha/m'+m,'plain')}</div><div class="list">${a.map((l,r)=>{const n=m*6+r;return entry(complete(n)?icon('check'):pad(n+1),l.title,l.theme,`go('lektion/${n}/${firstStep(n)}')`,complete(n)?'ok':n===nextLesson()?'now':'')}).join('')}
 ${entry(icon('mic'),'Modulcheck',challenge,`go('check/${m}')`,S.checkpoint[m]?'ok':'')}</div></details>`
 }).join('')}
 <section class="card stack"><small>2. – 28. Februar</small><h2>27 Tage frei sprechen</h2>${link('Zum Gesprächstraining','reden')}</section></div>`
}
const reply=(s,g)=>`<div class="spread"><div><strong lang="es">${s}</strong><span class="sub">${g}</span></div>${listen(s)}</div>`
const hint=(label,text)=>`<details><summary>${label}</summary>${text}</details>`
const pron=[
 ['A E I O U','Sprich jede Silbe klar. Anders als im Englischen verschluckst du unbetonte Vokale kaum. Das spanische u klingt wie deutsches u oder französisches ou.','Ana, Elena, Lima, Quito, uno.'],
 ['H und J','H ist stumm, j ähnelt dem deutschen ch in Bach. Vor e und i klingt auch g ähnlich wie j.','Hola, hotel, jugo, gente, girar.'],
 ['Ñ und LL','Ñ ähnelt albanischem nj und französischem gn. In vielen Regionen klingt ll wie ein weiches deutsches j. Ecuador hat regionale Varianten.','Mañana, niño, calle, me llamo.'],
 ['R und RR','Nutze das albanische Paar r und rr als Ausgangspunkt. Lies pero mit kurzem Kontakt der Zunge, perro mit mehreren. Am Wortanfang wird r kräftiger gesprochen.','Pero, perro, caro, carro, río.'],
 ['C und Z','In Ecuador klingen c vor e und i sowie z meist wie ein stimmloses s. Qu vor e und i klingt k. Das u bleibt hier stumm.','Centro, cinco, zapato, queso, Quito.'],
 ['Wo ist der Akzent?','Endet ein Wort auf Vokal, n oder s, betone meist die vorletzte Silbe, sonst die letzte. Ein Akzentzeichen hat Vorrang. Vergleiche hablo und habló.','Hablo, habló, café, fácil, español.'],
 ['B und V','B und v stehen für denselben Laut. Zwischen Vokalen berühren sich die Lippen oft nur beinahe. Kein deutsches w erzwingen.','Vivo en Viena. Voy a volver.'],
 ['Im Fluss','Verbinde Endkonsonanten mit dem nächsten Vokal. Hör erst den ganzen Satz. Sprich dann fast gleichzeitig mit der Stimme mit.','Vamos a ir al hotel. ¿Dónde está el autobús?']
]
const bridges=[
 ['Français','Aus -tion wird häufig -ción. Vergleiche nation und nación, information und información. Achtung bei pourtant. Por tanto bedeutet folglich, für dennoch sagst du sin embargo.'],
 ['Shqip','Wie bei flas, flet, flasim verrät die Endung oft die Person. Probiere hablo, hablas, hablamos ohne yo, tú, nosotros. Der Artikel steht im Spanischen vor dem Nomen, etwa el libro und la casa.'],
 ['English','Vertraute Endungen helfen. Possible wird posible, important wird importante. Vorsicht bei actual (gegenwärtig), sensible (sensibel), embarazada (schwanger) und asistir a (teilnehmen an).'],
 ['Deutsch','Nutze „mir gefällt“ als Muster für me gusta. In porque-Sätzen bleibt das Verb oft früh im Satz. Porque tengo tiempo entspricht „weil ich Zeit habe“.'],
 ['Français','Imparfait und imperfecto helfen beim Hintergrund. Für einzelne abgeschlossene Schritte übe besonders das spanische Indefinido. Je suis partie → salí, je suis arrivée → llegué.'],
 ['Shqip','Der Wechsel vom Wunsch zur Tätigkeit einer anderen Person ist dir vertraut. Vergleiche dua të vish mit quiero que vengas. Bei nur einem Subjekt heißt es quiero viajar.']
]
function lesson(i,j){
 S.current=i;save()
 const l=lessons[i]
 return `<div class="narrow stack"><div class="spread">${link(icon('back')+'Kurs','plan','plain')}<small>Lektion ${pad(i+1)} · ${times[S.pace][j]} Min.</small></div>
 <h1>${l.title}</h1>
 <div class="stage">${titles.map((t,r)=>`<button aria-label="${t}" title="${t}" class="${j===r?'current':S.steps[i+'-'+r]?'done':''}" onclick="go('lektion/${i}/${r}')"></button>`).join('')}</div>
 <section class="card stack"><small class="eyebrow">Schritt ${j+1} / 6 · ${titles[j]}</small>
 ${[study,grammar,buildSentence,hearing,dialogue,free][j](i)}
 <div class="spread noprint">${j?link('Zurück','lektion/'+i+'/'+(j-1),'plain'):'<span></span>'}
 ${btn((j===5?'Lektion abschließen':'Weiter')+icon('right'),`finish(${i},${j})`,'primary')}</div>
 </section>${i>=30?newsTeaser(i):""}${j<5?'<p class="dim">„Weiter“ markiert diesen Schritt als bearbeitet. Du kannst jederzeit zurückkehren.</p>':''}</div>`
}
function finish(i,j){
 S.steps[i+'-'+j]=true
 const ids=lessons[i].ids
 if(j===0)ids.slice(0,lessons[i].words.length).forEach(enroll)
 if(j===4)ids.slice(lessons[i].words.length).forEach(enroll)
 save()
 if(j<5)return go('lektion/'+i+'/'+(j+1))
 if(!complete(i))return go('lektion/'+i+'/'+firstStep(i))
 const m=Math.floor(i/6)
 if(lessons.slice(m*6,m*6+6).every((_,r)=>complete(m*6+r))&&!S.checkpoint[m])return go('check/'+m)
 go('heute')
}
function study(i){
 const l=lessons[i],p=pron[i%8]
 return `<h2>${l.theme}</h2><p>Hör zu, sprich nach und ändere ein Detail. Heute schaffst du das:</p>
 <div class="note">${reply(...l.dialog[0].slice(2))}</div>
 <div class="list">${l.words.map(w=>'<div style="padding:10px 0">'+reply(...w)+'</div>').join('')}</div>
 <div class="practice stack"><small>Aussprache · ${p[0]}</small><p>${p[1]}</p><div class="spread"><b>${p[2]}</b>${listen(p[2])}</div>${mic()}</div>
 <p class="dim">Die neuen Wörter landen beim Weitergehen im Kartenstapel. Deine Aufnahme bleibt nur in dieser Ansicht.</p>`
}
function grammar(i){
 const l=lessons[i],b=bridges[i%bridges.length]
 return `<h2>${l.theme}</h2><p>${l.rule}</p>
 <div class="note">${reply(l.dialog[1][2],l.dialog[1][3])}</div>
 <div class="practice stack"><small>Setze die passende Form ein</small><h3>${l.test[0]}</h3>
 ${choice(i,0)}</div>${hint('Sprachbrücke · '+b[0],'<p>'+b[1]+'</p>')}`
}
function choice(i,ear){
 return `<div class="flex">${shuffle([1,2,3]).map(k=>btn(lessons[i][ear?'ear':'test'][k+(ear?2:0)],`choose(this,${k},${i},${ear})`)).join('')}</div><div id="feedback" aria-live="polite"></div>`
}
function choose(el,k,i,ear){
 const l=lessons[i],r=$('feedback')
 if(k!==1){
  el.disabled=true
  r.innerHTML='<p class="warn">'+(ear?'Hör noch einmal hin. Achte auch auf Verneinungen und Korrekturen.':'Versuch es noch einmal. '+l.rule)+'</p>'
  return
 }
 const sol=ear?l.ear[0]:l.test[0].replace('___',l.test[1]).replace(/ *\(.*?\)/g,'')
 el.parentNode.querySelectorAll('button').forEach(x=>x.disabled=true)
 el.classList.add('selected')
 r.innerHTML=`<div class="note"><b>Richtig!</b>${reply(sol,ear?l.ear[1]:'Sprich den ganzen Satz nach.')}</div>`
}
let tiles=[],picked=[],builtIndex=0
function buildSentence(i,r=0){
 const a=lessons[i].dialog[r]
 builtIndex=r
 tiles=shuffle(a[2].split(' '))
 if(tiles.join(' ')===a[2])tiles.reverse()
 picked=[]
 return `<div id="builder" class="stack"><h2>Deine Antwort · ${r+1}/3</h2>
 <p>Sprich zuerst frei. Tippe dann die Wörter in der Reihenfolge des Beispiels an. Antippen nimmt ein Wort zurück.</p>
 <div class="bubble">${reply(a[0],a[1])}</div><b>${a[3]}</b>
 <div id="assembled" class="build chips"></div>
 <div class="chips" id="tiles">${tiles.map((s,k)=>btn(s,'pick('+k+')')).join('')}</div>
 <div class="flex">${btn('Prüfen','verifySentence('+i+')','primary')}${listen(a[2],'Hörhilfe')}</div>
 <div id="feedback" aria-live="polite"></div></div>`
}
function pick(k,undo=false){
 if(undo)picked.splice(k,1)
 else if(!picked.includes(k))picked.push(k)
 $('feedback').innerHTML=''
 $('assembled').innerHTML=picked.map((n,j)=>btn(tiles[n],`pick(${j},true)`)).join('')
 Array.from($('tiles').children).forEach((el,j)=>el.classList.toggle('used',picked.includes(j)))
}
function verifySentence(i){
 const a=lessons[i].dialog[builtIndex][2],ok=picked.map(k=>tiles[k]).join(' ')===a
 $('feedback').innerHTML=`<div class="${ok?'note':'warn'} stack">${ok?'Genau so!':'Vergleiche mit der Musterlösung. Auch andere Wortfolgen können sinnvoll sein.'} ${reply(a,'')}${builtIndex<2?btn('Nächster Satz '+icon('arrow'),`$('builder').outerHTML=buildSentence(${i},${builtIndex+1})`):'Drei Sätze geschafft. Weiter zum Hörverstehen.'}</div>`
}
function hearing(i){
 const a=lessons[i].ear
 return `<h2>Eine Nachricht für dich</h2><p>Hör einmal für den Sinn zu, dann für das Detail. Schreib beim dritten Mal mit und vergleiche mit dem Text.</p>
 <div class="practice stack">${listen(a[0],'Nachricht abspielen')}<h3>${a[2]}</h3>${choice(i,1)}</div>
 <textarea id="dictation" placeholder="Diktat auf Spanisch …" aria-label="Diktat"></textarea>
 ${btn('Diktat vergleichen','compare(lessons['+i+'].ear[0])')}
 <div id="comparison" aria-live="polite"></div>
 ${hint('Lesetext & Übersetzung',reply(a[0],a[1]))}
 <p class="dim">Noch mehr Hörtexte und Diktate findest du im Hörlabor.</p>${link('Zum Hörlabor','escucha/m'+Math.floor(i/6),'plain')}`
}
function compare(s){
 const v=$('dictation').value
 const a=norm(v)===norm(s)?'Wortlaut stimmt.':fold(v)===fold(s)?'Fast. Prüfe die Akzente.':'Vergleiche deine Fassung mit dem Original.'
 $('comparison').innerHTML=`<div class="note">${a}<p lang="es"><b>${s}</b></p></div>`
}
function dialogue(i){
 return `<h2>Du bist dran</h2><p>Hör die Frage, antworte laut und vergleiche danach mit dem Beispiel. Der Dialog ist vorgegeben. Andere Antworten können genauso gut passen.</p>
 <div id="dialog" class="stack">${turn(i,0)}</div>`
}
function turn(i,r){
 const [a,b,c,d]=lessons[i].dialog[r]
 return `<div class="bubble stack"><div class="spread"><b>${r+1}/3 · ${a}</b>${listen(a)}</div>${hint('Übersetzung','<p>'+b+'</p>')}</div>
 <div id="attempt" class="stack">${hint('Idee für deine Antwort','<p>'+d+'</p>')}
 <textarea id="own" aria-label="Deine Antwort" placeholder="Sprich laut oder tippe deine Antwort …"></textarea>${mic()}
 ${btn('Beispiel anhören & vergleichen',`revealTurn(${i},${r})`)}</div>`
}
function revealTurn(i,r){
 const [,,c,d]=lessons[i].dialog[r],v=$('own').value.trim()
 if(recording)return notice('Beende zuerst die Aufnahme.')
 $('attempt').innerHTML=`<div class="answer stack">${v?'<p>Du · '+esc(v)+'</p>':''}<small>Eine Möglichkeit</small>${reply(c,d)}${r<2?btn('Nächste Frage',`advanceTurn(this,${i},${r+1})`):'Jetzt tauscht die Rollen. Stelle selbst alle drei Fragen.'}</div>`
 $('attempt').removeAttribute('id')
 speak(sounds.length-1)
}
function advanceTurn(el,i,r){
 el.remove()
 $('dialog').insertAdjacentHTML('beforeend',turn(i,r))
 $('attempt').scrollIntoView({block:'center'})
}
function timer(){
 if(clock){clearInterval(clock);clock=null;$('time').textContent='Neu starten';return}
 const t=Date.now()
 $('time').textContent='Stopp · 0:00'
 clock=setInterval(()=>{
  const s=Math.floor((Date.now()-t)/1000)
  $('time').textContent='Stopp · '+Math.floor(s/60)+':'+pad(s%60)
 },500)
}
function studio(key){
 return `<div class="practice stack"><small>Sprechstudio</small>
 <div class="flex">${mic()}<button id="time" onclick="timer()">${icon('clock')} Zeit messen</button></div>
 <p class="dim">Audio ist nur hier verfügbar. Für später vor dem Wechsel speichern. Bei fehlendem Mikrofon einfach laut üben.</p>
 <label>Was fehlte dir? Notiere einen Satz fürs nächste Mal.<textarea placeholder="Meine Notiz …" oninput="S.notes['${key}']=this.value;save()">${esc(S.notes[key]||'')}</textarea></label>
 <div class="chips">${['Noch unsicher','Mit Hilfe','Frei geschafft'].map((t,j)=>btn(t,`score(this,'${key}',${j})`,S.scores[key]===j?'selected':'')).join('')}</div></div>`
}
function score(el,key,n){
 S.scores[key]=n;save()
 Array.from(el.parentNode.children).forEach((x,j)=>x.classList.toggle('selected',j===n))
}
function partner(i){
 const l=lessons[i]
 const prompt=`Quiero practicar español de Ecuador. Mi nivel es ${i<12?'principiante absoluto':i<30?'básico':'básico, con algo de práctica'}. Haz un juego de rol conmigo. Empieza con «${l.dialog[0][0]}». Habla despacio y usa una sola pregunta corta por turno. Espera a que responda. Adapta la siguiente pregunta a mi respuesta. Puedes inspirarte en «${l.dialog[1][0]}» y «${l.dialog[2][0]}». Cambia un detalle para que tenga que improvisar. Si no entiendo, repite con otras palabras. Si digo «ayuda», dame una pista breve en alemán. Tras cinco turnos, corrige en alemán dos errores concretos, dame alternativas naturales en español y pídeme que las repita. Si no hay errores, sugiere dos maneras de sonar más natural.`
 return hint('Auftrag für ein echtes Gespräch',`<div class="stack"><p>Zeig diese Anleitung einem Sprachpartner oder kopiere sie in einen Sprachchat deiner Wahl. Camino sendet selbst nichts.</p><textarea id="partner" readonly rows="6" lang="es">${prompt}</textarea>${btn('Anleitung kopieren','copyPartner()')}</div>`)
}
async function copyPartner(){
 const field=$('partner')
 try{await navigator.clipboard.writeText(field.value);notice('Anleitung kopiert.')}
 catch{field.focus();field.select();notice('Text markiert. Wähle Kopieren auf deinem Gerät.')}
}
function free(i){
 const l=lessons[i]
 return `<h2>Jetzt mit eigenen Worten</h2><p class="big">${l.task}</p>
 ${hint('Starthilfe',l.dialog.map(d=>'<p>'+d[2]+'</p>').join(''))}
 ${studio('l'+i)}${partner(i)}<p class="dim">Hör dich an. War die Botschaft verständlich? Hast du ein eigenes Detail ergänzt? Wiederhole ohne abzulesen, bevor du abschließt.</p>`
}
function fieldList(){
 return `<div class="list">${field.map(([title],i)=>entry(S.fields[i]?icon('check'):pad(i+2),title,'Februar · '+(3+Math.floor(i/4))+' Minuten',`go('feld/${i}')`,S.fields[i]?'ok':'')).join('')}</div>`
}
function talk(){
 return `<div class="narrow stack"><small class="eyebrow">Habla conmigo</small><h1>Gespräche üben</h1>
 <section class="card forest stack"><small>Ohne Vorbereitung</small><h2>Spontan antworten</h2><p>Antworte auf Spanisch, ohne den Text einzublenden. Eine Rückfrage verändert die Situation.</p>${btn('Überrasch mich '+icon('right'),"go('feld/'+Math.floor(Math.random()*27))",'sun')}</section>
 <section class="card stack"><h2>Du entscheidest</h2><p>Sechs Dialoge mit unterschiedlichen Verläufen. Deine Wortwahl bestimmt die Reaktion.</p><div class="list">${scenes.map(([name,who,task],i)=>entry(icon('talk'),name,task,`go('szene/${i}')`)).join('')}</div></section>
 <section class="card stack"><h2>Mit einem Gegenüber</h2><p>Bitte einen Menschen, nur die spanischen Fragen zu lesen und auf deine Antwort mit eigenen Fragen zu reagieren. Allein kannst du die Fragen abspielen. Die App wertet weder deine Aufnahme noch deine Aussprache aus.</p>
 ${hint('Partnerbriefing auf Spanisch','<p>Háblame en español de Ecuador. Hazme una pregunta a la vez. Espera mi respuesta y pregúntame algo relacionado con lo que acabo de decir. Si me bloqueo, reformula la pregunta con palabras más sencillas. Al final, corrige dos frases mías y pídeme que las diga de nuevo.</p>')}</section>
 <details class="group" open><summary>8 zusätzliche Reisesituationen</summary><div class="list">${extra.map(([a,b],i)=>entry(pad(i+1),a,b,`go('plus/${i}')`)).join('')}</div></details>
 <details class="group"><summary>8 Modulchecks</summary><div class="list">${modules.map(([n,,t],m)=>entry(m+1,n,t,`go('check/${m}')`,S.checkpoint[m]?'ok':'')).join('')}</div></details>
 <details class="group" open><summary>2. – 28. Februar · Freie Gespräche</summary>${fieldList()}</details></div>`
}
function fieldPage(i){
 const [title,a,b,c,d]=field[i]
 return `<div class="narrow stack">${back('Sprechen','reden')}<small class="eyebrow">${i+2}. Februar · ${3+Math.floor(i/4)} Minuten</small><h1>${title}</h1>
 <section class="card stack"><p>Erst zuhören und spontan reagieren. Stelle eine eigene Rückfrage, bevor du den zweiten Teil öffnest.</p>
 ${listen(a,'Erste Frage')}${hint('Text & Aufgabe',reply(a,b))}
 ${btn('Nächste Frage',`$('twist').hidden=false;this.remove()`)}
 <div class="note stack" id="twist" hidden>${listen(c,'Rückfrage hören')}${hint('Hilfe',reply(c,d))}</div>
 ${studio('f'+i)}
 ${btn('Gespräch abschließen',`S.fields[${i}]=true;save();go('${i===26?'reden':'feld/'+(i+1)}')`,'primary')}</section></div>`
}
function extraPage(i){
 const [name,role,,rule,,,...parts]=extra[i]
 return `<div class="narrow stack">${back('Sprechen','reden')}<small class="eyebrow">${role}</small><h1>${name}</h1>
 <section class="card stack"><p>Decke die Antworten erst nach deinem eigenen Versuch auf. Im zweiten Durchgang spielt ihr mit veränderten Details.</p>
 ${parts.map((p,j)=>{
 const [q,g,t,a]=p.split('=')
 return `<div id="p${j}" class="stack" ${j?'hidden':''}><div class="bubble">${reply(q,g)}</div>${t?`<p>${t}</p>${hint('Beispiel',reply(a,''))}${btn('Weiter',`$('p${j+1}').hidden=false;this.remove();$('p${j+1}').scrollIntoView({block:'center'})`)}`:''}</div>`
 }).join('')}
 ${hint('Grammatik','<p>'+rule+'</p>')}${studio('x'+i)}</section></div>`
}
function checkPage(m){
 const pool=shuffle(lessons.slice(6*m,6*m+6).map(l=>shuffle(l.dialog)[0])).slice(0,3)
 return `<div class="narrow stack">${back('Kurs','plan')}<small class="eyebrow">Modulcheck ${m+1}</small><h1>${modules[m][0]}</h1>
 <section class="card stack"><h2>Ohne Hilfen</h2><p>Hör jede Frage einmal. Antworte jeweils in einem ganzen Satz. Bitte um Wiederholung, falls nötig.</p>
 ${pool.map(([q,t,a,b],i)=>`<div class="stack">${listen(q,'Frage '+(i+1))}${hint('Auflösen',reply(q,t)+reply(a,b))}</div>`).join('')}
 <h3>${modules[m][2]}</h3>${studio('m'+m)}
 <p>Weiter, wenn du mindestens zwei Fragen direkt beantworten, eine Rückfrage stellen und die Aufgabe ohne Vorlage erledigen kannst. Sonst wiederhole das Modul oder versuche neue Fragen.</p>
 <div class="pair">${btn('Neue Fragen','render()')}${btn('Selbstcheck bestanden',`S.checkpoint[${m}]=true;save();go('heute')`,'primary')}</div></section></div>`
}
let queue=[],reviewCount=0
function cards(){
 const count=Object.keys(S.cards).length,n=due().length
 const next=Math.min(...Object.values(S.cards).map(c=>c.due))
 return `<div class="narrow stack"><small class="eyebrow">Wörter & Sätze</small><h1>Aktiv erinnern</h1>
 <section class="card stack"><h2>${n} heute fällig</h2><p>${count} im Stapel · ${bookItems.length} verfügbare Karten</p>
 ${n?link('Wiederholen '+icon('right'),'review'):count?'<p>Nächste Wiederholung am '+fmt(next)+'.</p>'+btn('10 zufällige Karten üben','quickReview()'):link('Erste Lektion beginnen','lektion/0/0')}
 ${hint('Wann kommt eine Karte zurück?','<p>„Nochmal“ zeigt die Karte nach den übrigen Karten wieder. „Schwer“ plant für morgen. „Gewusst“ verlängert den Abstand auf 1, 3, 7, 14, 30 und 60 Tage. Du entscheidest selbst, ob deine Antwort passt.</p>')}
 </section>
 ${newsTeaser()}
 <section class="card stack"><h2>Wörterbuch</h2>
 <input aria-label="Spanisch oder Deutsch suchen" placeholder="z. B. llave, Schlüssel, Bus …" oninput="filterCards()" id="search">
 <select aria-label="Kategorie" id="group" onchange="filterCards()"><option value="">Alle Themen</option>${groups.map(([t],i)=>`<option value="g${i}">${t}</option>`).join('')}${lessons.map((l,i)=>`<option value="l${i}">${i+1}. ${l.title}</option>`).join('')}</select>
 <div id="results" class="stack">${resultList('','')}</div></section></div>`
}
function filterCards(limit){$('results').innerHTML=resultList($('search').value,$('group').value,limit)}
function resultList(query,group,limit=25){
 const ids=group?(group[0]==='l'?lessons[+group.slice(1)].ids:groups[+group.slice(1)][1]):bookItems.map((_,i)=>i)
 const hits=ids.filter(i=>fold(bookItems[i].es+' '+bookItems[i].de).includes(fold(query)))
 return `<div class="spread"><small>${hits.length} Treffer</small>${hits.length?btn('Bis zu 10 hinzufügen','addBatch(['+hits.filter(i=>!S.cards[i]).slice(0,10).join(',')+'])','plain'):''}</div>
 <div class="list">${hits.slice(0,limit).map(i=>{
 const x=bookItems[i]
 return `<div class="row" style="padding:10px 0"><div class="grow">${reply(x.es,x.de)}</div><button aria-label="Karte ${S.cards[i]?'entfernen':'hinzufügen'}" onclick="toggleCard(${i},${limit})" class="icon ${S.cards[i]?'sun':''}">${S.cards[i]?icon('check'):'+'}</button></div>`
 }).join('')}</div>${hits.length>limit?btn('Mehr anzeigen','filterCards('+(limit+25)+')'):''}`
}
function toggleCard(i,limit){
 if(S.cards[i])delete S.cards[i];else enroll(i)
 save()
 const query=$('search').value,group=$('group').value,pos=window.scrollY
 root.innerHTML=cards()
 $('search').value=query;$('group').value=group
 filterCards(limit)
 window.scrollTo(0,pos)
}
function addBatch(ids){
 if(!ids.length)return notice('Alle Treffer sind schon im Stapel.')
 ids.forEach(enroll);save();go('review')
}
function quickReview(){queue=shuffle(Object.keys(S.cards).map(Number)).slice(0,10);reviewCount=0;go('review')}
function review(){
 if(!queue.length){queue=due().slice(0,15);reviewCount=0}
 return `<div class="narrow stack">${back('Karten','karten')}<div id="review">${reviewBody()}</div></div>`
}
const interval=[1,3,7,14,30,60]
function reviewBody(){
 if(!queue.length)return `<div class="card stack"><h2>Runde beendet</h2><p>${reviewCount} Karten bearbeitet. ${due().length} noch fällig.</p>${due().length?btn('Nächste Runde','render()','primary'):link('Zur Übersicht','heute')}</div>`
 const i=queue[0],x=bookItems[i],n=interval[S.cards[i].level]
 return `<div class="card stack center"><small>${queue.length} übrig · ${x.group}</small><p>Wie sagst du das auf Spanisch?</p><h2>${x.de}</h2><input placeholder="Laut sagen oder tippen …" aria-label="Spanische Antwort" id="recall" onkeydown="if(event.key==='Enter')flip()">
 ${btn('Auflösen','flip()','primary')}<div id="flipped" class="stack" hidden><div id="match"></div>${reply(x.es,'')}
 <div class="flex">${btn('Nochmal','rateCard(0)')}${btn('Schwer · 1 Tag','rateCard(1)')}${btn('Gewusst · '+n+(n===1?' Tag':' Tage'),'rateCard(2)','primary')}</div></div></div>`
}
function flip(){
 const v=$('recall').value,a=bookItems[queue[0]].es
 $('match').textContent=!v?'Vergleiche deine Antwort.':norm(a)===norm(v)?'Genau!':fold(a)===fold(v)?'Prüfe die Akzente.':'Mögliche Lösung'
 $('flipped').hidden=false
}
function rateCard(r){
 const i=queue.shift(),c=S.cards[i]
 if(!r){c.level=0;c.due=day();queue.push(i)}
 else{
  c.due=day()+(r===1?1:interval[c.level])
  c.level=r===1?0:Math.min(5,c.level+1);reviewCount++
 }
 save();$('review').innerHTML=reviewBody()
}
const verbsDB={
 ser:'soy eres es somos sois son|fui fuiste fue fuimos fuisteis fueron|era eras era éramos erais eran',
 estar:'estoy estás está estamos estáis están|estuve estuviste estuvo estuvimos estuvisteis estuvieron|estaba estabas estaba estábamos estabais estaban',
 ir:'voy vas va vamos vais van|fui fuiste fue fuimos fuisteis fueron|iba ibas iba íbamos ibais iban',
 tener:'tengo tienes tiene tenemos tenéis tienen|tuve tuviste tuvo tuvimos tuvisteis tuvieron|tenía tenías tenía teníamos teníais tenían',
 hacer:'hago haces hace hacemos hacéis hacen|hice hiciste hizo hicimos hicisteis hicieron|hacía hacías hacía hacíamos hacíais hacían',
 poder:'puedo puedes puede podemos podéis pueden|pude pudiste pudo pudimos pudisteis pudieron|podía podías podía podíamos podíais podían',
 querer:'quiero quieres quiere queremos queréis quieren|quise quisiste quiso quisimos quisisteis quisieron|quería querías quería queríamos queríais querían',
 decir:'digo dices dice decimos decís dicen|dije dijiste dijo dijimos dijisteis dijeron|decía decías decía decíamos decíais decían',
 venir:'vengo vienes viene venimos venís vienen|vine viniste vino vinimos vinisteis vinieron|venía venías venía veníamos veníais venían',
 dar:'doy das da damos dais dan|di diste dio dimos disteis dieron|daba dabas daba dábamos dabais daban',
 saber:'sé sabes sabe sabemos sabéis saben|supe supiste supo supimos supisteis supieron|sabía sabías sabía sabíamos sabíais sabían',
 ver:'veo ves ve vemos veis ven|vi viste vio vimos visteis vieron|veía veías veía veíamos veíais veían',
 salir:'salgo sales sale salimos salís salen|salí saliste salió salimos salisteis salieron|salía salías salía salíamos salíais salían'
}
for(const v of ['hablar','viajar','estudiar','caminar','tomar','comprar','necesitar','trabajar','escuchar','comer','aprender','beber','vivir','escribir','subir','recibir']){
 const end=v.slice(-2)
 const present={ar:'o as a amos áis an',er:'o es e emos éis en',ir:'o es e imos ís en'}[end]
 const past=end==='ar'?'é aste ó amos asteis aron':'í iste ió imos isteis ieron'
 const imperfect=end==='ar'?'aba abas aba ábamos abais aban':'ía ías ía íamos íais ían'
 verbsDB[v]=[present,past,imperfect].map(t=>t.split(' ').map(m=>v.slice(0,-2)+m).join(' ')).join('|')
}
const persons=['yo','tú','él / ella / usted','nosotros','vosotros','ellos / ustedes']
const tenses=['Presente','Indefinido','Imperfecto']
let vT=0,vName='',vSol=''
function verbs(){
 return `<div class="narrow stack">${back('Wissen','buch')}<h1>Verbtraining</h1>
 <section class="card stack"><div class="pair"><select aria-label="Zeit" onchange="vT=+this.value;newForm()">${tenses.map((t,i)=>`<option value="${i}" ${i===vT?'selected':''}>${t}</option>`).join('')}</select>
 <select aria-label="Verb" onchange="vName=this.value;newForm()"><option value="">Gemischte Verben</option>${Object.keys(verbsDB).map(v=>`<option ${v===vName?'selected':''}>${v}</option>`).join('')}</select></div>
 <div id="verbQ" class="stack">${verbQuestion()}</div></section><p>Für Ecuador übst du die Formen von ustedes. Vosotros steht zum Vergleich in der Tabelle.</p></div>`
}
function newForm(){$('verbQ').innerHTML=verbQuestion();$('verbIn').focus()}
function verbQuestion(){
 const v=vName||shuffle(Object.keys(verbsDB))[0],p=shuffle([0,1,2,3,5])[0]
 const forms=verbsDB[v].split('|')[vT].split(' ')
 vSol=forms[p]
 return `<h2>${persons[p]} · ${v}</h2><input id="verbIn" aria-label="Verbform" placeholder="Verbform …" onkeydown="if(event.key==='Enter')verifyForm()"><div class="pair">${btn('Prüfen','verifyForm()','primary')}${btn('Weiter','newForm()')}</div>
 <div id="verbFeedback" aria-live="polite"></div>
 ${hint('Alle Formen',forms.map((s,i)=>`<div class="spread"><p>${persons[i]} · <b>${s}</b></p>${listen(s)}</div>`).join(''))}`
}
function verifyForm(){
 const v=$('verbIn').value
 $('verbFeedback').textContent=norm(v)===vSol?'Richtig!':fold(v)===fold(vSol)?'Achte auf den Akzent. '+vSol:'Die gesuchte Form ist '+vSol+'.'
}
function book(){
 return `<div class="narrow stack"><small class="eyebrow noprint">Zum Nachschlagen</small><h1>Spanisch kompakt</h1>
 <div class="pair noprint">${link('Verbtraining '+icon('right'),'verben')}${link('Wörterbuch','karten','')}</div>
 <div class="noprint stack">
 ${hint('Aussprache mit Hörbeispielen','<div class="stack">'+pron.map(([t,h,s])=>`<div class="note"><h3>${t}</h3><p>${h}</p>${reply(s,'')}</div>`).join('')+'</div>')}
 ${hint('Deine vier Sprachbrücken','<div class="stack">'+bridges.map(([t,h])=>`<p><b>${t}</b> · ${h}</p>`).join('')+'</div>')}
 <input id="query" placeholder="Regel oder Beispiel suchen …" aria-label="Grammatik durchsuchen" oninput="findRef()">
 <div class="flex">${btn('Alles öffnen',"toggleRef(true)")}${btn('Einklappen',"toggleRef(false)")}${btn('Auswahl drucken',"printRef()")}</div>
 <p class="dim">Öffne die gewünschten Kapitel, um sie gemeinsam zu drucken oder als PDF zu sichern.</p></div>
 <div id="chapters" class="stack book">${chapters('')}</div></div>`
}
function chapters(q){
 return ref.filter(s=>fold(s).includes(fold(q))).map(s=>{
 const [t,...lines]=s.split('\n')
 return `<details class="group" ${q?'open':''}><summary>${t}</summary>${lines.map(l=>'<p>'+l.replace(/\*\*(.*?)\*\*/g,'<b>$1</b>')+'</p>').join('')}</details>`
 }).join('')||'Keine Treffer.'
}
function findRef(){$('chapters').innerHTML=chapters($('query').value)}
function toggleRef(b){for(const x of $('chapters').children)x.open=b}
function printRef(){
 if(!$('chapters').querySelector('[open]'))return notice('Öffne zuerst ein Kapitel.')
 window.print()
}
function setup(){
 const saved=Object.keys(S.notes).filter(k=>S.notes[k])
 return `<div class="narrow stack">${back('Heute','heute')}<h1>Dein Training</h1>
 <section class="card stack"><h2>Zeit pro Lektion</h2><div class="chips">${[25,60,90].map(t=>btn(t+' Min.',`S.pace=${t};save();render()`,S.pace===t?'selected':'')).join('')}</div>
 <label>Spanische Stimme · Tempo<select onchange="S.rate=+this.value;save()">${[[.65,'Langsam'],[.87,'Deutlich'],[1,'Normal'],[1.12,'Schnell']].map(([n,t])=>`<option value="${n}" ${n===S.rate?'selected':''}>${t}</option>`).join('')}</select></label>
 ${listen('Hola, ¿cómo estás? ¿Nos vemos mañana en Quito?','Stimme testen')}
 <p class="dim">Camino wählt eine spanische Systemstimme, wenn möglich aus Ecuador. Die Stimme kann einen Online-Dienst deines Geräts nutzen. Die Mikrofonaufnahme bleibt lokal.</p>${hint('So nutzt du die Lernzeit',how())}</section>
 <section class="card stack"><h2>Deine Notizen</h2>${saved.map(k=>`<div class="note"><b>${({l:'Lektion',f:'Februaraufgabe',m:'Modul',x:'Zusatzdialog',n:'Noticias',h:'Hörstück'})[k[0]]} ${k[0]==='n'?k.slice(7,9)+'.'+k.slice(5,7)+'.'+k.slice(1,5):+k.slice(1)+1}</b><p>${esc(S.notes[k])}</p></div>`).join('')||'Im Sprechstudio kannst du Sätze für später notieren.'}</section>
 <section class="card stack"><h2>Fortschritt mitnehmen</h2><p>Nur in diesem Browser gespeichert. Vor Gerätewechsel oder Update als JSON exportieren. Audiodateien separat speichern.</p>
 ${btn('Stand exportieren','download()','primary')}<label>Stand importieren<input type="file" accept=".json" onchange="restore(this.files[0])"></label>
 ${btn('Fortschritt löschen',"if(confirm('Alle Lernstände und Notizen dieses Kurses löschen?')){S=blank();queue=[];save();go('heute')}",'plain')}</section>
 <section class="card stack"><h2>Über Camino</h2><p class="dim">Code und Lerninhalte wurden überwiegend mit Unterstützung generativer KI erstellt. Inhalte können Fehler enthalten; prüfe sie vor dem Lernen. Die App enthält keine KI-Funktionen und sendet keine Eingaben an KI-Dienste. Die Vorlesestimme ist synthetisch.</p>
 <p class="dim">Lizenz: Code unter MIT, Lerninhalte unter <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Siehe LICENSE und LICENSE-CONTENT im Repository. Nachrichtenausschnitte gehören den jeweiligen Verlagen.</p></section><small>Camino · v0.4.0</small></div>`
}
function download(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}))
 a.download='Camino-Stand.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function validate(o){
 const dict=x=>x&&Object.getPrototypeOf(x)===Object.prototype
 if(!dict(o)||o.version!==2||![25,60,90].includes(o.pace)||![.65,.87,1,1.12].includes(o.rate)||!Number.isInteger(o.current)||!lessons[o.current])throw Error()
 const ok={
  cards:(k,v)=>/^\d+$/.test(k)&&bookItems[+k]&&dict(v)&&Number.isInteger(v.due)&&v.due>=0&&v.due<100000&&Number.isInteger(v.level)&&v.level>=0&&v.level<=5,
  steps:(k,v)=>/^\d+-[0-5]$/.test(k)&&v===true,
  fields:(k,v)=>/^\d+$/.test(k)&&v===true,
  checkpoint:(k,v)=>/^[0-7]$/.test(k)&&v===true,
  scores:(k,v)=>/^[lmfxnh]\d+$/.test(k)&&[0,1,2].includes(v),
  notes:(k,v)=>/^[lmfxnh]\d+$/.test(k)&&typeof v==='string',
  listening:(k,v)=>/^\d+$/.test(k)&&listening[+k]&&dict(v)&&Number.isInteger(v.q)&&v.q>=0&&v.q<=3&&Number.isInteger(v.d)&&v.d>=0&&v.d<=100&&typeof v.done==='boolean'
 }
 for(const [key,check] of Object.entries(ok)){
  if(key==='listening'&&o[key]===undefined)continue
  if(!dict(o[key])||!Object.entries(o[key]).every(([k,v])=>check(k,v)))throw Error()
 }
 const out=Object.fromEntries(Object.keys(blank()).map(k=>[k,o[k]]))
 out.listening=o.listening||{}
 return out
}
async function restore(file){
 if(!file)return
 try{
  const fresh=validate(JSON.parse(await file.text()))
  if(confirm('Gespeicherten Stand durch diese Datei ersetzen?')){S=fresh;queue=[];save();render();notice('Import abgeschlossen.')}
 }catch{notice('Kein gültiger Camino-Lernstand.')}
}
window.addEventListener('hashchange',()=>{if(location.hash!=='#review')queue=[];render()})
window.addEventListener('pagehide',endCapture)
render()
