"""Run python3 -B _portfolio/build.py after editing the catalog or homepage assistant."""
from pathlib import Path
from html import escape
import re
from projects import projects, career

root = Path(__file__).resolve().parent.parent
home = (root/'index.html').read_text()
page = (root/'_portfolio/page.html').read_text()
portrait = re.search('<button id=avatar[^>]*><img[^>]*src="([^"]+)"',home)[1]
widget = home[home.index('<!--dot-bridge-->'):home.index('<!--end-dot-bridge-->')]
hook = 'async function openChat(audio){'
assert widget.count(hook)==1
widget = widget.replace(hook, """document.querySelectorAll('[data-quote]').forEach(btn=>btn.onclick=()=>{
 openChat(false)
 input.value='I’d like a quote for '
 input.setSelectionRange(input.value.length,input.value.length)
})
async function openChat(audio){""").replace('Hey, what brings you here?', 'What would you like me to work on? Tell me about the project and your timeline. To send me your brief for pricing, select Ask Dot before sending or email me below.')
cards, entries = [], []
categories = ['All','Products','Career & qualifications','Film & shows','Writing & maps']
def filter_button(category):
    pressed = str(category == 'All').lower()
    hint = ' aria-describedby="product-hint"' if category == 'Products' else ''
    button = f'<button aria-pressed="{pressed}"{hint}>{escape(category)}</button>'
    if hint:
        return f'<span class="product-filter">{button}<span role="tooltip" id="product-hint">Products I’ve created from zero to one</span></span>'
    return button

filters = ''.join(map(filter_button, categories))
for cat,title,copy,url,img in projects:
    assert cat in categories
    tag = 'a' if url else 'article'
    href = f' href="https://{escape(url)}"' if url else ''
    cover = ''
    if img:
        src = f'img/films/hd/{img.split("/")[-1]}.jpg' if img.startswith('films/') else f'img/{img}.webp'
        assert (root/src).is_file()
        style = 'vertical' if img in ('covers/jca','films/berlin') else ''
        cover = f'<div><img loading="lazy" class="{style}" alt="" src="/{src}"></div>'
    markup = f'<{tag}{href} class="{"card" if img else "entry"}" data-type="{escape(cat)}">{cover}<span class="kind">{escape(cat)}</span><h3>{escape(title)}</h3><p>{escape(copy)}</p></{tag}>'
    (cards if img else entries).append(markup)
roles = []
for role,title,copy,url in career:
    tag = 'a' if url else 'article'
    href = f' href="https://{escape(url)}"' if url else ''
    roles.append(f'<{tag}{href} class="entry"><span class="kind">{escape(role)}</span><h3>{escape(title)}</h3><p>{escape(copy)}</p></{tag}>')
for key,value in dict(ROLES='\n'.join(roles),QUOTE='<button class="cta" data-quote aria-haspopup="dialog">Get a quote</button>',TOTAL=str(len(projects)),FILTERS=filters,CARDS='\n'.join(cards),ENTRIES='\n'.join(entries),PORTRAIT=portrait,WIDGET=widget).items():
    page = page.replace(key,value)
(root/'portfolio/index.html').write_text(page)
