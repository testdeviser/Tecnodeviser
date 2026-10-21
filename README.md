# Techno Deviser

## SEO and static HTML

Public pages are rendered to HTML at build time using Vite and React's server renderer. React hydrates those pages in the browser for navigation, menus, sliders, and forms. Production needs no Node server; PHP enquiry and newsletter handlers remain separate.

Use Node 24 (`nvm use` from the repository root). Install frontend dependencies with `npm --prefix frontend ci`, then run:

```sh
npm run build
npm --prefix frontend run check:seo
npm --prefix frontend run preview
```

The build generates `frontend/dist/index.html`, extensionless route counterparts such as `frontend/dist/services/website-design-development.html`, `404.html`, `sitemap.xml`, `robots.txt`, and Apache redirects. Every current public route is included, with preferred URLs listed in the sitemap. Preview serves inner pages correctly and returns 404 for unknown URLs; it does not execute PHP. `npm --prefix frontend run dev` remains a client-rendered development server. Use the production build to check View Page Source.

### Editing metadata

Edit `seoOverrides` in `frontend/src/seo/metadata.ts` to customize any page, including inner pages:

```ts
'/services/website-design-development': {
  title: 'Website Design & Development Services | Techno Deviser',
  description: 'Custom website design and development for your business.',
  ogTitle: 'Website Design & Development Services',
  ogDescription: 'Explore our website development solutions.',
  ogImage: '/images/ser-1.png',
},
```

Omitted fields use defaults derived from local page data. Case studies use their existing `metaTitle` and `metaDescription` fields. Social images become absolute URLs, and the build checks that same-origin images exist in the output. Put custom public images in `frontend/public/images`, or import an asset into the metadata file. Twitter cards use the Open Graph values. A shared component updates the same metadata on client navigation.

To control robots per page, add `robots: 'noindex,follow'` to that page's `seoOverrides` entry. Supported values are `index,follow`, `index,nofollow`, `noindex,follow`, and `noindex,nofollow`. Public pages default to `index,follow`; unknown pages always use `noindex,follow`. Pages marked `noindex` are excluded from the generated sitemap. Alias routes inherit their canonical page's setting unless overridden individually. Rebuild to update the generated HTML and sitemap.

The production domain defaults to `https://technodeviser.com`. Set `VITE_SITE_URL` before building if the deployment uses another domain. Rebuild after changing content, metadata, images, or the domain. Previewing locally still uses the configured production canonical URLs.

New entries in the existing services, technologies, case studies, courses, and careers catalogs are automatically included. For a new fixed page, add its React route to `src/App.tsx` and metadata to `fixedPages` in `src/seo/metadata.ts`. `routeAliases` controls permanent redirects and sitemap exclusions. Existing technology aliases, `/ppc-executive`, and `/complete-seo` redirect to their preferred detail URLs.

### Deployment

Upload **all contents** of `frontend/dist`, including hidden `.htaccess`, generated HTML, assets, and API wrappers, to the domain's Apache document root. Keep PHP configured for `/api` and preserve the private backend deployment described in `backend/php/README.md`. Merge hosting-specific directives into the supplied `.htaccess` as needed. Apache 2.4 with `mod_rewrite` and `.htaccess` overrides enabled is required for the supplied routing rules. Other hosts need equivalent extensionless HTML routing, redirects, and HTTP 404 handling; a blanket SPA fallback would serve the wrong initial page HTML.

After deployment, inspect a service page's source, check a nonexistent URL returns HTTP 404, and submit `/sitemap.xml` in Search Console. The existing blog listing links every card to one article; this SEO work does not create the missing articles or invent new article URLs.

## Original Vite setup notes

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
# Tecnodeviser
