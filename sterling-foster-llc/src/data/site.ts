export const SITE_URL = 'https://sterlingfoster.co'
export const SITE_NAME = 'Sterling Foster Consulting'
export const GA_MEASUREMENT_ID = 'G-055QLB5PV9'

const phone = '(847) 704-0221'
const phoneDashed = phone.replace(/\D+/g, '-').replace(/^-/, '')
const email = 'sterling.foster@sterlingfoster.co'
const address = { street: '1245 Deerfield Parkway, Suite 103', city: 'Buffalo Grove', state: 'IL', zip: '60089' }

export const contact = {
  phone,
  phoneHref: `tel:${phoneDashed}`,
  phoneInternational: `+1-${phoneDashed}`,
  email,
  emailHref: `mailto:${email}`,
  address,
  addressLines: [`${address.street},`, `${address.city}, ${address.state} ${address.zip}`],
  mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${address.street}, ${address.city}, ${address.state} ${address.zip}`,
  )}`,
  // Copied from Google Maps' "Embed a map"; replace it if the address changes.
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2968.623781801093!2d-87.95917312412527!3d42.153894171201316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fb0337d2d1f2d%3A0x7f5e7d3f2f1224b2!2s1245%20Deerfield%20Pkwy%2C%20Buffalo%20Grove%2C%20IL%2060089!5e0!3m2!1sen!2sus!4v1742438400000!5m2!1sen!2sus',
}

export const summary =
  'Sterling Foster Consulting helps manufacturers and regulated organizations improve audit readiness, strengthen Quality Management Systems, and drive continual improvement through practical, results-focused quality consulting.'

export const clientLogos = [
  { src: '/images/logo/brands/abrasive-form.webp', alt: 'Abrasive Form' },
  { src: '/images/logo/brands/danaher.webp', alt: 'Danaher' },
  { src: '/images/logo/brands/plexus.webp', alt: 'Plexus' },
  { src: '/images/logo/brands/psi.webp', alt: 'PSI' },
  { src: '/images/logo/brands/sm.webp', alt: 'SPM' },
]
