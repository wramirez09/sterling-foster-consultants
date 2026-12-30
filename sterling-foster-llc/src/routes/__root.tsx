import '@fontsource-variable/dm-sans/opsz.css'
import '@fontsource-variable/red-hat-display/wght.css'
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import { BackToTop } from '@/components/BackToTop'
import { Header } from '@/components/Header'
import { NotFound } from '@/components/NotFound'
import { contact, GA_MEASUREMENT_ID, SITE_NAME, SITE_URL } from '@/data/site'
import '@/styles/bootstrap.css'
import '@/styles/theme.css'
import '@/styles/app.css'

const analytics = [
  { src: `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`, async: true },
  {
    children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_MEASUREMENT_ID}");`,
  },
]

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo/sf_logo.webp`,
  telephone: contact.phoneInternational,
  email: contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: contact.address.street,
    addressLocality: contact.address.city,
    addressRegion: contact.address.state,
    postalCode: contact.address.zip,
    addressCountry: 'US',
  },
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ],
    links: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    scripts: [
      ...(import.meta.env.PROD ? analytics : []),
      { type: 'application/ld+json', children: JSON.stringify(structuredData) },
    ],
  }),
  component: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Header />
        <Outlet />
        <BackToTop />
        <Scripts />
      </body>
    </html>
  )
}
