import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const html=readFileSync('docs/index.html','utf8')
const source=html.split('<script>')[1].split('</script>')[0]
const nodes={}
const storage={}
const context={
 document:{getElementById:id=>nodes[id]??={innerHTML:'',focus(){},style:{}}},
 location:{hash:''},
 localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},
 window:{addEventListener(){},scrollTo(){}},
 URL,clearInterval,assert,console
}
runInNewContext(source+`
assert.equal(lessons.length,48)
assert.equal(newsWords.length,208)
assert.equal(newsWords[0].id,906)
assert.ok(headlines.length>=3)
assert.equal(new Set(liveIds).size,liveIds.length)
assert.equal(new Set(headlines.map(h=>h.url)).size,headlines.length)
assert.ok(!lesson(29,0).includes('newsPanel'))
assert.ok(lesson(30,0).includes('newsPanel'))
assert.ok(lesson(47,5).includes('Modul 8'))
for(const [i,a] of headlines.entries()){
 assert.ok(a.hits.length>=1&&a.hits.length<=3)
 assert.ok(sourceLink(a).includes('rel="noopener noreferrer"'))
 assert.ok(!sourceLink({...a,url:'https://example.com/'}))
 for(let stage=0;stage<3;stage++){
  const out=article(i,stage)
  assert.ok(!out.includes('undefined'))
  for(const match of out.matchAll(/onclick="([^"]+)"/g))new Function(match[1])
  for(const [k,h] of a.hits.entries()){
   assert.ok(a.title.includes(h.form))
   newsExercise(i,stage,k)
   $('newsInput').value=stage===1?h.form:newsWords[h.id].es
   answerNews(i,stage,k,h.id,{})
   assert.ok($('newsTask').innerHTML.includes('¡Muy bien!'))
  }
 }
}
assert.ok(!fragment({title:'<img> Gobierno'},{form:'Gobierno'},0).includes('<img>'))
const old=blank()
old.cards[905]={due:day(),level:4}
assert.equal(validate(old).cards[905].level,4)
saveNews(0,{})
const firstNews=liveIds[0]
S.cards[firstNews].level=3
saveNews(0,{})
assert.equal(validate(S).cards[firstNews].level,3)
S=blank()
console.log('Noticias OK',headlines.length,'articles and',liveIds.length,'terms')
assert.equal(field.length,27)
assert.equal(ref.length,20)
assert.equal(bookItems.length,906+208)
assert.equal(deadline,Date.UTC(2027,1,1)/86400000)
for(const page of [home(),plan(),talk(),book(),setup(),cards(),verbs()]){
 assert.ok(page.includes('<h1>'))
 assert.ok(!page.includes('undefined'))
}
for(const {es,de} of bookItems)assert.ok(es&&de)
for(const [title,ids] of groups)assert.ok(ids.length>0)
for(const [i,l] of lessons.entries()){
 assert.equal(l.ear.length,6)
 assert.equal(l.test.length,4)
 assert.ok(l.test[0].includes('___'))
 assert.equal(l.dialog.length,3)
 for(const [r,v] of l.dialog.entries()){
  assert.equal(v.length,4)
  assert.ok(v.every(Boolean))
  buildSentence(i,r)
  assert.equal(tiles.slice().sort().join(' '),v[2].split(' ').sort().join(' '))
 }
 for(let step=0;step<6;step++){
  const out=lesson(i,step)
  assert.ok(!out.includes('undefined'))
  for(const match of out.matchAll(/onclick="([^"]+)"/g))new Function(match[1])
  finish(i,step)
 }
 assert.ok(complete(i))
}
assert.equal(completed(),48)
assert.equal(nextLesson(),-1)
assert.ok(home().includes('¡Vamos a hablar!'))
for(const [m] of modules.entries())assert.ok(checkPage(m).includes('Modulcheck'))
for(const [i,f] of field.entries()){
 assert.equal(f.length,5)
 assert.ok(fieldPage(i).includes(f[1]))
}
for(const [i,x] of extra.entries()){
 assert.equal(x.length,10)
 assert.ok(!extraPage(i).includes('undefined'))
}
for(const [i,s] of scenes.entries()){
 assert.ok(scene(i).includes(s[0]))
 for(const row of s[3]){
  assert.equal(intent(row,'?'),undefined)
  for(const example of row.slice(2))assert.equal(intent(row,example[1]),example,example[1])
 }
}
assert.equal(Object.keys(S.cards).length,due().length)
const first=due()[0]
queue=[first,1]
rateCard(0)
assert.equal(queue.at(-1),first)
rateCard(1)
assert.equal(S.cards[1].due,day()+1)
rateCard(2)
assert.equal(S.cards[first].due,day()+1)
queue=[first]
rateCard(2)
assert.equal(S.cards[first].due,day()+3)
assert.equal(S.cards[first].level,2)
assert.equal(validate(JSON.parse(localStorage.getItem(storageKey))).cards[first].level,2)
assert.throws(()=>validate({...S,pace:61}))
assert.throws(()=>validate({...S,notes:{l0:42}}))
assert.throws(()=>validate({...S,cards:{99999:{due:1,level:0}}}))
assert.equal(esc('<img>'),'&lt;img&gt;')
assert.ok(chapters('subjuntivo').includes('Subjuntivo'))
assert.ok(resultList('schlussel','').includes('llave'))
for(const [v,s] of Object.entries(verbsDB)){
 assert.equal(s.split('|').length,3)
 for(const forms of s.split('|'))assert.equal(forms.split(' ').length,6)
}
assert.equal(verbsDB.hablar.split('|')[1].split(' ')[0],'hablé')
assert.equal(verbsDB.vivir.split('|')[0].split(' ')[3],'vivimos')
console.log(lessons.length+' lessons, '+field.length+' field sessions, '+bookItems.length+' cards, '+Object.keys(verbsDB).length+' verbs, '+scenes.length+' conversation trees OK')
`,context)
runInNewContext(source+';assert.equal(completed(),48);assert.equal(S.cards[0].level,2)',{...context})
console.log('Saved progress survived a fresh app instance.')
