import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const script=readFileSync(new URL('../analytics-frame.html', import.meta.url),'utf8').split('<script>')[1].split('</script>')[0]
test('the analytics frame requires consent, same-origin parent and fixed fields',()=>{
 const parent={},origin='https://booga.me'
 let receive,grant=false,loads=0
 const ctx={parent,location:{origin},navigator:{},addEventListener:(name,fn)=>{receive=fn},
   document:{createElement:()=>({}),head:{append(){loads++}}},
   localStorage:{getItem:()=>JSON.stringify({google:grant,id:'anonymous',until:Date.now()+60000})}}
 ctx.window=ctx
 runInNewContext(script,ctx)
 const event={origin,source:parent,data:{name:'page_view',path:'/build/',text:'private',ref:'example.org/private'}}
 receive(event)
 grant=true
 receive({...event,source:{}})
 receive({...event,origin:'https://other.example'})
 receive({...event,data:{name:'private',path:'/'}})
 receive({...event,data:{name:'page_view',path:'/build/?private'}})
 assert.equal(loads,0)
 receive(event)
 receive({...event,data:{name:'form_start',path:'/build/'}})
 grant=false
 receive(event)
 assert.equal(loads,1)
 assert.deepEqual(Array.from(ctx.dataLayer).filter(a=>a[0]==='event').map(a=>a[1]),['page_view','form_start'])
 assert.doesNotMatch(JSON.stringify(ctx.dataLayer),/private|anonymous/)
})
