# Notes for a future React skill

Collected while rebuilding a static jQuery/Bootstrap template site as a TanStack app (December 2026). Everything here was hit or verified during that work. Versions: React 19.3, TanStack Router 1.172, Start 1.170, Form 1.33, Vite 8.4, TypeScript 6.0, Node 22.21.

## Before writing code

- **Find the real source.** The repo held only an untouched `create-next-app` starter; the actual site was in a sibling repo. Check siblings, the remote and the live URL before rebuilding anything.
- **Check how the live host serves URLs.** `curl -sIL` showed `/about.html` already redirecting to `/about`, so keeping the same paths avoided redirects and lost rankings.
- **Take baseline screenshots first**, at desktop and mobile widths. Page height is a quick numeric check for layout drift; matching heights usually means matching layout.
- **Diff "shared" chrome between pages.** Copy-pasted headers and footers had drifted. Pick one version deliberately and list what was dropped.

## Choosing TanStack libraries

- **Marketing or content site: Start with prerendering**, not a client-only Router app. Static HTML for crawlers, and still deployable to a plain static host.
- **Form** earns its place once there is validation plus submit state.
- **Query** does not, when there is no server data to cache. Same for Table and Virtual without tables or long lists.
- Start needs Node >= 22.12. Check `engines` before committing to it.
- The packages ship version-matched docs in `node_modules/@tanstack/*/skills/**/SKILL.md`. Read those rather than relying on memory.

## Router and Start

- `tanstackStart()` goes before `viteReact()` in the Vite plugins.
- **Route name collision:** `$service.tsx` beside `service.tsx` generates the same identifier twice in `routeTree.gen.ts` and the build fails with "already been declared". Name the param differently (`$slug`).
- `prerender.autoSubfolderIndex: false` writes `about.html` instead of `about/index.html`: no trailing-slash redirects, and a `/404` route becomes the `404.html` static hosts look for.
- Dynamic routes are prerendered only if a crawled page links to them, or they are listed in `pages`.
- **Known rough edge:** serving `404.html` at another URL logs React hydration error #418, because the client matches a different route than the prerendered one. React re-renders and the page works.
- Loaders are not code-split by default. `await import()` large content inside the loader, or it lands in the main bundle. Watch for the header importing full page data just to build a menu.
- A pathless layout (`_inner.tsx`) suits "every page except home".
- Keep Vitest in its own `vitest.config.ts` so tests don't run the Start plugin.
- `typescript-eslint` 8.79 requires TypeScript below 6.1. Check peer ranges before taking the latest major.

## SEO on a prerendered site

- Start's sitemap uses the build date for any page without `sitemap.lastmod`. List pages with real content dates in `pages`.
- A hero set as a CSS `background-image` is only found after the CSS loads. Preload it from the route's `head()`, and save `fetchPriority="high"` for that one image; icons and decoration shouldn't compete with it.
- Keep the short menu label and the page headline as separate fields. "Quality" works in a menu but says little as a page title.
- Build structured data from the same contact object the page displays.
- 404 handling depends on the host. Cloudflare Pages serves `404.html` automatically; Workers needs `not_found_handling: "404-page"`.

## Hydration-safe patterns

- Render the final state on the server; animate only after mount. Hide scroll-reveal content from an effect, and only if it is below the fold, so the page reads fine without JavaScript.
- Counters render their real value in HTML, not 0.
- Put `suppressHydrationWarning` on values that can differ from build time, such as the current year.
- Give forms a real `action` and `method` so they work before hydration.

## Porting an old theme's CSS

- Purging unused rules took theme CSS from 690 KB to about 105 KB. Do it once, commit the result, and put new styles in a separate file.
- **Purging misses class names built at runtime.** `` `shape-${n}` `` lost its styles. Write full class names as literals.
- **Safelisting greedily keeps too much.** A greedy `/^swiper/` kept unrelated shop and testimonial rules, along with their images.
- **Avoid generic class names on new components.** An `.icon` wrapper inherited the theme's `.icon` container styles.
- **Changing a `div` or `a` to a `button` picks up new rules** (`.side-bar button` moved a menu toggle). Check each one after converting.
- Icon fonts also hide in `::after { content: "\f078" }`. Replace those with a CSS mask, and look for rotations or offsets tuned to the old glyphs.
- Themes may hard-code font names besides using variables. Check computed `font-family` in the browser.
- Validation messages change form height, which moves buttons positioned with `top: 50%`.

## Images

- Resizing to displayed size and converting to WebP took the images in use from 68 MB to 2.7 MB. Camera originals up to about 8000px wide were being served.
- Set `width` and `height` from a generated size map so lazy images don't shift layout.

## Forms

- Treat a 200 as success only if the body says so: some form services return `success: "false"` with a 200.
- Keep the user's input on failure; clear it only on success.
- Stub the endpoint in tests. A real submission emails the client.

## Testing in a browser

- Look at screenshots of open menus and error states. Assertions passed while a menu item was drawn on top of another.
- Wait for a condition, not a fixed delay. Checks that slept for a transition failed when the machine was busy.
- One browser process per parallel scenario. Background tabs in a shared browser are throttled and stall.
- Run long-lived servers as separate background processes, never in the same command as a `wait`.
