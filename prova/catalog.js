// Season and line are independent of the wearer's gender. Some shows are mixed.
export const seasons = [
  'Pre-Fall 2027',
  'Spring/Summer 2027',
  'Resort 2027',
  'Fall 2026 Couture',
  'Fall/Winter 2026',
  'Spring/Summer 2026',
  'Spring/Summer 2025',
]

export const shortSeason = (look) =>
  look.collection
    .replace('Spring/Summer', 'SS')
    .replace('Fall/Winter', 'FW')
    .replace('Fall 2026 Couture', 'Couture 2026')

export const fields = ['country', 'brand', 'collection']
export const defaults = { country: 'All countries', brand: 'All brands', collection: 'All collections' }

export function browseCatalog(looks, selections) {
  const options = {},
    filters = {}
  let matches = looks
  // Changing a broader filter keeps every narrower choice that's still possible.
  for (const key of ['gender', ...fields]) {
    const values = [...new Set(matches.map((l) => l[key]))]
    options[key] =
      key === 'collection'
        ? values.sort((a, b) => seasons.indexOf(a) - seasons.indexOf(b))
        : values.sort((a, b) => a.localeCompare(b, 'en'))
    const value = selections[key]
    if (values.includes(value)) {
      filters[key] = value
      matches = matches.filter((l) => l[key] === value)
    }
  }
  return { filters, matches, options }
}
