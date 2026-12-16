const listening=DB.listening
const listeningWords=listening.map(p=>p.vocab.map(([es,de])=>addCard(es,de,'Hören · Modul '+p.module)))
groups.push(['Hören · Alle Begriffe',[...new Set(listeningWords.flat())]])
const listenSteps=['Verstehen','Diktat','Nachsprechen']
const listenState=n=>S.listening[n]||{q:0,d:0,done:false}
function saveListen(n,cur){S.listening[n]=cur;save()}
const listenSlow=(text,label='Langsam')=>`<button onclick="speak(${sounds.push(text)-1},true)">${icon('sound')}${label}</button>`
function listeningPage(x,y){
 if(x&&/^\d+$/.test(x)&&listening[+x])return listenPiece(+x,+y||0)
 return listenOverview(x&&/^m[0-7]$/.test(x)?+x.slice(1):-1)
}
function listenOverview(module=-1){
 const done=listening.filter((_,i)=>listenState(i).done).length
 const visible=listening.map((p,i)=>[p,i]).filter(([p])=>module<0||p.module===module+1)
 return `<div class="narrow stack"><small class="eyebrow">Escucha y escribe</small><h1>Hörlabor</h1>
 <section class="card forest stack"><div class="spread"><small>Hörverständnis & Diktate</small><span>${done}/${listening.length}</span></div>
 <p>Erst den Sinn erfassen, dann Wort für Wort schreiben, zuletzt nachsprechen. Wähle ein Modul und arbeite die Hörstücke der Reihe nach durch.</p>${bar(done,listening.length)}</section>
 <div class="chips">${link('Alle Module','escucha',module<0?'selected':'')}${modules.map((_,m)=>link('Modul '+(m+1),'escucha/m'+m,module===m?'selected':'')).join('')}</div>
 ${module>=0?`<h2>Modul ${module+1} · ${modules[module][0]}</h2>`:''}
 <section class="card"><div class="list">${visible.map(([p,i])=>{
  const st=listenState(i)
  return entry(st.done?icon('check'):pad(i+1),esc(p.title),'Modul '+p.module+' · '+(st.done?'abgeschlossen':st.d?'Diktat '+st.d+' %':'3 Schritte'),`go('escucha/${i}/0')`,st.done?'ok':'')
 }).join('')}</div></section>
 <p class="dim">Die Stimme ist synthetisch und hängt vom Gerät ab. Ein Diktat prüft Wortlaut und Akzente, nicht deine Aussprache. Höre zusätzlich mit echten Personen und korrigiere dich selbst.</p></div>`
}
function listenPiece(n,step){
 const p=listening[n],st=Math.max(0,Math.min(2,+step||0)),cur=listenState(n)
 const body=[listenUnderstand,listenDictate,listenShadow][st](n)
 return `<div class="narrow stack">${link(icon('back')+'Hörlabor','escucha','plain')}
 <small class="eyebrow">Hörstück ${n+1} · Modul ${p.module}</small><h1>${esc(p.title)}</h1>
 <div class="stage">${listenSteps.map((t,r)=>`<button aria-label="${t}" title="${t}" class="${r===st?'current':cur.done||(r===0&&cur.q===3)||(r===1&&cur.d>0)?'done':''}" onclick="go('escucha/${n}/${r}')"></button>`).join('')}</div>
 <section class="card stack"><small class="eyebrow">Schritt ${st+1} / 3 · ${listenSteps[st]}</small>${body}
 <div class="spread noprint"><span>${st?link('Zurück','escucha/'+n+'/'+(st-1),'plain'):''}</span>${st<2?btn('Weiter'+icon('right'),`go('escucha/${n}/${st+1}')`,'primary'):btn('Hörstück abschließen',`finishListen(${n})`,'primary')}</div></section>
 <p class="dim">Hör zuerst auf den Sinn, dann auf die Details. „Weiter“ führt zum nächsten Schritt, ohne etwas als erledigt zu markieren.</p></div>`
}
function listenUnderstand(n){
 const p=listening[n]
 return `<h2>Hören & Verstehen</h2><p>Hör den Text zuerst ganz, ohne mitzulesen. Beantworte danach die zwei Fragen.</p>
 <div class="practice stack"><div class="flex">${listen(p.script,'Ganz hören')}${listenSlow(p.script,'Langsam')}</div>
 <p class="dim">Hörfokus: ${esc(p.focus)}</p></div>
 ${p.questions.map((_,j)=>listenQuestion(n,j)).join('')}
 ${hint('Skript & Übersetzung',reply(p.script,p.translation))}`
}
function listenQuestion(n,j){
 const q=listening[n].questions[j],done=!!(listenState(n).q&(1<<j))
 const buttons=shuffle([0,1,2]).map(k=>`<button ${done?'disabled':''} class="${done&&k===0?'selected':''}" onclick="answerListen(${n},${j},${k},this)">${esc(q.a[k])}</button>`).join('')
 return `<div class="practice stack" id="lqbox-${n}-${j}"><small>Frage ${j+1} von ${listening[n].questions.length}</small><h3>${esc(q.text)}</h3>
 <div class="flex">${buttons}</div>
 <div id="lq-${n}-${j}" aria-live="polite">${done?'<div class="note"><b>Richtig!</b></div>':''}</div></div>`
}
function answerListen(n,j,k,el){
 const p=listening[n]
 if(k!==0){
  if(el)el.disabled=true
  $('lq-'+n+'-'+j).innerHTML='<div class="warn">Noch nicht. Höre den Text noch einmal in Ruhe und achte auf das Detail.</div>'
  return
 }
 const cur={...listenState(n)}
 cur.q|=1<<j
 saveListen(n,cur)
 if(el?.parentNode?.querySelectorAll)for(const b of el.parentNode.querySelectorAll('button'))b.disabled=true
 $('lq-'+n+'-'+j).innerHTML=`<div class="note"><b>Richtig!</b> ${esc(p.questions[j].a[0])}</div>`
}
function listenDictate(n){
 const p=listening[n],saved=listenState(n).d
 return `<h2>Diktat</h2><p>Hör den Satz und schreibe genau auf, was du hörst. Satzzeichen werden ignoriert, Akzente zählen als Feinschliff.</p>
 <div class="practice stack"><div class="flex">${listen(p.dict,'Satz hören')}${listenSlow(p.dict,'Langsam')}</div>
 <textarea id="dictInput" lang="es" placeholder="Diktat auf Spanisch …" aria-label="Diktat"></textarea>
 <div class="flex">${btn('Prüfen',`checkDictation(${n})`,'primary')}${btn('Lösung zeigen',`showDictation(${n})`)}</div>
 ${saved?`<p class="dim">Bestes Ergebnis: ${saved} %.</p>`:''}
 <div id="dictFeedback" aria-live="polite"></div>
 ${hint('Tipp',`<p>Der Satz hat ${p.dict.trim().split(/\s+/).length} Wörter. Höre bei Bedarf langsam und achte auf betonte Silben.</p>`)}
 </div>`
}
function listenShadow(n){
 const p=listening[n]
 return `<h2>Nachsprechen</h2><p>Hör den ganzen Text, dann Satz für Satz. Sprich fast gleichzeitig mit und ahme Rhythmus und Wortverbindungen nach.</p>
 <div class="practice stack">${listen(p.script,'Text hören')}${listenSlow(p.script,'Langsam')}${reply(p.script,p.translation)}</div>
 <p><b>Hörfokus:</b> ${esc(p.focus)}</p>
 ${hint('Wörter aus diesem Hörstück','<div class="stack">'+p.vocab.map(([es,de])=>reply(es,de)).join('')+'</div>')}
 <div class="note"><b>Schatten:</b> Sprich den Text mit, ohne abzulesen. Nimm dich einmal auf und vergleiche eine Stelle mit dem Original.</div>
 ${studio('h'+n)}
 ${hint('Diktatsatz','<p lang="es">'+esc(p.dict)+'</p>')}`
}
function finishListen(n){
 saveListen(n,{...listenState(n),done:true})
 listeningWords[n].forEach(enroll)
 save()
 notice('Hörstück abgeschlossen.')
 const next=listening.findIndex((_,i)=>!listenState(i).done)
 go(next>=0?'escucha/'+next+'/0':'escucha')
}
function dictTokens(s){
 return s.normalize('NFC').toLowerCase().replace(/[.,!?¿¡;:"«»…()]/g,'').split(/\s+/).filter(Boolean)
}
function diffDictation(input,target){
 const a=dictTokens(input),b=dictTokens(target),fa=a.map(fold),fb=b.map(fold)
 const dp=Array.from({length:a.length+1},()=>new Array(b.length+1).fill(0))
 for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)dp[i][j]=fa[i]===fb[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1])
 const parts=[]
 let i=0,j=0,ok=0,accent=0,missing=0,extra=0
 while(i<a.length||j<b.length){
  if(i<a.length&&j<b.length&&fa[i]===fb[j]){
   const type=a[i]===b[j]?'ok':'accent'
   if(type==='ok')ok++;else accent++
   parts.push({type,word:b[j]});i++;j++
  }else if(j<b.length&&(i===a.length||dp[i][j+1]>=dp[i+1][j])){
   parts.push({type:'missing',word:b[j]});missing++;j++
  }else{
   parts.push({type:'extra',word:a[i]});extra++;i++
  }
 }
 const score=b.length?Math.round(100*(ok+accent)/Math.max(a.length,b.length)):0
 return {parts,score,ok,accent,missing,extra,total:b.length}
}
function diffHtml(r){
 return `<div class="diff" lang="es">${r.parts.map(p=>`<span class="diff-${p.type}">${esc(p.word)}</span>`).join(' ')}</div>`
}
function checkDictation(n){
 const p=listening[n],v=$('dictInput').value
 if(!v.trim())return notice('Schreibe zuerst etwas oder höre den Satz noch einmal.')
 const r=diffDictation(v,p.dict)
 const cur={...listenState(n)}
 cur.d=Math.max(cur.d||0,r.score)
 saveListen(n,cur)
 const msg=r.score===100?(r.accent?'Wortlaut richtig. Prüfe die Akzente.':'Perfekt!'):r.score>=80?'Fast geschafft. Vergleiche die markierten Wörter.':'Hör den Satz noch einmal und achte auf die markierten Stellen.'
 $('dictFeedback').innerHTML=`<div class="${r.score===100&&!r.accent?'note':'warn'} stack"><b>${r.score} % · ${r.ok+r.accent} von ${r.total} Wörtern${r.accent?' · '+r.accent+' Akzent'+(r.accent===1?'':'e')+' prüfen':''}</b><p>${msg}</p>${diffHtml(r)}</div>`
}
function showDictation(n){
 $('dictFeedback').innerHTML=`<div class="note stack"><small>Lösung</small>${reply(listening[n].dict,'')}</div>`
}
function listenTeaser(){
 const done=listening.filter((_,i)=>listenState(i).done).length
 return `<section class="card stack"><div class="spread"><small class="eyebrow">Hörlabor · v0.4</small><span class="dim">${done}/${listening.length}</span></div>
 <h3>Hören & diktieren</h3><p class="muted">${listening.length} kurze Hörstücke über Alltag, Reisen und Ecuador. Erst verstehen, dann Wort für Wort diktieren, zuletzt nachsprechen.</p>${bar(done,listening.length)}
 ${link('Zum Hörlabor '+icon('arrow'),'escucha','')}</section>`
}
