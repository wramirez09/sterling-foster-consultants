import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { pageDates } from './src/data/page-dates.ts'
import { SITE_URL } from './src/data/site.ts'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    // tanstackStart must come before the React plugin.
    tanstackStart({
      // Every page is static, so the whole site is rendered to HTML at build
      // time and dist/client can be served by any static host.
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        // about.html rather than about/index.html: keeps the live /about URLs
        // free of trailing slashes, and makes /404 emit the 404.html that
        // static hosts look for.
        autoSubfolderIndex: false,
      },
      pages: [
        { path: '/404', sitemap: { exclude: true } },
        ...Object.entries(pageDates).map(([path, lastmod]) => ({ path, sitemap: { lastmod } })),
      ],
      sitemap: { enabled: true, host: SITE_URL },
    }),
    viteReact(),
  ],
})
