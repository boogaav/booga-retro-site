// Only fixed labels and random IDs go to the first-party collector.
;(()=>{
 const page=document.currentScript.dataset.page,key='booga.metrics.v1',life=30*86400000
 if(window.top!==window||!crypto.randomUUID||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
 let visitor,setting,started=false,frame,ready=false,pending=[]
 const paths={'Home':'/','Build':'/build/','Unit':'/unit/','Yellow Hands':'/yellowhands/','Spark':'/spark/','OurSong':'/oursong/','GoldPrice.Earth':'/goldprice/','Day X':'/dayx/','Dovie':'/dovie/'}
 const labels={'View':'page_view','Chat opened':'chat_open','Message accepted':'message_accepted','Review requested':'review_request','Film played':'video_start','Film finished':'video_complete','Application started':'form_start','Waitlist joined':'sign_up','Build With Booga':'build_open','View my work':'work_open'}
 function stopGA(){
  frame?.remove();frame=null;ready=false;pending=[]
 }
 function sendGA(action,click){
  if(!setting.google||!(location.origin==='https://booga.me'||location.origin==='https://www.booga.me')||!Object.hasOwn(paths,page))return
  const name=Object.hasOwn(labels,action)?labels[action]:click?'navigation_click':null
  if(!name)return
  if(!frame){
   frame=document.createElement('iframe')
   frame.hidden=true;frame.title='Analytics';frame.referrerPolicy='no-referrer'
   frame.src='/analytics-frame.html'
   frame.onload=()=>{
    if(!frame)return
    ready=true
    for(const event of pending)frame.contentWindow.postMessage(event,location.origin)
    pending=[]
   }
   document.body.append(frame)
  }
  let ref=''
  try{
   const source=new URL(document.referrer)
   if(source.protocol==='https:'&&['www.google.com','www.bing.com','x.com','t.co','t.me','chatgpt.com','www.linkedin.com','www.youtube.com','www.instagram.com','civ.fm'].includes(source.hostname))ref=source.hostname
  }catch{}
  const event={name,path:paths[page],ref}
  if(ready)frame.contentWindow.postMessage(event,location.origin)
  else if(pending.length<32)pending.push(event)
 }
 addEventListener('storage',e=>{if(e.key===key||!e.key)stopGA()})
 if(location.hash==='#hq-internal')try{localStorage.setItem(key,JSON.stringify({until:Date.now()+life,id:null}))}catch{return}
 if(navigator.webdriver)return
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
  setting={google:yes,until:Date.now()+life,id:yes?visitor||crypto.randomUUID():null}
  try{localStorage.setItem(key,JSON.stringify(setting))}catch{return}
  if(!yes)stopGA()
  sync()
 }
 function prompt(){
  panel.style.position='fixed';panel.style.inset='auto 0 0';panel.style.zIndex='2147483600'
  panel.textContent='Allow site metrics and Google Analytics? They use cookies and a random browser ID for 30 days to count visits and actions. No form or chat content is sent. '
  button('Decline',()=>choose(false));button('Allow',()=>choose(true))
 }
 function emit(action,click=false){
  if(!visitor)return
  try{
   if(JSON.parse(localStorage.getItem(key))?.id!==visitor||setting.until<Date.now())return
   sendGA(action,click)
   fetch('https://booga-dot-bridge.boogaav.workers.dev/v1/metrics',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,
    body:JSON.stringify({visitor,page,action,click})}).catch(()=>{})
  }catch{}
 }
 function sync(){
  visitor=setting?.id
  if(!setting || (visitor && !setting.google))return prompt()
  panel.style.position='relative';panel.style.inset='auto';panel.style.zIndex='auto';panel.replaceChildren()
  button('Analytics · '+(visitor?'on':'off'),prompt)
  if(visitor&&!started){started=true;start()}else if(visitor)emit("View")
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
