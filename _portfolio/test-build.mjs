import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const page=readFileSync(new URL('../build/index.html',import.meta.url),'utf8')
assert.doesNotMatch(page,/Founding members|Send application|dot:true|Apply to join/)
assert.match(page,/id="email" type="email" required/)
const els=Object.fromEntries([...page.matchAll(/ id="([^"]+)"/g)].map(([,id])=>[id,{value:'',focus(){},setAttribute(){},showModal(){this.open=true},close(){this.open=false;this.onclose()}}]))
const {write,voice,composer,message,email,draft,send,record}=els
let stopped=0,tick
class Recorder{
 start(){this.state='recording'}
 stop(){this.state='inactive';this.ondataavailable({data:new Blob(['audio'],{type:'audio/webm'})});this.onstop?.()}
}
const calls=[]
const ctx={window:{MediaRecorder:Recorder,addEventListener(){}},document:{getElementById:id=>els[id],addEventListener(){}},navigator:{mediaDevices:{}},location:{href:''},MediaRecorder:Recorder,Blob,AbortController,setTimeout,clearTimeout,setInterval(fn){tick=fn},clearInterval(){},fetch:async(url,opts)=>{
 calls.push(url.split('/').pop())
 if(url.endsWith('/audio'))assert.equal(opts.body.type,'audio/webm')
 return Response.json({key:'test',text:'A rough cut'})
}}
runInNewContext(page.split('<script>')[1].split('</script>')[0],ctx)
write.onclick()
assert.ok(composer.open)
draft.reportValidity=()=>email.value.includes('@')
message.value='Film & music'
const submit=()=>draft.onsubmit({preventDefault(){}})
submit();assert.equal(ctx.location.href,'')
email.value='a+b@example.org';submit()
const link=new URL(ctx.location.href)
assert.equal(link.pathname,'boogaav@gmail.com')
assert.equal(link.searchParams.get('body'),'Reply to: a+b@example.org\r\n\r\nFilm & music')
composer.close()
const flush=()=>new Promise(r=>setImmediate(r))
voice.onclick();await flush()
assert.equal(send.disabled,false);assert.match(els.status.textContent,/unavailable/)
ctx.navigator.mediaDevices.getUserMedia=async()=>({getTracks:()=>[{stop(){stopped++}}]})
await record.onclick();composer.close()
assert.equal(stopped,1);assert.deepEqual(calls,[])
voice.onclick();await flush()
for(let i=0;i<30;i++)tick()
await flush()
assert.equal(stopped,2)
assert.deepEqual(calls,['start','audio'])
assert.equal(message.value,'Film & music A rough cut')
assert.equal(message.readOnly,false)
assert.equal(send.disabled,false)
console.log('Build DM, required email, denied mic, recording cancellation, time limit and editable transcription passed')
