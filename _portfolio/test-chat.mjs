import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
assert.equal(html.match(/href="https:\/\/proofofretreat.me\/#stay-info" data-metric="Join batch 3"/g)?.length,2)
const script=html.split('<!--dot-bridge-->')[1].split('<script>')[1].split('</script>')[0]
const noop=()=>{}, els={}
function get(id){
 return els[id]??={style:{removeProperty:noop,setProperty:noop},classList:{toggle:noop},setAttribute:noop,addEventListener:noop,append:noop,replaceChildren:noop,removeAttribute:noop,focus:noop,querySelector:get,cloneNode:()=>({}),showModal(){this.open=true},toggleAttribute:noop}
}
let attempts=0,plays=0,current
class AudioContext{
 async resume(){}
 async decodeAudioData(buf){assert.ok(buf.byteLength>1000);return buf}
 createBufferSource(){return {connect:noop,stop:noop,start(){plays++;current=this}}}
 createAnalyser(){return {connect:noop,getByteFrequencyData:noop,frequencyBinCount:20}}
 close(){}
}
const api=async(url,opts)=>{
 if(url.endsWith('start')){
  if(++attempts===1)throw Error('offline')
  return Response.json({key:'test'})
 }
 return opts.headers.Authorization==='Bearer expired'?new Response('',{status:401}):Response.json({messages:[{role:'assistant',text:'Earlier answer'}]})
}
const storage=new Map([['booga-bridge','expired']])
const context={document:{createElement:get,getElementById:get,querySelectorAll:()=>[],addEventListener:noop},window:{addEventListener:noop},AudioContext,innerHeight:800,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},animatePortrait:noop,requestAnimationFrame:noop,cancelAnimationFrame:noop,clearInterval,clearTimeout,Blob,AbortSignal,atob,fetch:api,navigator:{mediaDevices:{getUserMedia:()=>new Promise(()=>{})}}}
runInNewContext(script.replace(/\}\)\(\)\s*$/, 'window.openChat=openChat;window.reset=reset})()'),context)
const modes={}
get('bridge').classList={toggle:(k,v)=>modes[k]=v}
await context.window.openChat(false,true)
assert.equal(modes.taped,true)
assert.equal(modes.uncovering,false)
assert.doesNotMatch(html.split('<section class="hero">')[1].split('</section>')[0],/data-quote/)
assert.match(html,/class="cta" href="\/build\/"/)
assert.equal(get('send').textContent,'Retry')
assert.equal(get('send').disabled,false)
get('input').value='My draft'
get('form').onsubmit({preventDefault:noop})
await new Promise(r=>setImmediate(r))
assert.equal(get('send').textContent,'Send')
assert.equal(get('send').disabled,false)
assert.equal(get('input').value,'My draft')
context.window.reset();get('bridge').open=false
assert.equal(plays,0)
assert.match(html,/id="uncover"[^>]*>Uncover tape/)
assert.equal(html.match(/class="mouth-tape"/g).length,2)
await get('uncover').onclick()
await get('uncover').onclick()
assert.equal(get('bridge').open,true)
assert.match(html,/Hi, I’m Booga’s AI. He shut my mouth ’cause I talk too much./)
assert.equal(plays,1)
assert.equal(get('state').textContent,'Speaking…')
assert.equal(get('send').disabled,false)
console.log('Both Batch 3 links, expired session, connection retry, draft retention and returning visitor greeting passed')

const key='booga-project-note'
assert.ok(!storage.has(key))
get('memoryButton').onclick()
get('projectNote').value='Short film'
get('remember').onclick()
assert.equal(JSON.parse(storage.get(key)).text,'Short film')
get('memoryButton').onclick()
assert.equal(get('projectNote').value,'Short film')
get('erase').onclick()
assert.ok(!storage.has(key))
storage.set(key,JSON.stringify({text:'Expired',until:Date.now()-1}))
get('memoryButton').onclick()
assert.ok(!storage.has(key))
assert.equal(get('projectNote').value,'')
console.log('Memory defaults off, restores on request, forgets and expires')

context.location={href:''}
const submitDM=()=>get('dmForm').onsubmit({preventDefault:noop})
get('replyTo').checkValidity=()=>true
get('dmText').value='My film & budget?'
for(const bad of ['','bad','test@bad','a@b.net\nBcc: test@example.com']){
 get('replyTo').value=bad
 submitDM()
 assert.equal(context.location.href,'')
}
get('replyTo').value='a+b@example.com'
submitDM()
const draft=new URL(context.location.href)
assert.equal(draft.pathname,'boogaav@gmail.com')
assert.equal(draft.searchParams.get('body'),'Reply to: a+b@example.com\r\n\r\nMy film & budget?')
console.log('Quote tape, CTA and email draft validation passed')

let next
context.setTimeout=(fn,ms)=>next={fn,ms}
context.clearTimeout=id=>{if(id===next)next=null}
async function reopen(){
 context.window.reset();get('bridge').open=false
 context.navigator.mediaDevices={getUserMedia:async()=>{throw Error('Permission denied')}}
 await get('uncover').onclick()
}
const flush=()=>new Promise(resolve=>setImmediate(resolve))
await reopen()
const before=plays
for(const pause of [3000,4000,5500]){
 current.onended()
 assert.equal(next.ms,pause)
 const fire=next.fn;next=null;fire();await flush()
 assert.equal(get('state').textContent,'Speaking…')
}
current.onended()
assert.equal(plays,before+3)
assert.equal(next,null)
assert.match(get('state').textContent,/Mic unavailable/)
for(const stop of [()=>get('input').oninput(),()=>get('speaker').onclick(),()=>context.window.reset()]){
 await reopen();current.onended()
 const resume=next.fn,count=plays
 stop();assert.equal(next,null)
 resume();await flush();assert.equal(plays,count)
}
console.log('No mic, timed follow-ups, finite playback, typing, mute and close passed')
