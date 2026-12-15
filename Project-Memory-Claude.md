# Techno Deviser website: project notes

Notes for anyone (people or Claude) working in this repo. Build and SEO details are in `README.md`; PHP mail handlers are in `backend/php/README.md`.

## Stack and commands

- `frontend/`: React, Vite, TypeScript, Tailwind v4 and react-router. Pages are prerendered to static HTML at build time (`scripts/prerender.mjs`).
- `backend/php/`: contact, course and newsletter mail handlers (SMTP). `backend/server.js` is the older Node backend.
- Dev server: `npm --prefix frontend run dev`. Port 5173 by default; `.claude/launch.json` runs it on 5175 as `frontend-new`.
- Before committing, check types and lint the files you changed:
  - `npx tsc --noEmit -p tsconfig.app.json` (run from `frontend/`)
  - `npx eslint <files>`
- Full build: `npm --prefix frontend run build`, which runs tsc, vite build and the prerender.

## Tailwind breakpoints (custom, in `frontend/src/index.css`)

| Name | Min width |
|---|---|
| `xs` | 481px |
| `sm` | 768px |
| `md` | 992px |
| `lg` | 1201px |
| `xl` | 1441px |
| `xxl` | 1721px |

These are larger than Tailwind's defaults. For example, `xl` starts at 1441px, not 1280px. Use `min-[1280px]:` etc. when an in-between width is needed.

## Smart Product Configurator section (`/products/smart-product-configurator`)

- **Pages:**

  | Page | Path | Component |
  |---|---|---|
  | Landing | `/products/smart-product-configurator` | `pages/ProductConfigurator.tsx` |
  | Demo | `/products/smart-product-configurator/demo` | `pages/ConfiguratorDemo.tsx` |
  | Docs | `/products/smart-product-configurator/docs[/:slug]` | `pages/ConfiguratorDocs.tsx` |

  Shared pieces live in `components/Configurator/`.
- **Header:** `ConfiguratorHeader` renders the main store header (`components/StoreHeader`, the same as on `/products`) on top. Below it is the configurator's own header, which is `sticky top-0`. When the page scrolls, the store header scrolls away and the configurator header stays pinned, like Zoho's product pages. The `bordered` prop keeps the divider line on pages without a hero.
- **Logo:** the configurator header shows `assets/images/spc-logo.svg` (the Deviser mark, "Deviser" and "Smart Product Configurator"), with the "Powered by Technodeviser" line under it as text, not inside the SVG. The footer uses the same logo through `BrandLogo` (`tone="light"` loads `spc-logo-light.svg`, the same logo with white instead of black, for dark backgrounds). If the logo changes, update both SVG files.
- **Links:**
  - Section links (`#features` etc.) go through `useSectionHref`, which adds the landing-page path when you're on another configurator page.
  - Page links (`/…`) use router `Link`. Section links stay plain `<a>`, so the browser jumps to the section on every click.
  - `ScrollToTop` is hash-aware.
- **Constants:** `CONFIGURATOR_PATH`, `DEMO_PATH` and `DEMO_EMBED_URL` are in `configurator.data.ts`. The demo iframe loads the WordPress demo on tdcatalog.com.
  - The page can't measure the iframe across origins, so it uses fixed heights per WordPress layout.
  - It also accepts a `postMessage` `{ type: "dpcon-demo-height", height }` from that origin.
- **Docs:**
  - All content is in `components/Configurator/docs/configuratorDocs.data.ts`, written as typed blocks (p, h3, steps, list, table, img, callout, faq). Inline text supports `**bold**`, `` `code` `` and `[label](slug)` links to other docs pages.
  - Screenshots are WebP files in `public/images/configurator-docs/`.
  - The source is the "Deviser Smart Product Configurator Pro User Guide" Google Doc. The page layout follows docs.wc-product-configurator.com.
  - SEO entries for each docs page are generated in `seo/metadata.ts`.
- **New pages:** add the route in `App.tsx` and an entry in `fixedPages` in `seo/metadata.ts` (see README).

## Gotchas

- **iPhone flicker:** large `filter: blur()` glow elements flicker on iOS Safari while scrolling. Use `radial-gradient(closest-side, …)` backgrounds instead (see `HowItWorks.tsx`).
- **Preview pane:** cross-origin iframes may look blank in the preview pane until you scroll or hover. That's the pane, not a bug.

## Git and deployment

- The main (default) branch is **`Dev-llove`**, not `main`. Work happens on branches such as `Sahil-UI-Dynamic` and reaches `Dev-llove` through GitHub PRs. The old `main` branch is not used for releases.
- **Automatic deploy:** `.github/workflows/deploy.yml` builds the site and uploads it over FTP. It runs **only when started by hand** (Actions tab → "Deploy to live server" → "Run workflow" on `Dev-llove`); merging or pushing does not deploy. The user wants to trigger deploys themselves. It uses the repo secrets `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`, uploads `frontend/dist` into the FTP root and `backend/` into `backend/`, and never touches the server's `backend/.env`. Manual FTP upload still works: upload the contents of `frontend/dist` (including the hidden `.htaccess` and `api/`) into the FTP root.
- **FTP folder:** the FTP login opens inside the website root (`public_html`) already, so uploads go into `./`. Never upload into, or set `FTP_SERVER_DIR` to, `public_html/`: that creates a nested `public_html/public_html` and the live site does not change. Other folders in the root (`berry-theme-documentation`, `fine-theme-*`, `blog`, `portfolio`, `.well-known`, backups) are not part of this build; leave them alone.
- **License API:** live builds must use `VITE_API_BASE_URL=https://license.tdcatalog.com`. Products, plans and payments call this API. The local `frontend/.env` points at a development machine on the LAN, so set the license URL before running a build that goes live.
- Never commit real credentials (`.env`), and never print the git remote URL, because it contains an access token.
