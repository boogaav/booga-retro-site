import {readFileSync,existsSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const order=['Pawn Star','Crypto Millionaire','Colony','Pretend','Berlin Calling','Champion','Дніпро Кобзаря','Vibe With Me','Man of Crypto','ChainstalkerZ']
assert.doesNotMatch(html,/handshake-film|YylVp-8jLUA|Handshake · Trailer/)
assert.match(html,/href="https:\/\/handshake\.monster"/)
const cards=Array.from(html.matchAll(/data-preview="([^"]+)"[^>]*class="card" data-type="Film &amp; shows"/g),m=>m[1])
function element(){
 const children=new Map()
 return {dataset:{},firstChild:{},classList:{toggle(){}},addEventListener(){},setAttribute(){},
  querySelector(s){if(!children.has(s))children.set(s,element());return children.get(s)},
  querySelectorAll(){return [element(),element()]},showModal(){this.open=true},play(){return Promise.resolve()},
  replaceChildren(){},focus(){},scrollIntoView(){}}
}
const root=element(),get=s=>root.querySelector(s)
const tiles=Array.from(html.matchAll(/<a data-preview="([^"]+)" data-caption="([^"]+)"[^>]*href="([^"]+)"[^>]*>.*?src="([^"]+)".*?<b>(.*?)<\/b>/g),([,preview,caption,href,src,name])=>{
 assert.ok(existsSync(new URL('..'+src,import.meta.url)),src)
 const item=element()
 item.dataset={preview,caption};item.href=href
 item.querySelector('b').textContent=name
 item.querySelector('img').src=src
 return item
})
assert.deepEqual(tiles.map(t=>t.querySelector('b').textContent),order)
assert.deepEqual(cards,tiles.map(t=>t.dataset.preview))
const hero=get('#film'),buttons=[element(),element()],box=get('#work-preview'),cinema=get('#cinema')
const document={querySelector:get,getElementById:id=>get('#'+id),createElement:element,addEventListener(){},
 querySelectorAll:s=>({'.reel a':tiles,'.bar button':buttons,'[data-preview]':[hero,...tiles]})[s]||[]}
const context={document,location:{hash:''}}
for(const [,code] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){
 if(code.includes('function showFilm')||code.includes('const room={pretend'))runInNewContext(code,context)
}
get('.all-films').onclick()
assert.ok(get('#videos').open)
for(const [i,title] of order.entries()){
 assert.equal(hero.querySelector('.caption').firstChild.data,title)
 for(const item of [tiles[i],hero]){
  cinema.open=box.open=false
  item.onclick({preventDefault(){}})
  const modal=cinema.open?cinema:box
  assert.ok(modal.open)
  assert.equal(modal.querySelector('strong').textContent,title)
  if(title==='Man of Crypto'){
   assert.equal(item.href,'https://www.youtube.com/watch?v=2nvN0Zr7MdQ')
   assert.equal(box.querySelector('.original').href,item.href)
   assert.equal(new URL(box.querySelector('iframe').src).pathname,'/embed/2nvN0Zr7MdQ')
   assert.equal(box.querySelector('iframe').hidden,false)
  }
  if(cinema.open)assert.equal(modal.querySelector('video').src,tiles[i].href)
 }
 buttons[1].onclick()
}
assert.equal(hero.dataset.preview,'pawn-star')
buttons[0].onclick()
assert.equal(hero.dataset.preview,'chainstalkerz')
console.log('Film order, posters, gallery, player routing and wraparound passed')
