// Official stores only. Keep show credits and third-party editorial URLs in looks.json.
// These are retail departments. Never infer a product or SKU from a runway title.
const stores = {
  'AMI Paris': {
    Women: 'https://www.amiparis.com/en-us/collections/women-new-ready-to-wear',
    Men: 'https://www.amiparis.com/en-us/collections/men-new-ready-to-wear',
    dresses: 'https://www.amiparis.com/en-us/collections/women-dresses-and-jumpsuits',
  },
  Alaïa: {
    Women: 'https://www.maison-alaia.com/en-us/cat/ready-to-wear/',
    dresses: 'https://www.maison-alaia.com/en-us/cat/ready-to-wear/dresses/',
  },
  'Alberta Ferretti': {
    Women: 'https://www.albertaferretti.com/en-us/collections/clothing',
    dresses: 'https://www.albertaferretti.com/en-us/collections/dresses',
  },
  'Armani Privé': {
    Women: 'https://locations.armani.com/en/giorgio-armani/italy/giorgio-armani-milano',
  },
  Balenciaga: {
    Women: 'https://www.balenciaga.com/en-us/women/ready-to-wear-for-women',
    Men: 'https://www.balenciaga.com/en-us/men/ready-to-wear%C2%A0for-men',
    dresses: 'https://www.balenciaga.com/en-us/women/ready-to-wear-for-women/dresses-and-skirts-for-women',
  },
  Balmain: {
    Women: 'https://us.balmain.com/en-us/collections/women-rtw-view-all',
    dresses: 'https://us.balmain.com/en-us/collections/women-dresses',
  },
  Berluti: {
    Men: 'https://www.berluti.com/en-us/ready-to-wear/',
  },
  Blumarine: {
    Women: 'https://www.blumarine.com/us/ready-to-wear',
    dresses: 'https://www.blumarine.com/us/ready-to-wear/dresses',
  },
  'Bottega Veneta': {
    Women: 'https://www.bottegaveneta.com/en-us/women-collection-us/women-clothing',
    Men: 'https://www.bottegaveneta.com/en-us/men-collection-us/men-clothing',
  },
  Brioni: {
    Men: 'https://www.brioni.com/en/us/ca/menswear',
  },
  'Brunello Cucinelli': {
    Women: 'https://shop.brunellocucinelli.com/en-us/women/ready-to-wear/',
    Men: 'https://shop.brunellocucinelli.com/en-us/men/ready-to-wear/',
    dresses: 'https://shop.brunellocucinelli.com/en-us/women/ready-to-wear/dresses-jumpsuits/',
  },
  Canali: {
    Men: 'https://us.canali.com/',
  },
  'Carlota Barrera': {
    Men: 'https://www.carlotabarrera.com/shop',
  },
  Casablanca: {
    Women: 'https://casablancaparis.com/en-us/collections/pour-femme',
    Men: 'https://casablancaparis.com/en-us/collections/menswear-homepage',
  },
  Celine: {
    Women: 'https://www.celine.com/en-us/women/ready-to-wear/',
    Men: 'https://www.celine.com/en-us/men/ready-to-wear/',
    dresses: 'https://www.celine.com/en-us/women/ready-to-wear/dresses-and-skirts/',
  },
  Chanel: {
    Women: 'https://www.chanel.com/us/fashion/ready-to-wear/',
    dresses: 'https://www.chanel.com/us/fashion/ready-to-wear/l/1x1x9x8/dresses/',
  },
  Chloé: {
    Women: 'https://www.chloe.com/en-us/c/ready-to-wear',
    dresses: 'https://www.chloe.com/en-us/c/ready-to-wear/dresses',
  },
  Courrèges: {
    Women: 'https://www.courreges.com/us/category/shop/ready-to-wear',
    dresses: 'https://www.courreges.com/us/category/shop/ready-to-wear/dresses',
  },
  Diesel: {
    Women: 'https://diesel.com/en-us/woman/apparel/',
    Men: 'https://diesel.com/en-us/man/apparel/',
  },
  Dior: {
    Women: 'https://www.dior.com/en_us/fashion/womens-fashion/ready-to-wear/all-ready-to-wear',
    Men: 'https://www.dior.com/en_us/fashion/mens-fashion/ready-to-wear/all-ready-to-wear',
    dresses: 'https://www.dior.com/en_us/fashion/womens-fashion/ready-to-wear/dresses',
  },
  'Dolce & Gabbana': {
    Women: 'https://www.dolcegabbana.com/en-us/fashion/women/clothing/',
    Men: 'https://www.dolcegabbana.com/en-us/fashion/men/clothing/',
    dresses: 'https://www.dolcegabbana.com/en-us/fashion/women/clothing/dresses/',
  },
  Dominnico: {
    Women: 'https://www.dominnico.com/shop-online',
  },
  'Emporio Armani': {
    Women: 'https://www.armani.com/en-us/emporio-armani/woman/clothing/',
    Men: 'https://www.armani.com/en-us/emporio-armani/man/clothing/',
  },
  'Ernesto Naranjo': {
    Women: 'https://ernesto-naranjo.com/shop/',
  },
  Etro: {
    Women: 'https://www.etro.com/us-en/women/clothing/',
    Men: 'https://www.etro.com/us-en/men/clothing/',
    dresses: 'https://www.etro.com/us-en/women/clothing/dresses/',
  },
  'Evade House': {
    Women: 'https://evadehouse.com/collections/all',
  },
  Fendi: {
    Women: 'https://www.fendi.com/us-en/woman/ready-to-wear',
    dresses: 'https://www.fendi.com/us-en/woman/ready-to-wear/dresses',
  },
  Ferragamo: {
    Women: 'https://www.ferragamo.com/shop/us/en/women/ready-to-wear-women',
    Men: 'https://www.ferragamo.com/shop/us/en/men/ready-to-wear-men/b-780549',
    dresses: 'https://www.ferragamo.com/shop/us/en/women/ready-to-wear-women/dresses',
  },
  Ferrari: {
    Women: 'https://store.ferrari.com/en-us/cavallino/women/ready-to-wear/',
    Men: 'https://store.ferrari.com/en-us/cavallino/men/ready-to-wear/',
    dresses: 'https://store.ferrari.com/en-us/cavallino/women/ready-to-wear/dresses-and-jumpsuits/',
  },
  'Giorgio Armani': {
    Women: 'https://www.armani.com/en-us/giorgio-armani/woman/clothing/',
    Men: 'https://www.armani.com/en-us/giorgio-armani/man/clothing/',
    dresses: 'https://www.armani.com/en-us/giorgio-armani/woman/clothing/dresses-and-jumpsuits/',
  },
  Givenchy: {
    Women: 'https://www.givenchy.com/us/en-US/women/ready-to-wear/',
    Men: 'https://www.givenchy.com/us/en-US/men/ready-to-wear/',
  },
  Gucci: {
    Women: 'https://www.gucci.com/us/en/ca/women/ready-to-wear-for-women-c-women-readytowear',
    Men: 'https://www.gucci.com/us/en/ca/men/ready-to-wear-for-men-c-men-readytowear',
    dresses:
      'https://www.gucci.com/us/en/ca/women/ready-to-wear-for-women/dresses-and-jumpsuits-for-women-c-women-readytowear-dresses',
  },
  Hermès: {
    Women: 'https://www.hermes.com/us/en/category/women/ready-wear/',
    Men: 'https://www.hermes.com/us/en/category/men/ready-wear/',
    dresses: 'https://www.hermes.com/us/en/category/women/ready-wear/dresses-and-skirts/',
  },
  'Isabel Marant': {
    Women: 'https://us.isabelmarant.com/collections/all-woman',
    Men: 'https://us.isabelmarant.com/collections/marant-man-all',
  },
  Jacquemus: {
    Women: 'https://www.jacquemus.com/en_us/ready-to-wear-all-women',
    Men: 'https://www.jacquemus.com/en_us/ready-to-wear-all-men',
    dresses: 'https://www.jacquemus.com/en_us/dresses-women',
  },
  'Jean Paul Gaultier': {
    Women: 'https://fashion.jeanpaulgaultier.com/en-us/categories/new-in',
    Men: 'https://fashion.jeanpaulgaultier.com/en-us/categories/men-selection',
    dresses: 'https://fashion.jeanpaulgaultier.com/en-us/categories/dresses-and-skirts',
  },
  'Juan Vidal': {
    Women: 'https://juan-vidal.com/',
  },
  Kenzo: {
    Women: 'https://www.kenzo.com/en-us/c-women/see-all',
    Men: 'https://www.kenzo.com/en-us/c-men/see-all',
    dresses: 'https://www.kenzo.com/en-us/c-women/dresses',
  },
  Lacoste: {
    Women: 'https://www.lacoste.com/us/lacoste/women/clothing/',
    Men: 'https://www.lacoste.com/us/lacoste/men/clothing/',
  },
  Lanvin: {
    Women: 'https://www.lanvin.com/en-us/woman/ready-to-wear/',
    Men: 'https://www.lanvin.com/en-us/man/ready-to-wear/',
    dresses: 'https://www.lanvin.com/en-us/woman/ready-to-wear/dresses/',
  },
  'Leandro Cano': {
    Women: 'https://www.leandrocano.com/categoria-producto/pret-a-porter/',
  },
  Lemaire: {
    Women: 'https://www.lemaire.fr/collections/women-ready-to-wear-all',
    Men: 'https://www.lemaire.fr/collections/men-ready-to-wear-all',
  },
  Loewe: {
    Women: 'https://www.loewe.com/usa/en/women/womenswear/',
    Men: 'https://www.loewe.com/usa/en/men/menswear',
    dresses: 'https://www.loewe.com/usa/en/women/womenswear/dresses',
  },
  'Loro Piana': {
    Women: 'https://us.loropiana.com/en/c/woman',
    Men: 'https://us.loropiana.com/en/c/man',
    dresses: 'https://us.loropiana.com/en/c/woman/dresses',
  },
  'Louis Vuitton': {
    Women: 'https://us.louisvuitton.com/eng-us/women/ready-to-wear/all-ready-to-wear/_/N-to8aw9x',
    Men: 'https://us.louisvuitton.com/eng-us/men/ready-to-wear/all-ready-to-wear/_/N-tmfgzj3',
    dresses: 'https://us.louisvuitton.com/eng-us/women/ready-to-wear/dresses/_/N-t17aneaj',
  },
  MSGM: {
    Women: 'https://www.shop-msgm.com/en/women/ready-to-wear/',
    Men: 'https://www.shop-msgm.com/en/men/ready-to-wear/',
    dresses: 'https://www.shop-msgm.com/en/women/ready-to-wear/dresses/',
  },
  'Maison Margiela': {
    Women: 'https://www.maisonmargiela.com/en-us/maison-margiela/women/ready-to-wear/',
    Men: 'https://www.maisonmargiela.com/en-us/maison-margiela/men/ready-to-wear/',
    dresses: 'https://www.maisonmargiela.com/en-us/maison-margiela/women/ready-to-wear/dresses/',
  },
  Mango: {
    Women: 'https://shop.mango.com/us/en/e/2d7d0c8b',
  },
  Mans: {
    Women: 'https://www.mansconceptmenswear.com/collections/all',
    Men: 'https://www.mansconceptmenswear.com/collections/all',
  },
  ManéMané: {
    Women: 'https://www.manemane.es/e-shop/',
  },
  'Marine Serre': {
    Women: 'https://www.marineserre.com/collections/all-women',
    Men: 'https://www.marineserre.com/collections/all-men',
  },
  Marni: {
    Women: 'https://www.marni.com/en-us/women/ready-to-wear/',
    Men: 'https://www.marni.com/en-us/men/ready-to-wear/',
    dresses: 'https://www.marni.com/en-us/women/ready-to-wear/dresses/',
  },
  'Massimo Dutti': {
    Women: 'https://www.massimodutti.com/us/',
  },
  'Max Mara': {
    Women: 'https://us.maxmara.com/clothing',
    dresses: 'https://us.maxmara.com/clothing/womens-dresses',
  },
  Missoni: {
    Women: 'https://www.missoni.com/en-us/women/clothing/',
    Men: 'https://www.missoni.com/en-us/men/clothing/',
    dresses: 'https://www.missoni.com/en-us/women/clothing/dresses/',
  },
  'Miu Miu': {
    Women: 'https://www.miumiu.com/us/en/ready-to-wear/c/10216US',
    dresses: 'https://www.miumiu.com/us/en/ready-to-wear/dresses/c/10217US',
  },
  'Moisés Nieto': {
    Women: 'https://www.moisesnieto.com/store/',
  },
  Moschino: {
    Women: 'https://us.moschino.com/collections/woman',
    Men: 'https://us.moschino.com/collections/clothing-for-man',
    dresses: 'https://us.moschino.com/collections/clothing-dresses-for-woman',
  },
  Mugler: {
    Women: 'https://fashion.mugler.com/collections/view-all',
    dresses: 'https://fashion.mugler.com/collections/dresses',
  },
  'Palomo Spain': {
    Women: 'https://palomospain.com/collections/all',
    Men: 'https://palomospain.com/collections/all',
    dresses: 'https://palomospain.com/collections/dresses',
  },
  'Pepa Salazar': {
    Women: 'https://pepasalazar.com/store/',
  },
  Prada: {
    Women: 'https://www.prada.com/us/en/womens/ready-to-wear/c/10048US',
    Men: 'https://www.prada.com/us/en/mens/ready-to-wear/c/10130US',
  },
  Rabanne: {
    Women: 'https://fashion.rabanne.com/en-us/collections/all-rtw',
    dresses: 'https://fashion.rabanne.com/en-us/collections/dresses',
  },
  'Roberto Cavalli': {
    Women: 'https://www.robertocavalli.com/en-us/women/ready-to-wear/',
    Men: 'https://www.robertocavalli.com/en-us/men/ready-to-wear/',
    dresses: 'https://www.robertocavalli.com/en-us/women/ready-to-wear/dresses/',
  },
  'Saint Laurent': {
    Women: 'https://www.ysl.com/en-us/ca/shop-women/ready-to-wear',
    Men: 'https://www.ysl.com/en-us/ca/shop-men/ready-to-wear',
    dresses: 'https://www.ysl.com/en-us/ca/shop-women/ready-to-wear/dresses-and-skirts',
  },
  Schiaparelli: {
    Women: 'https://schiaparelli.com/en/collections/pret-a-porter',
    dresses: 'https://schiaparelli.com/en/collections/robes-et-jupes',
  },
  Sportmax: {
    Women: 'https://us.sportmax.com/ready-to-wear',
  },
  'The Attico': {
    Women: 'https://us.theattico.com/collections/ready-to-wear',
  },
  'Tod’s': {
    Women: 'https://www.tods.com/us-en/Women/Ready-to-Wear/View-all/c/159-Tods/',
    Men: 'https://www.tods.com/us-en/Men/Ready-To-Wear/View-all/c/259-Tods/',
  },
  Valentino: {
    Women: 'https://www.valentino.com/en-us/women/ready-to-wear',
    Men: 'https://www.valentino.com/en-us/men/ready-to-wear',
    dresses: 'https://www.valentino.com/en-us/women/ready-to-wear/dresses',
  },
  Versace: {
    Women: 'https://www.versace.com/us/en/women/clothing/',
    dresses: 'https://www.versace.com/us/en/women/clothing/dresses/',
  },
  'Zadig & Voltaire': {
    Women: 'https://zadig-et-voltaire.com/us/en/c/women-20',
    dresses: 'https://zadig-et-voltaire.com/us/en/c/dresses-11',
  },
  Zara: {
    Women: 'https://www.zara.com/us/en/woman-mkt1000.html',
  },
  Zegna: {
    Men: 'https://www.zegna.com/us-en/ready-to-wear/',
  },
}

// Published shoppable look pages reviewed against the season, number and garments.
const retailLooks = {
  'chanel-fw-1': 'https://www.chanel.com/us/fashion/p/26K-PODIUM-001/look-1/',
  'chanel-fw-16': 'https://www.chanel.com/us/fashion/p/26K-PODIUM-016/look-16/',
  'chanel-fw-65': 'https://www.chanel.com/us/fashion/p/26K-PODIUM-065/look-65/',
  'chanel-rs-16': 'https://www.chanel.com/us/fashion/p/27C-PODIUM-016/look-16/',
  'chanel-rs-33': 'https://www.chanel.com/us/fashion/p/27C-PODIUM-033/look-33/',
}

// More specific departments for individual outfits. These can point to similar pieces.
const departments = new Map()
function department(ids, label, url) {
  for (const id of ids.split(' ')) departments.set(id, { label, url })
}
department(
  'p23 p59 prada-fw-38',
  'Skirts',
  'https://www.prada.com/us/en/womens/ready-to-wear/skirts/c/10059US',
)
department(
  'p46 prada-fw-1 prada-fw-12',
  'Jackets & coats',
  'https://www.prada.com/us/en/womens/ready-to-wear/jackets-and-coats/c/10052US',
)
department(
  'm1 m32 prada-fm-23 prada-fm-34',
  'Jackets & coats',
  'https://www.prada.com/us/en/mens/ready-to-wear/jackets-and-coats/c/10132US',
)
department('prada-fm-1', 'Suits', 'https://www.prada.com/us/en/mens/ready-to-wear/suits/c/10139US')
department(
  'm11',
  'Leather clothing',
  'https://www.prada.com/us/en/mens/ready-to-wear/leather-clothing/c/10135US',
)
department(
  'b27 b11',
  'Jackets',
  'https://www.bottegaveneta.com/en-us/men-collection-us/men-clothing/jackets',
)
department(
  'b1 bottega-veneta-fw-16 bottega-veneta-fw-50',
  'Outerwear',
  'https://www.bottegaveneta.com/en-us/women-collection-us/women-clothing/women-outerwear',
)
department(
  'b17 bottega-veneta-fw-33',
  'Shirts',
  'https://www.bottegaveneta.com/en-us/women-collection-us/women-clothing/shirts',
)
department(
  'b23',
  'Knitwear',
  'https://www.bottegaveneta.com/en-us/women-collection-us/women-clothing/knitwear',
)
department(
  'chanel-ss-34 chanel-ss-52 chanel-ct-1 chanel-ct-13 chanel-pf-47',
  'Jackets',
  'https://www.chanel.com/us/fashion/ready-to-wear/l/1x1x9x3/jackets/',
)
department(
  'chanel-rs-1',
  'Cruise 2026/27',
  'https://www.chanel.com/us/fashion/collection/cruise-2026-27-products/',
)
department('zara-s6-4', 'Suits', 'https://www.zara.com/us/en/woman-suits-l1437.html')
department('zara-s6-5', 'Blazers', 'https://www.zara.com/us/en/woman-blazers-l1055.html')
department('zara-s6-7', 'Skirts', 'https://www.zara.com/us/en/woman-skirts-midi-l1305.html')
department(
  'massimo-dutti-s5-1 massimo-dutti-s5-5',
  'Blazers',
  'https://www.massimodutti.com/us/women/blazers-n1428',
)
department('massimo-dutti-s5-3', 'Tops', 'https://www.massimodutti.com/us/women/tops-n1490')
department(
  'salvatore-ferragamo-pf-9',
  'Blazers',
  'https://www.ferragamo.com/shop/us/en/men/ready-to-wear-men/blazers/a-790095',
)
department(
  'loro-piana-fw-1 loro-piana-fw-9 loro-piana-fw-28',
  'Fall/Winter 2026–27',
  'https://us.loropiana.com/en/fall-winter/woman',
)

export function storeFor(look) {
  const { brand, id, gender, title } = look
  const store = stores[brand]
  if (!store?.[gender]) throw Error('Missing official store for ' + brand + ' / ' + gender)
  const dress = /dress|gown/i.test(title) && store.dresses
  const department = departments.get(id)
  const exact = retailLooks[id]
  const destination = exact || department?.url || dress || store[gender]
  const url = new URL(destination)
  // Public catalog IDs are the only per-look attribution value. Never copy page parameters.
  url.search = new URLSearchParams({
    utm_source: 'prova',
    utm_medium: 'referral',
    utm_campaign: 'runway',
    utm_content: id,
  })
  let heading = 'Shop ' + brand
  let description = (department?.label || (dress ? 'Dresses' : 'Clothing')) + ' · Official store'
  if (exact) {
    heading = 'View this look at ' + brand
    description = look.collection + ' · Look ' + look.number
  } else if (brand === 'Armani Privé') {
    heading = 'Visit Giorgio Armani'
    description = 'Milan boutique · Book an appointment'
  } else if (brand === 'ManéMané') {
    heading = 'Visit ManéMané'
    description = 'Official shop · Under maintenance'
  } else if (brand === 'Mango') {
    description = 'Selection · Shop the collection'
  }
  return { href: url.href, heading, description, exact: !!exact }
}
