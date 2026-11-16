import { readFile, writeFile, mkdir, rm, access } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = resolve(root, 'dist')
const serverOutput = resolve(root, 'node_modules/.tmp/prerender')

try {
  // Public assets are already copied by the client build. The temporary server
  // bundle only renders HTML and must not duplicate those assets on disk.
  await build({ root, build: { ssr: 'src/entry-server.tsx', outDir: serverOutput, emptyOutDir: true, copyPublicDir: false } })
  const { render, publicPaths, routeAliases, siteUrl, getMetadata, renderMetadata, escapeHtml } = await import(pathToFileURL(resolve(serverOutput, 'entry-server.js')).href)
  const template = await readFile(resolve(output, 'index.html'), 'utf8')
  // New WordPress job slugs need a React entry page without a rebuild.
  // Keep its root empty so the client renders the actual requested route.
  await writeFile(resolve(output, 'career-detail.html'), template.replace(/<title>[^<]*<\/title>/, renderMetadata(getMetadata('/careers/job'))))
  const paths = [...new Set(publicPaths)]
  for (const path of [...paths, '/404']) {
    const metadata = getMetadata(path)
    const html = template
      .replace(/<title>[^<]*<\/title>/, renderMetadata(metadata))
      .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`)
    const file = resolve(output, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
    // Fail the build for unavailable local social images.
    const image = new URL(metadata.ogImage)
    if (image.origin === siteUrl) await access(resolve(output, decodeURIComponent(image.pathname).slice(1)))
  }

  const canonicalPaths = paths.filter((path) => !routeAliases[path] && getMetadata(path).robots.split(',').includes('index'))
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalPaths.map((path) => `  <url><loc>${escapeHtml(new URL(path, siteUrl).href)}</loc></url>`).join('\n')}\n</urlset>\n`
  await writeFile(resolve(output, 'sitemap.xml'), sitemap)
  await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
  const rules = Object.entries(routeAliases).map(([from, to]) => `RewriteRule ^${from.slice(1)}/?$ ${to} [R=301,L]`).join('\n')
  const htaccess = await readFile(resolve(output, '.htaccess'), 'utf8')
  await writeFile(resolve(output, '.htaccess'), htaccess.replace('# GENERATED_SEO_REDIRECTS', rules))
  await writeFile(resolve(output, 'prerender-manifest.json'), JSON.stringify({ paths, canonicalPaths, aliases: routeAliases }, null, 2))
  console.log(`Prerendered ${paths.length} public pages and a 404 page; ${canonicalPaths.length} canonical URLs in sitemap.`)
} finally {
  await rm(serverOutput, { recursive: true, force: true })
}
