import { SITE_NAME, SITE_URL } from '@/data/site'

export function seo({
  title,
  description,
  path,
  heroImage,
}: {
  title: string
  description: string
  path: string
  /** Banner set as a CSS background, preloaded so it isn't found only after the CSS loads. */
  heroImage?: string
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
      { property: 'og:image', content: `${SITE_URL}/og-image.jpg` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: `${SITE_NAME}: ISO 9001 and quality management consulting` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'canonical', href: url },
      ...(heroImage ? [{ rel: 'preload', as: 'image', href: heroImage, fetchPriority: 'high' as const }] : []),
    ],
  }
}
