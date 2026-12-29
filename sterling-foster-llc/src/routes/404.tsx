import { createFileRoute } from '@tanstack/react-router'
import { NotFound } from '@/components/NotFound'

// Exists so prerendering emits 404.html, which static hosts serve for unknown
// URLs. In-app misses are handled by the root route's notFoundComponent.
export const Route = createFileRoute('/404')({
  head: () => ({
    meta: [{ title: 'Page Not Found - Sterling Foster Consulting' }, { name: 'robots', content: 'noindex' }],
  }),
  component: NotFound,
})
