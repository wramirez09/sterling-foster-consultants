# Sterling Foster Consulting

Marketing site for [sterlingfoster.co](https://sterlingfoster.co), built with React and TanStack. Every page is prerendered to static HTML at build time and hydrated in the browser.

- **TanStack Start / Router**: file-based routes, per-page metadata, static prerendering, sitemap
- **TanStack Form**: consultation and email forms, delivered by [FormSubmit](https://formsubmit.co)
- **Swiper**: carousels

## Commands

Requires Node 22.12 or newer (`nvm use`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in dist/client
npm run preview
npm test
npm run typecheck
npm run lint
```

## Where things live

| Path | Contents |
| --- | --- |
| `src/routes/` | Pages. `_inner.tsx` is the layout shared by everything except home |
| `src/data/site.ts` | Phone, email, address, analytics ID |
| `src/data/services.ts` | Service names and blurbs used in the header and home carousel |
| `src/data/service-pages.ts` | Full copy for each service page |
| `src/components/` | Header, footers, forms, carousels, shared sections |
| `src/styles/app.css` | Our styles. Edit this one |
| `src/styles/theme.css`, `bootstrap.css` | Ported from the previous site and reduced to the rules in use, so other Bootstrap or theme classes will not work |
| `src/data/image-sizes.json` | Dimensions used by `<Img>`; add an entry when adding an image |

To add a service, add an entry with the same `slug` to both service data files and a date to `src/data/page-dates.ts`. When a page's copy changes, update its date there; the sitemap uses it.

Links shared on social media show `public/og-image.jpg`.

## Deploying

Publish `dist/client` to any static host that serves `about.html` at `/about` and `404.html` for unknown URLs with a 404 status. Cloudflare Pages does both by default. Cloudflare Workers needs this in its Wrangler config:

```jsonc
"assets": { "directory": "./dist/client", "not_found_handling": "404-page" }
```

Don't enable a single-page-app fallback: unknown URLs would return 200. To check after deploying, `curl -I https://sterlingfoster.co/does-not-exist` should say 404.

The server bundle in `dist/server` is only used for prerendering.
