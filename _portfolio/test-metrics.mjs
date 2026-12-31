import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
const code=readFileSync('metrics.js','utf8')
const events=[],choices={},hooks={},storage=new Map()
function load(gpc=false){
 const el=()=>({style:{},setAttribute(){},replaceChildren(){},append(b){choices[b.textContent]=b.onclick}})
 const form={addEventListener(k,fn){hooks[k]=fn}}
 const document={currentScript:{dataset:{page:'Build'}},body:el(),createElement:el,querySelector:s=>s.includes('form')?form:null,documentElement:{scrollHeight:1800},...form}
 const window={};window.top=window
 runInNewContext(code,{location:{hash:'',origin:'http://localhost'},document,window,crypto:{randomUUID},navigator:{globalPrivacyControl:gpc},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},addEventListener:form.addEventListener,innerHeight:800,scrollY:0,fetch:async(url,opts)=>events.push(JSON.parse(opts.body))})
 return window
}
load();assert.equal(events.length,0);choices.Decline();load();assert.equal(events.length,0)
choices['Analytics · off']();choices.Allow();assert.equal(events[0].action,'View')
const w=load()
assert.equal(events[0].visitor,events[1].visitor)
hooks.input({target:{value:'private'}})
hooks.click({target:{closest:()=>({dataset:{metric:'Email'},textContent:'private'})}})
w.boogaEvent('Application received')
assert.deepEqual(events.map(x=>x.action),['View','View','Application started','Email','Application received'])
assert.ok(!JSON.stringify(events).includes('private'))
load(true);choices['Analytics · on']();choices.Decline();w.boogaEvent('Application submitted')
assert.equal(events.length,5)
console.log('Consent, returning ID, clicks, form privacy, withdrawal and GPC passed')
