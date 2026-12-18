import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
const page=readFileSync(new URL('../build/index.html',import.meta.url),'utf8')
const script=page.split('<script>')[1].split('</script>')[0]
const calls=[]
const els=Object.fromEntries([...page.matchAll(/ id="([^"]+)"/g)].map(([,id])=>[id,{value:'',focus(){},reset(){}}]))
const {application,email,link,project,ask,status,submit}=els
const send=()=>application.onsubmit({preventDefault(){}})
let fail=true
runInNewContext(script,{crypto:{randomUUID},AbortSignal,document:{getElementById:id=>els[id]},fetch:async(url,options)=>{
 const body=JSON.parse(options.body)
 calls.push({url,body})
 if(url.endsWith('start'))return {ok:true,json:()=>({key:'test'})}
 assert.equal(options.headers.Authorization,'Bearer test')
 if(fail)throw Error('offline')
 return {ok:true,json:()=>({messages:[{id:body.id,text:body.text}],pending:true})}
}})
await send()
assert.equal(calls.length,0)
email.value='a'.repeat(148)+'@example.com'
project.value='a'.repeat(135)
link.value='https://example.com/'+'x'.repeat(190)
ask.value='x'.repeat(360)
await send()
assert.equal(submit.disabled,false)
assert.ok(status.textContent.includes('email'))
assert.ok(calls[1].body.text.length<=1000)
assert.equal(calls[1].body.dot,true)
fail=false
await Promise.all([send(),send()])
assert.equal(calls[2].body.id,calls[1].body.id)
assert.equal(application.hidden,true)
assert.ok(status.textContent.includes('received'))
await send()
assert.equal(calls.length,3)
console.log('Application checks passed')
