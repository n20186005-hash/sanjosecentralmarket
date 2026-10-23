// Language-neutral facts about the attraction. Used by JSON-LD builders and page content.
// Translations of prose live in src/i18n.ts; this file holds only the structured NAP/entity data.
export const SITE_FACTS = {
  name: 'Mercado Central de San José',
  alternateName: ['Mercado Central', 'San José Central Market'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Avenida Central y Avenida 1, entre calles 6 y 8',
    addressLocality: 'San José',
    addressRegion: 'San José',
    addressCountry: 'CR'
  },
  geo: { '@type': 'GeoCoordinates', latitude: 9.9345435, longitude: -84.0820042 },
  hasMap: 'https://maps.app.goo.gl/DFX6n41sMX3djrEA6',
  sameAs: [
    'https://www.msj.go.cr/servciud/merc/Paginas/mercado_central.aspx',
    'https://alimentacionycultura.ucr.ac.cr/index.php/2023/03/15/mercado-central-de-san-jose-referente-en-la-capital/',
    'https://www.wikidata.org/wiki/Q7414518',
    'https://maps.app.goo.gl/DFX6n41sMX3djrEA6'
  ],
  image: '/images/mercado-central-san-jose-fachada.jpg',
  mapEmbed:
    'https://maps.google.com/maps?q=9.9345435,-84.0820042&z=17&output=embed'
} as const;

// Institutional source links (URLs are language-neutral; labels live in i18n).
export const SOURCE_LINKS = [
  { url: 'https://www.msj.go.cr/servciud/merc/Paginas/mercado_central.aspx', key: 'municipality' },
  { url: 'https://alimentacionycultura.ucr.ac.cr/index.php/2023/03/15/mercado-central-de-san-jose-referente-en-la-capital/', key: 'culture' },
  { url: 'https://es.visitcostarica.com/things-to-do/culture/historical-walks/san-jose', key: 'ict' },
  { url: 'https://www.wikidata.org/wiki/Q7414518', key: 'wikidata' }
] as const;
