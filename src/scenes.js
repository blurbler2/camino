// Each turn has two intents. The chosen intent sets the spoken reply before the next question.
const scenes=[
 ['Un taxi en Quito','Taxista','Gib ein Ziel an, reagiere auf eine Sperre und kläre die Bezahlung.',[
 ['Buenas tardes, ¿a dónde le llevo?','Wohin darf ich Sie fahren?',
 ['centro|plaza|hotel','Al centro histórico, por favor.','La calle del centro está cerrada.'],
 ['aeropuerto|terminal','A la terminal, por favor.','Hay mucho tráfico en la vía.']],
 ['¿Quiere que tome otra ruta o prefiere bajarse aquí?','Andere Route oder hier aussteigen?',
 ['otra|ruta|siga|sigamos|continue','Mejor tome otra ruta.','Listo, por el otro lado llegamos en diez minutos.'],
 ['aqui|bajar|bajo|bajarme|quedo','Me bajo aquí, gracias.','De acuerdo, le dejo aquí en la esquina.']],
 ['¿Va a pagar en efectivo o por transferencia?','Bar oder per Überweisung?',
 ['efectivo|cambio|billete','En efectivo. ¿Tiene cambio?','Sí, tengo cambio. ¡Que tenga un buen día!'],
 ['transferencia|transferir','Por transferencia, si se puede.','Perfecto, ya le paso los datos. Muchas gracias.']]]],
 ['Un desayuno','Camarera','Bestelle ein Getränk, wähle eine Beilage und bitte um die Rechnung.',[
 ['Buenos días, ¿qué le traigo para tomar?','Was möchten Sie trinken?',
 ['cafe|cafecito|capuchino','Quisiera un café, por favor.','El café es de Loja. ¡Es muy rico!'],
 ['jugo|agua|te','Un jugo de mora, por favor.','Enseguida le traigo su bebida.']],
 ['Para comer tenemos huevos o fruta. ¿Qué prefiere?','Eier oder Obst?',
 ['huevo|huevos|revueltos','Me da dos huevos revueltos, por favor.','Los huevos vienen con pan.'],
 ['fruta|frutas|papaya','Para mí, fruta.','Hoy hay piña y papaya.']],
 ['¿Le traigo la cuenta o quiere pedir algo más?','Rechnung oder noch etwas bestellen?',
 ['cuenta|pagar|nada','La cuenta, por favor.','¡Claro! Le dejo la cuenta aquí.'],
 ['otro|otra|pan|algo mas','Un poco más de pan, por favor.','Con mucho gusto, enseguida vuelvo.']]]],
 ['Últimos pasajes','Vendedor','Kaufe Fahrkarten. Entscheide, ob du auf einen anderen Bus wartest.',[
 ['¿Viaja a Latacunga o a Baños?','Geht es nach Latacunga oder Baños?',
 ['latacunga','Voy a Latacunga.','Para Latacunga hay un bus a las tres.'],
 ['banos','Quiero ir a Baños.','El de Baños sale a las cuatro.']],
 ['¿Cuántos pasajes quiere?','Wie viele Fahrkarten möchten Sie?',
 ['uno|un|una|1','Solo uno, por favor.','Solo queda un puesto al fondo.'],
 ['dos|2|pareja','Dos pasajes, por favor.','Solo quedan dos puestos separados.']],
 ['¿Le sirve o quiere esperar al siguiente bus?','Geht das oder warten Sie auf den nächsten Bus?',
 ['esperar|espero|siguiente|proximo','Prefiero esperar al siguiente.','Perfecto, sale una hora después. Aquí tiene.'],
 ['sirve|bien|vale|perfecto|acepto','Está bien así, gracias.','Aquí tiene. El bus sale del andén tres.']]]],
 ['En casa de amigos','Lucía','Reagiere auf eine Einladung und vereinbare ein Treffen.',[
 ['Este finde vamos a cocinar. ¿Puedes venir el sábado o el domingo?','Kannst du Samstag oder Sonntag kommen?',
 ['sabado','El sábado me va bien.','Genial, el sábado vienen también mis primos.'],
 ['domingo','Solo puedo el domingo.','El domingo está bien, estaremos en casa.']],
 ['¿Prefieres venir a almorzar o a cenar?','Lieber mittags oder abends?',
 ['almorzar|almuerzo|mediodia|medio dia','Me gustaría ir a almorzar.','Entonces te esperamos a la una.'],
 ['cenar|cena|noche','Mejor a cenar.','Perfecto, ven a las siete.']],
 ['¿Puedes traer algo de tomar o un postre?','Kannst du ein Getränk oder einen Nachtisch mitbringen?',
 ['postre|pastel|torta|helado','Traigo un postre.','¡Qué rico! Yo pongo las bebidas.'],
 ['tomar|vino|agua|bebida|bebidas|jugo','Puedo llevar algo de tomar.','¡Gracias! Yo preparo el postre.']]]],
 ['Cambio de planes','Guía','Wähle ein Ziel und finde einen Plan B für schlechtes Wetter.',[
 ['Mañana podemos ir al volcán o a la laguna. ¿Qué prefieren?','Zum Vulkan oder zur Lagune?',
 ['volcan|cotopaxi','Queremos ir al volcán.','Para el volcán hay que salir muy temprano.'],
 ['laguna|quilotoa','Preferimos la laguna.','La laguna queda a dos horas de aquí.']],
 ['Parece que va a llover. ¿Cambiamos de día o salimos igual?','Tag ändern oder trotzdem los?',
 ['cambiar|cambiamos|otro|pasado','¿Podemos ir otro día?','Sí, podemos ir el viernes.'],
 ['igual|salimos|vamos|manana','Salgamos igual si se puede.','Muy bien. Si cierran el camino, visitamos el pueblo.']],
 ['¿Dónde les recojo, en el hotel o en la plaza?','Abholung am Hotel oder am Platz?',
 ['hotel|hostal','En el hotel, por favor.','Perfecto, les espero en la recepción.'],
 ['plaza|centro','En la plaza del centro.','De acuerdo, nos vemos delante de la iglesia.']]]],
 ['El último día','Mateo','Erzähle, was dir gefallen hat. Plane ein Wiedersehen und halte Kontakt.',[
 ['¿Qué disfrutaste más, la comida o los paisajes?','Essen oder Landschaften?',
 ['comida|platos|ceviche|cocina','Me encantó la comida, sobre todo el ceviche.','La próxima vez cocinamos juntos.'],
 ['paisajes|paisaje|montanas|andes','Los paisajes, especialmente los Andes.','Todavía hay muchos sitios que no conoces.']],
 ['¿Crees que volverás pronto o falta mucho?','Kommst du bald wieder oder dauert es noch?',
 ['pronto|mes|verano|este ano','Espero volver pronto.','¡Qué alegría! Te guardo una habitación.'],
 ['mucho|anos|falta|no se|proximo ano','Todavía no sé, creo que falta mucho.','Entonces quizás te visite yo en Viena.']],
 ['¿Seguimos en contacto por mensajes o prefieres que te llame?','Nachrichten oder anrufen?',
 ['mensajes|mensaje|escribeme|whatsapp','Mándame mensajes, por favor.','Te escribo esta noche. ¡Buen viaje!'],
 ['llames|llamame|llamada|llamar','Prefiero que me llames.','Te llamo el domingo. ¡Hasta pronto!']]]]
]
let stageIndex=0,sceneID=0
function scene(i){
 stageIndex=0;sceneID=i
 const [title,who,task]=scenes[i]
 return `<div class="narrow stack">${back('Sprechen','reden')}<small class="eyebrow">${who} · Verzweigter Dialog</small><h1>${title}</h1>
 <p>${task}</p><p class="dim">Antworte auf Spanisch per Tastatur oder Gerätediktat. Schlüsselwörter wählen den nächsten Satz. Verneinungen und Grammatik werden nicht zuverlässig erkannt. Probiere bei Bedarf die Beispiele.</p>
 <div id="chat" class="stack">${promptLine('')}</div></div>`
}
function promptLine(lead){
 const [q,de,a,b]=scenes[sceneID][3][stageIndex]
 return `<div class="bubble stack"><div class="spread"><b>${lead} ${q}</b>${listen(lead+' '+q)}</div>${hint('Frage auf Deutsch','<p>'+de+'</p>')}</div>
 <div id="reply" class="stack"><form class="row" onsubmit="respond();return false"><input required id="say" aria-label="Dein Satz" lang="es" placeholder="Tu respuesta …" autocomplete="off"><button class="primary" aria-label="Senden">${icon('right')}</button></form>
 <div id="clarify" role="status"></div>
 <details id="options"><summary>Antwortideen</summary><div class="stack">${[a,b].map((x,j)=>btn(x[1],`useOption(${j+2})`)).join('')}</div></details></div>`
}
function useOption(j){
 $('say').value=scenes[sceneID][3][stageIndex][j][1]
 $('say').focus()
}
function intent(line,v){
 const txt=' '+fold(v).replace(/[^a-z0-9]+/g,' ')+' '
 return line.slice(2).find(a=>a[0].split('|').some(w=>txt.includes(' '+w+' ')))
}
function respond(){
 const v=$('say').value.trim(),turns=scenes[sceneID][3]
 const answer=intent(turns[stageIndex],v)
 if(!answer){
  $('clarify').innerHTML='¿Me lo puedes decir de otra manera? <br>Versuche eines der Beispiele oder passe es an.'
  $('options').open=true;return
 }
 stageIndex++
 const next=stageIndex<turns.length?promptLine(answer[2]):`<div class="bubble spread"><b>${answer[2]}</b>${listen(answer[2])}</div>
 <div class="pair">${btn('Anderen Weg versuchen','render()')}${link('Nächstes Gespräch','szene/'+((sceneID+1)%scenes.length))}</div>`
 $('reply').outerHTML='<div class="answer">'+esc(v)+'</div>'+next
 speak(sounds.length-1)
 $('chat').lastElementChild.scrollIntoView({block:'center'})
}
