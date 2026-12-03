import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const output = fileURLToPath(new URL('../dist/', import.meta.url))
const read = (file) => readFile(resolve(output, file), 'utf8')
const manifest = JSON.parse(await read('prerender-manifest.json'))
const sitemap = await read('sitemap.xml')
const titles = new Set()
for (const path of manifest.paths) {
  const html = await read(path === '/' ? 'index.html' : `${path.slice(1)}.html`)
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1]
  assert.ok(head, `${path}: missing head`)
  assert.match(html, /<div id="root"><[\s\S]+<h1\b/, `${path}: missing prerendered content`)
  assert.doesNotMatch(html, />\s*(Service|Course|Job Opening|Page) Not Found\s*</, `${path}: rendered a fallback`)
  assert.equal((head.match(/<title>/g) || []).length, 1, `${path}: duplicate/missing title`)
  for (const attribute of ['name="description"', 'property="og:title"', 'property="og:description"', 'property="og:image"', 'name="twitter:card"', 'rel="canonical"']) {
    assert.equal(head.split(attribute).length - 1, 1, `${path}: duplicate/missing ${attribute}`)
  }
  const image = head.match(/property="og:image" content="([^"]+)"/)?.[1]
  assert.ok(image?.startsWith('https://'), `${path}: social image must be absolute HTTPS`)
  const canonical = head.match(/rel="canonical" href="([^"]+)"/)?.[1]
  assert.equal(new URL(canonical).pathname, manifest.aliases[path] || path, `${path}: wrong canonical`)
  assert.equal((head.match(/name="robots"/g) || []).length, 1, `${path}: duplicate/missing robots`)
  const robots = head.match(/name="robots" content="([^"]+)"/)?.[1]
  assert.match(robots || '', /^(?:index|noindex),(?:follow|nofollow)$/, `${path}: invalid robots directive`)
  if (!manifest.aliases[path]) {
    const indexable = robots.split(',').includes('index')
    assert.equal(sitemap.includes(`<loc>${canonical}</loc>`), indexable, `${path}: sitemap must match robots indexing directive`)
    assert.equal(manifest.canonicalPaths.includes(path), indexable, `${path}: manifest must match robots indexing directive`)
    const title = head.match(/<title>(.*?)<\/title>/)?.[1]
    assert.ok(!titles.has(title), `${path}: duplicate title ${title}`)
    titles.add(title)
  }
  for (const [, asset] of html.matchAll(/(?:src|href)="(\/assets\/[^"?#]+)"/g)) {
    await access(resolve(output, asset.slice(1)))
  }
}
assert.equal((sitemap.match(/<loc>/g) || []).length, manifest.canonicalPaths.length)
assert.match(await read('404.html'), /name="robots" content="noindex,nofollow"/)
assert.match(await read('robots.txt'), /Sitemap: https:\/\//)
for (const endpoint of ['contact', 'course', 'newsletter']) await access(resolve(output, `api/${endpoint}.php`))
const service = await read('services/website-design-development.html')
assert.match(service, /<title>Website Design &amp; Development Services \| Techno Deviser<\/title>/)
assert.match(service, /property="og:title" content="Website Design &amp; Development Services"/)
const shopify = await read('shopify.html')
assert.match(shopify, /\.tdsl \[data-reveal\]\{opacity:1/, 'Shopify content must be visible before JavaScript enables animations')
assert.match(shopify, /Can you train our team\?/, 'FAQ content from additional tabs is absent')
console.log(`SEO checks passed for ${manifest.paths.length} pages, ${manifest.canonicalPaths.length} sitemap URLs, local assets, and PHP wrappers.`)
