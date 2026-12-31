"""Assign fixed labels at build time. No visitor text or URLs in telemetry."""
import re, html, json
from pathlib import Path
root=Path(__file__).resolve().parent.parent
pages={'Home':'index.html','Build':'build/index.html','Unit':'unit/index.html','Yellow Hands':'yellowhands/index.html','Board':'yellowhands/board.html','Final review':'yellowhands/final-review.html'}
def label(page, source):
    labels=[]
    def control(m):
        tag,attrs,content=m.groups()
        attrs=re.sub(r' data-metric="[^"]*"','',attrs)
        def attr(key):
            found=re.search(r'\s'+key+r'=["\x27]?([^"\x27>]+)' if key=='aria-label' else r'\s'+key+r'=["\x27]?([^\s"\x27>]+)',attrs)
            return html.unescape(found[1]) if found else ''
        title=re.search(r'<(?:h3|strong)>(.*?)</(?:h3|strong)>',content,re.S)
        name=attr('aria-label') or attr('data-demo') or attr('id') or (title[1] if title else content)
        if attr('data-preview'):
            name={'colony-film':'Colony · Battle for Survival','handshake-film':'Handshake · Trailer','vibe':'Vibe With Me','pretend':'Pretend','berlin':'Berlin Calling','champion':'Champion','dnipro5':'Дніпро Кобзаря','crypto-millionaire':'Crypto Millionaire','pawn-star':'Pawn Star','jackie':'Jackie Chain Adventure','chainstalkerz':'ChainstalkerZ','man-of-crypto':'Man of Crypto'}[attr('data-preview')]
        # Retain the analytics ID used by the existing dashboard.
        if page=='Home' and tag=='button' and content=='Writing':name='Writing & maps'
        if 'data-quote' in attrs:name='Quote · '+['header','hero','footer'][sum(x.startswith('Quote ·') for x in labels)]
        if attr('href').startswith('mailto:'):name='Email'
        if attr('href')=='/build/':name='Build With Booga'
        if attr('href').startswith('https://zerion.io/blog/unblock-crypto-connect-all-dapps-to-all-wallets/?') and tag=='a':name='Campaign'
        if tag=='summary':name='Expand · '+name
        if tag=='select':name='Preview state'
        name=' '.join(html.unescape(re.sub('<[^>]*>','',name)).split()).rstrip(' ↗→')[:58] or tag
        labels.append(name)
        return '<'+tag+attrs+' data-metric="'+html.escape(name)+'">'+content+'</'+tag+'>'
    source=re.sub(r'<(button|a|summary|select)\b([^>]*)>(.*?)</\1>',control,source,flags=re.S)
    if 'src="/metrics.js"' not in source:
        source=source.replace('</head>',f'<script defer src="/metrics.js" data-page="{page}"></script>\n</head>',1)
    return source,labels
if __name__=='__main__':
    catalog={}
    for page,path in pages.items():
        file=root/path
        source,catalog[page]=label(page,file.read_text())
        file.write_text(source)
    (root/'_portfolio/controls.json').write_text(json.dumps(catalog,indent=2,ensure_ascii=False)+'\n')
