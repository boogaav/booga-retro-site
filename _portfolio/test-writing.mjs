import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const page=readFileSync(new URL('../index.html',import.meta.url),'utf8')
const decode=s=>s.replaceAll('&amp;','&')
const books=[...page.matchAll(/<a ([^>]*class="volume"[^>]*)>.*?<h3>(.*?)<\/h3>/g)]
assert.deepEqual(books.map(b=>b[2]),['Jackie Chain Adventure','Flying Villages','Road to Renaissance'])
assert.match(books[0][1],/data-preview="jackie"/)
assert.equal(page.match(/data-metric="Download (EPUB|PDF)"/g).length,4)
const filters=[...page.split('aria-label="Filter work">')[1].split('</div>')[0].matchAll(/<button [^>]*>(.*?)<\/button>/g)].map(m=>({textContent:decode(m[1]),setAttribute(){}}))
const items=[...page.matchAll(/data-type="([^"]+)".*?<h3>(.*?)<\/h3>/g)].map(m=>({dataset:{type:decode(m[1])},title:m[2]}))
const nodes={}
const get=s=>nodes[s]??={addEventListener(){},scrollIntoView(){}}
const document={addEventListener(){},querySelector:get,querySelectorAll:s=>({'.filters button':filters,'[data-type]':items,'.volume':books})[s]||[]}
runInNewContext('const filters='+page.split('const filters=')[1].split('const films=')[0],{document,location:{hash:'#writing'}})
assert.equal(get('#writing').hidden,false)
assert.equal(get('#total').textContent,3)
const shown=()=>items.filter(i=>!i.hidden).map(i=>i.title)
assert.deepEqual(shown(),[])
assert.equal(get('#catalog-heading').hidden,false)
assert.equal(get('#category-name').textContent,'Writing')
assert.doesNotMatch(page,/<h2>Maps<\/h2>/)
filters.find(b=>b.textContent==='Products & Tools').onclick()
assert.equal(get('#writing').hidden,true)
for(const project of ['The War Atlas','Passport Power Map','Come With Me','Stockenize','Prova','Spark'])assert.ok(shown().includes(project))
console.log('Writing order, maps, downloads and product filter passed')
