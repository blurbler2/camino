import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const script = name => readFileSync('docs/'+name+'.html','utf8').split('<script>')[1].split('</script>')[0]
const input={value:'Test'},form={querySelector:()=>input}
const nodes={}
const document={getElementById:id=>nodes[id]??={querySelector:()=>form,lastElementChild:{scrollIntoView(){}}}}
const localStorage={}
const app={document,localStorage}
runInNewContext(script('index')+`
for(let i=0;i<8;i++){
 state.i=i
 mode=0
 render()
 for(let j=0;j<3;j++)form.onsubmit({preventDefault(){}})
 for(mode=1;mode<=2;mode++)for(n=0;n<4;n++){
  render()
  input.value=mode===1?data[i][4].split(';')[n].split('=')[0]:data[i][5].split('=')[1]
  form.onsubmit({preventDefault(){}})
  if(!document.getElementById('result').innerHTML.includes('Richtig'))throw Error(i)
 }
}`,{...app,form,input})
runInNewContext(script('index'),{...app})
assert.equal(nodes.count.textContent,'8 von 8 Gesprächen')
assert.equal(Object.keys(JSON.parse(localStorage.camino).known).length,32)
const main={},select={value:'',add(){}},search={value:''}
runInNewContext(script('grammatik'),{Option:class{},document:{querySelector:k=>({main,select,input:search})[k]}})
assert.equal(main.innerHTML.split('<section>').length-1,20)
search.value='subjuntivo'
search.oninput()
assert.match(main.innerHTML,/Subjuntivo/)
select.value='0'
select.onchange()
assert.equal(main.innerHTML.split('<section>').length-1,1)
console.log('Camino OK')
