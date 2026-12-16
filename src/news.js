// Article IDs are temporary. SRS IDs come exclusively from the append-only glossary.
const edition=DB.edition
const headlines=edition.stories
const newsWords=DB.newsWords.map(([topic,es,de])=>({
 topic,es,de,id:addCard(es,de,'Noticias · '+topic)
}))
const liveIds=headlines.flatMap(a=>a.hits.map(h=>newsWords[h.id].id))
groups.push(['Noticias · Aktuelle Ausgabe',liveIds],['Noticias · Alle Begriffe',newsWords.map(w=>w.id)])
const newsLevels=[
 ['Meldungen verstehen','Fasse in einem Satz zusammen, wer was tut.','La noticia trata de …'],
 ['Wortformen erkennen','Ergänze die Lücke. Berichte danach in eigenen Worten, was die Zeitung schreibt.','Según el periódico, …'],
 ['Stellung nehmen','Lies den verlinkten Beitrag. Trenne eine belegte Aussage von deiner Meinung und nenne einen Einwand.','Por una parte … Sin embargo, no creo que …']
]
const newsDate=(iso,withTime=false)=>new Date(iso).toLocaleString('de-AT',{
 day:'2-digit',month:'2-digit',year:'numeric',...(withTime?{hour:'2-digit',minute:'2-digit'}:{})
})
const outdated=()=>Date.now()-Date.parse(edition.generated)>48*3600000
function newsTeaser(i=-1){
 const stage=i<30?0:Math.floor((i-30)/6)
 const n=i<30?0:(i-30)%headlines.length
 const target=i<30?'noticias':'artikel/'+n+'/'+stage
 return `<section class="card stack newsPanel">
 <div class="spread"><small class="eyebrow">Noticias · ${i<30?'Aufbaukurs':'Modul '+(stage+6)}</small><span class="dim">${newsDate(edition.generated)}</span></div>
 <h2>${i<30?'Spanisch aus der Presse':newsLevels[stage][0]}</h2>
 ${i<30?`<p>${headlines.length} Meldungen · ${liveIds.length} Begriffe aus spanischsprachigen Medien</p>`:
 `<p lang="es">${esc(headlines[n].title)}</p>`}
 ${link((i<30?'Zur Ausgabe':'Mit Nachrichten üben')+icon('right'),target,'')}
 </section>`
}
function newsPage(level=0){
 const s=newsLevels[level]?level:0
 const regions=[...new Set(headlines.map(h=>h.region))]
 return `<div class="narrow stack">${back('Kurs','plan')}
 <section class="card forest stack"><div class="spread"><small>Camino · Noticias</small><span>${newsDate(edition.generated,true)}</span></div>
 <h1>¿Qué está pasando?</h1>
 <p>${headlines.length} Meldungen mit ${liveIds.length} Lernbegriffen aus ${edition.feeds} RSS-Feeds. Wähle eine Ausgabe und übe mit Ausschnitten aus den Überschriften.</p></section>
 ${outdated()?'<div class="warn">Archivstand. Auf GitHub Pages die Seite neu laden oder den letzten Workflow prüfen. Eine heruntergeladene Datei behält ihren Stand.</div>':''}
 <div class="chips">${newsLevels.map(([name],i)=>link('Modul '+(6+i),'noticias/'+i,i===s?'selected':'')).join('')}</div>
 <h2>${newsLevels[s][0]}</h2><p>${newsLevels[s][1]}</p>
 <label>Regionalausgabe<select onchange="filterNews(this.value)"><option value="">Alle Ausgaben</option>${regions.map(r=>`<option>${esc(r)}</option>`).join('')}</select></label>
 <div id="pressList" class="stack">${headlines.map((a,n)=>`<article class="card stack">
 <div class="spread"><small class="eyebrow">${esc(a.region)}</small><span class="dim">${esc(a.source)} · ${newsDate(a.date)}</span></div>
 <h3 lang="es">${esc(a.title)}</h3>
 <div class="flex">${a.hits.map(h=>`<span class="badge" lang="es">${esc(newsWords[h.id].es)}</span>`).join('')}</div>
 <div class="spread">${sourceLink(a)}${link('Üben '+icon('arrow'),'artikel/'+n+'/'+s,'')}</div>
 </article>`).join('')}</div>
 <p class="dim">Die Regionalausgabe bezeichnet den Feed und kann internationale Beiträge enthalten. Gezeigt werden kurze Ausschnitte. Wortformen werden mit einem redaktionellen Glossar abgeglichen. Die Bedeutung kann je nach Kontext abweichen.</p></div>`
}
function filterNews(region){
 Array.from($('pressList').children).forEach((el,i)=>el.hidden=!!region&&headlines[i].region!==region)
}
function sourceLink(a){
 const url=new URL(a.url)
 if(url.protocol!=='https:'||!/(^|\.)(eluniverso|elpais)\.com$/.test(url.hostname))return ''
 return `<a class="source" href="${esc(url.href)}" target="_blank" rel="noopener noreferrer">Original lesen ↗</a>`
}
function fragment(a,h,mode){
 const pos=a.title.indexOf(h.form)
 return esc(a.title.slice(0,pos))+'<mark>'+ (mode===1?'_____':esc(h.form))+'</mark>'+esc(a.title.slice(pos+h.form.length))
}
function article(n,stage){
 const a=headlines[n],level=newsLevels[stage]
 if(!a||!level)return newsPage()
 return `<div class="narrow stack">${back('Alle Meldungen','noticias/'+stage)}
 <small class="eyebrow">${esc(a.source)} · ${esc(a.region)} · ${newsDate(a.date)}</small>
 <h1>${level[0]}</h1>
 <div class="chips">${newsLevels.map((_,i)=>link('Modul '+(i+6),'artikel/'+n+'/'+i,i===stage?'selected':'')).join('')}</div>
 <section class="card stack">
 <div id="newsTask" class="stack">${newsExercise(n,stage,0)}</div>
 <div class="spread">${listen(a.title,'Anhören')}${sourceLink(a)}</div>
 <div class="list">${a.hits.map(h=>{
 const w=newsWords[h.id]
 return `<details style="padding:13px 0"><summary>${stage===2?"Lösung":esc(w.es)} · ${w.topic}</summary>${reply(esc(w.es),esc(w.de))}<p class="dim">Im Text · ${esc(h.form)}</p></details>`
 }).join('')}</div>
 ${a.hits.every(h=>S.cards[newsWords[h.id].id])?link('Im Lernstapel ✓ · Zu den Karten','karten',''):btn('Zum Lernstapel hinzufügen','saveNews('+n+',this)','primary')}
 <p class="dim">Gespeicherte Wörter bleiben auch in späteren Ausgaben unter Karten erhalten.</p>
 </section>
 <div class="card stack"><small>Tu opinión · Sprechen</small><p>${level[1]}</p>${reply(level[2],['Die Nachricht handelt von …','Laut der Zeitung …','Einerseits … Allerdings glaube ich nicht, dass …'][stage])}
 ${studio('n'+a.date.slice(0,10).replaceAll('-','')+String(a.hits[0].id).padStart(3,'0'))}</div>
 <div class="pair">${link('Zur Lektion','lektion/'+S.current+'/'+firstStep(S.current),'')}${link('Nächste Meldung','artikel/'+((n+1)%headlines.length)+'/'+stage)}</div></div>`
}
function newsExercise(n,stage,k){
 const a=headlines[n],h=a.hits[k],w=newsWords[h.id]
 const options=shuffle([h.id,...shuffle(newsWords.map((_,i)=>i).filter(i=>newsWords[i].de!==w.de)).slice(0,2)])
 return `<small>Begriff ${k+1} von ${a.hits.length}</small>
 <p class="quote" lang="es">${fragment(a,h,stage)}</p>
 ${stage===0?`<p>Was bedeutet „${esc(h.form)}“ hier?</p>
 <div class="stack">${options.map(x=>btn(esc(newsWords[x].de),`answerNews(${n},0,${k},${x},this)`)).join('')}</div>`:
 `<p>${stage===1?'Setze die passende Form ein · '+esc(w.es):'Nenne die Grundform auf Spanisch. Bei Nomen bitte mit Artikel.'}</p>
 <form class="stack" onsubmit="answerNews(${n},${stage},${k});return false">
 <input id="newsInput" lang="es" aria-label="Deine Lösung" autocomplete="off" placeholder="Auf Spanisch …">
 <div class="pair"><button>Prüfen</button><button type="button" onclick="answerNews(${n},${stage},${k},-1)">Auflösen</button></div></form>`}
 <div id="newsFeedback" aria-live="polite"></div>`
}
function answerNews(n,s,k,id,el){
 const a=headlines[n],h=a.hits[k],w=newsWords[h.id]
 const correct=s===0?id===h.id:norm($('newsInput').value)===norm(s===1?h.form:w.es)
 if(!correct&&id!==-1){
  if(el)el.disabled=true
  $('newsFeedback').innerHTML='<div class="warn">Versuche es noch einmal. '+(s===0?'Thema · '+w.topic:esc(w.de)+' · Achte auf Akzente und Zahl.')+'</div>'
  return
 }
 $('newsTask').innerHTML=`<div class="note stack"><small>${correct?'¡Muy bien!':'Auflösung'}</small><p lang="es">${fragment(a,h,0)}</p>${reply(w.es,w.de)}
 ${k+1<a.hits.length?btn('Nächster Begriff',`$('newsTask').innerHTML=newsExercise(${n},${s},${k+1})`):'<p>Jetzt bist du dran. Fasse die Meldung laut zusammen.</p>'}</div>`
}
function saveNews(n,el){
 headlines[n].hits.forEach(h=>enroll(newsWords[h.id].id))
 save()
 el.textContent='Im Lernstapel ✓'
 el.disabled=true
}
