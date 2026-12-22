import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
const page=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const fn=page.slice(page.indexOf('async function send(text)'),page.indexOf('async function listen('))
for(const [quoteEntry,direct,pending,source,expected] of [
 [true,false,false,'Astra','AI reply · quote'],
 [false,false,false,'Astra','AI reply · portrait'],
 [false,false,false,'System',null],
 [true,true,true,null,null],
 [true,false,true,null,null],
 [true,false,false,'Booga · reviewed',null]
]){
 const events=[],noop=()=>{}
 const ctx={savedNote:()=>"test project",memory:{hidden:true},quoteEntry,direct,pending:false,waiting:false,busy:false,epoch:1,messages:[],crypto:{randomUUID},input:{},quiet:noop,paint:noop,state:noop,speak:noop,window:{boogaEvent:a=>events.push(a)},
 api:async(_,body)=>{assert.equal(body.project,direct?undefined:'test project');assert.equal(body.quote,direct?undefined:quoteEntry);return {messages:[{role:'user',id:body.id},...source?[{role:'assistant',source,text:'private'}]:[]],pending}},
 apply(data){ctx.messages=data.messages;ctx.pending=data.pending}}
 await runInNewContext(fn+"\nsend('private')",ctx)
 assert.deepEqual(events,['Message accepted',...direct?['Review requested']:[],...expected?[expected]:[]])
}
console.log('AI attribution, DM and fallback cases passed')
