import { SITE_NAME, SITE_URL } from '@/data/site'

export function seo({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}) {
  const url = SITE_URL + path
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
