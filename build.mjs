import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
const read = file=>readFileSync('src/'+file,'utf8').trim()
const lines = file=>read(file+'.txt').split('\n')
const pairs = s=>s.split(';').map(x=>x.split('='))
const lessons = read('lessons.txt').split('\n\n').map(l=>{
 const [[title,theme,rule],a,b,c,[words],test,ear,[task]]=l.split('\n').map(line=>line.split('|'))
 return {title,theme,rule,dialog:[a,b,c],words:pairs(words),test,ear,task}
})
const words=lines('words').map(line=>{const [t,s]=line.split('|');return [t,pairs(s)]})
const extra=lines('extra').map(l=>l.split('|'))
const field=lines('field').map(l=>l.split('|'))
const ref=read('reference.txt').split('\n\n')
const newsWords=lines('news-words').map(line=>line.split('|').slice(0,3))
const edition=JSON.parse(read('edition.json'))
const listening=read('listening.txt').split('\n\n').map(block=>{
 const [meta,script,translation,dict,questions,vocab]=block.split('\n').map(line=>line.trim())
 const [title,module,focus]=meta.split('|')
 return {title,module:+module,focus,script,translation,dict,
  questions:questions.split(';').map(q=>{const [text,...a]=q.split('|');return {text,a}}),
  vocab:pairs(vocab)}
})
const db={lessons,words,extra,field,ref,newsWords,edition,listening}
const page=read('template.html')
 .replace('@STYLE@',()=>read('style.css'))
 .replace('@DATA@',()=>JSON.stringify(db).replaceAll('<','\\u003c'))
 .replace('@ART@',()=>read('quito.svg'))
 .replace('@APP@',()=>read('scenes.js')+'\n'+read('app.js').replace('/* NEWS */',()=>read('news.js')).replace('/* LISTENING */',()=>read('listening.js')))
mkdirSync('docs',{recursive:true})
writeFileSync('docs/index.html',page+'\n')
writeFileSync('docs/grammatik.html','<!doctype html><meta charset=utf-8><meta http-equiv=refresh content="0;url=index.html#buch"><a href="index.html#buch">Zum Handbuch</a>\n')
