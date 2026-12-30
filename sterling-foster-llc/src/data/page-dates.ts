/**
 * When each page's content last changed, for <lastmod> in the sitemap. Update a
 * page's date when its copy changes, not on every deploy: search engines ignore
 * dates that aren't accurate. A page missing here gets the build date.
 */
export const pageDates: Record<string, string> = {
  '/': '2026-12-29',
  '/about': '2026-12-29',
  '/service': '2026-12-29',
  '/contact': '2026-12-29',
  '/internal-audits': '2026-12-29',
  '/documentation': '2026-12-29',
  '/corrective-action': '2026-12-29',
  '/quality': '2026-12-29',
  '/quality-support': '2026-12-29',
}
