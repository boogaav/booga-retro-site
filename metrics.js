// Only fixed labels and random IDs go to the first-party collector.
;(()=>{
 const page=document.currentScript.dataset.page,key='booga.metrics.v1',life=30*86400000
 if(window.top!==window||!crypto.randomUUID||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
 let visitor,setting,started=false
 try{setting=JSON.parse(localStorage.getItem(key));if(setting?.until<Date.now())setting=null}catch{return}
 const panel=document.createElement('aside')
 panel.setAttribute('aria-label','Analytics preferences')
 panel.style.cssText='background:#faf9f5;color:#213b30;font:14px/1.45 system-ui;padding:12px 16px;text-align:center;border-top:1px solid #ccd5cc;box-sizing:border-box;isolation:isolate'
 document.body.append(panel)
 function button(label,fn){
  const b=document.createElement('button')
  b.type='button';b.textContent=label;b.onclick=fn
  b.style.cssText='display:inline-block;cursor:pointer;background:transparent;border:1px solid #9aada2;color:inherit;font:inherit;border-radius:24px;padding:7px 13px;margin:4px'
  panel.append(b)
 }
 function choose(yes){
  setting={until:Date.now()+life,id:yes?visitor||crypto.randomUUID():null}
  try{localStorage.setItem(key,JSON.stringify(setting))}catch{return}
  sync()
 }
 function prompt(){
  panel.style.position='fixed';panel.style.inset='auto 0 0';panel.style.zIndex='2147483600'
  panel.textContent='Allow anonymous analytics? I use a random browser ID for 30 days to see visits, clicks and where people stop. No form or chat content. '
  button('Decline',()=>choose(false));button('Allow',()=>choose(true))
 }
 function emit(action,click=false){
  if(!visitor)return
  try{
   if(JSON.parse(localStorage.getItem(key))?.id!==visitor||setting.until<Date.now())return
   fetch('https://booga-dot-bridge.boogaav.workers.dev/v1/metrics',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,
    body:JSON.stringify({visitor,page,action,click})}).catch(()=>{})
  }catch{}
 }
 function sync(){
  visitor=setting?.id
  if(!setting)return prompt()
  panel.style.position='relative';panel.style.inset='auto';panel.style.zIndex='auto';panel.replaceChildren()
  button('Analytics · '+(visitor?'on':'off'),prompt)
  if(visitor&&!started){started=true;start()}
 }
 function start(){
  window.boogaEvent=action=>emit(action)
  emit('View')
  addEventListener('pageshow',e=>{if(e.persisted)emit('View')})
  document.addEventListener('click',e=>{
   const control=e.target.closest?.('[data-metric]')
   if(control)emit(control.dataset.metric,true)
  },true)
  const form=document.querySelector('#apply form')||document.querySelector('form')
  if(page==='Build')form?.addEventListener('input',()=>emit('Application started'),{once:true})
  const video=document.querySelector('#cinema video')
  video?.addEventListener('play',()=>emit('Film played'))
  video?.addEventListener('ended',()=>emit('Film finished'))
  const levels=[25,50,75,90]
  function depth(){
   const range=document.documentElement.scrollHeight-innerHeight
   while(range>0&&scrollY*100/range>=levels[0])emit('Scroll '+levels.shift()+'%')
  }
  addEventListener('scroll',depth,{passive:true});depth()
 }
 sync()
})()
