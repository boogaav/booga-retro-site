"""Run python3 -B _portfolio/build.py after editing the catalog or homepage assistant."""
from pathlib import Path
from html import escape
from projects import projects, career

root = Path(__file__).resolve().parent.parent
def fragment(name):
    return (root/'_portfolio'/f'{name}.html').read_text()

page = fragment('page')
cards, entries, tiles, books = [], [], [], []
bindings = {
    'covers/jca': ('jca', 'Comic book', 'Read preview →', '<img loading="lazy" src="/img/covers/jca.webp" alt="">'),
    'peek/flying-villages': ('villages', 'Research draft', 'Read draft ↗', '<img loading="lazy" src="/img/covers/flying-villages.webp" alt=""><em>Flying<br>Villages</em><small>Booga</small>'),
    'peek/renaissance': ('renaissance', 'Book in progress', 'Read manuscript ↗', '<em>Road to<i>Renaissance</i></em><small>Booga</small>')
}
room = {'pretend':'pretend','berlin':'berlin_v','champion':'champion','dnipro5':'dnipro5'}
captions = {'pawn-star':'Promo','crypto-millionaire':'Trailer','colony-film':'Game trailer',
            'chainstalkerz':'Season 2 intro','vibe':'Show trailer','man-of-crypto':'Trailer'}

categories = ['Selected works','Products & Tools','Career & qualifications','Film & shows','Writing']
def filter_button(category):
    pressed = str(category == 'Selected works').lower()
    hint = ' aria-describedby="product-hint"' if category == 'Products & Tools' else ''
    if category == 'Selected works':
        hint = ' class="selected-filter"'
    button = f'<button aria-pressed="{pressed}"{hint}>{escape(category)}</button>'
    if category == 'Products & Tools':
        return f'<span class="product-filter">{button}<span role="tooltip" id="product-hint">Products I’ve created from zero to one</span></span>'
    return button

filters = ''.join(map(filter_button, categories))
for cat,title,copy,url,img in projects:
    assert cat in categories
    tag = 'a' if url else 'article'
    href = f' href="https://{escape(url)}"' if url else ''
    if url.startswith('/'):
        href = f' href="{escape(url)}"'
    preview = {'covers/moc':'man-of-crypto','covers/chainstalkerz':'chainstalkerz','covers/jca':'jackie'}.get(img)
    if img.startswith(('media/','films/')):
        preview = img.split('/')[1]
    if preview:
        href += f' data-preview="{preview}" aria-haspopup="dialog"'
    if img in bindings:
        binding,kind,action,art = bindings[img]
        books.append(f'<a{href} class="volume"><span class="binding {binding}" aria-hidden="true">{art}</span><div><span class="kind">{kind}</span><h3>{escape(title)}</h3><p>{escape(copy)}</p><span class="read-book">{action}</span></div></a>')
        continue
    cover = ''
    if img:
        src = f'img/films/hd/{img.split("/")[-1]}.jpg' if img.startswith('films/') else f'img/{img}.webp'
        if img.endswith('.jpg'):
            src = img
        if img.startswith('media/'):
            src = img+'.jpg'
        assert (root/src).is_file()
        style = 'vertical' if img in ('covers/jca','films/berlin') else ''
        cover = f'<div><img loading="lazy" class="{style}" alt="" src="/{src}"></div>'
    if cat=='Film & shows' and preview:
        short = title.split(' · ')[0]
        caption = 'Music video · Screeming Room' if preview in room else captions[preview]
        target = 'https://screening.civ.fm/films/'+room[preview]+'.mp4' if preview in room else 'https://'+url
        if preview=='chainstalkerz':
            src='media/chainstalkerz.jpg'
        tiles.append(f'<a data-preview="{preview}" data-caption="{caption}" aria-haspopup="dialog" href="{escape(target)}"><span class="still"><img loading="lazy" src="/{src}" alt=""></span><b>{escape(short)}</b></a>')
    markup = f'<{tag}{href} class="{"card" if img else "entry"}" data-type="{escape(cat)}">{cover}<span class="kind">{escape(cat)}</span><h3>{escape(title)}</h3><p>{escape(copy)}</p></{tag}>'
    (cards if img else entries).append(markup)
roles = []
for role,title,copy,url in career:
    tag = 'a' if url else 'article'
    href = f' href="https://{escape(url)}"' if url else ''
    batches = 'RETREAT_BATCHES' if url == 'proofofretreat.me' else ''
    heading = f'<h3>{escape(title)}</h3>'
    if batches:
        heading = f'<a{href}>{heading}</a>'
        tag,href = 'article',''
    roles.append(f'<{tag}{href} class="entry"><span class="kind">{escape(role)}</span>{heading}<p>{escape(copy)}</p>{batches}</{tag}>')
fragment_css = (root/'_portfolio/books.css').read_text()
for key,value in dict(BOOK_CSS=fragment_css,BOOKS=''.join(books),ROLES='\n'.join(roles),QUOTE='<button class="cta" data-quote aria-haspopup="dialog">Get a quote</button>',FILTERS=filters,CARDS='\n'.join(cards),ENTRIES='\n'.join(entries),INTRODUCTION=fragment('intro'),HIGHLIGHTS=fragment('selected'),PORTRAIT_SCRIPT=fragment('portrait'),WIDGET=fragment('assistant')).items():
    page = page.replace(key,value)
reaction = '<video id="reaction" muted playsinline preload="none" aria-hidden="true" src="/media/booga-reaction.mp4"></video>' if (root/'media/booga-reaction.mp4').is_file() else ''
page = page.replace('REACTION_VIDEO', reaction)
page = page.replace('RETREAT_BATCHES',fragment('batches'))
page = page.replace('FILM_TILES','\n'.join(tiles)).replace('FILM_COUNT',str(len(tiles)))
downloads = '<div class="book-downloads">' + ''.join(
    f'<a download href="https://github.com/boogaav/booga-retro-site/releases/download/jackie-chain-adventure-v1/Jackie-Chain-Adventure.{ext}" data-metric="Download {ext.upper()}">Download {ext.upper()}</a>'
    for ext in ('epub','pdf')) + '</div>'
page = page.replace('BOOK_DOWNLOADS', downloads)
partners = ['MetaMask','Coinbase Wallet','Zora','Uniswap','Daylight','Safe','Brave Wallet',
            'CoW Swap','Zapper','Rainbow','Zerion','Privy','Yearn','Bebop','Origin',
            'WalletConnect','Frontier','TokenPocket','XDEFI']
logos = []
for name in partners:
    src = 'img/unblock/' + name.lower().replace(' ', '-') + '.webp'
    assert (root/src).is_file()
    logos.append(f'<li><img src="/{src}" width="44" height="44" loading="lazy" tabindex="0" alt="{escape(name)}"><span aria-hidden="true">{escape(name)}</span></li>')
page = page.replace('UNBLOCK_LOGOS',''.join(logos))
from measure import label
(root/'index.html').write_text(label('Home',page)[0].replace('MEDIA_PREVIEW',fragment('preview').replace('BOOK_DOWNLOADS', downloads)))
