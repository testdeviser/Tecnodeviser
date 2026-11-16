import assert from 'node:assert/strict'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { getMetadata, getCareerMetadata, isCareerDetailPath, renderMetadata } = await server.ssrLoadModule('/src/seo/metadata.ts')
  for (const [slug, title] of [['software-tester', 'Software Tester'], ['php-fresher', 'Web Developer – PHP Fresher'], ['new-wp-job', 'New WordPress Job']]) {
    const path = `/careers/${slug}`
    assert.doesNotMatch(getMetadata(path).title, /Page Not Found/)
    assert.doesNotMatch(getCareerMetadata(path, undefined, 'loading').title, /Not Found/)
    const ready = getCareerMetadata(path, { title, shortDescription: 'Summary from WordPress.' }, 'ready')
    assert.equal(ready.title, `${title} Careers | Techno Deviser`)
    assert.equal(ready.ogTitle, ready.title)
    assert.equal(ready.description, 'Summary from WordPress.')
    assert.equal(ready.ogDescription, ready.description)
    assert.equal(ready.robots, 'index,follow')
    assert.equal(new URL(ready.canonical).pathname, path)
    assert.match(renderMetadata(ready), /name="twitter:title"/)
    for (const state of ['missing', 'error']) {
      assert.equal(getCareerMetadata(path, undefined, state).robots, 'noindex,follow')
    }
  }
  // WP is authoritative even if an old hardcoded job has the same slug.
  assert.equal(getCareerMetadata('/careers/ppc-executive', { title: 'Updated PPC Role', shortDescription: '' }, 'ready').title, 'Updated PPC Role Careers | Techno Deviser')
  assert.equal(new URL(getCareerMetadata('/ppc-executive', { title: 'PPC Executive', shortDescription: '' }, 'ready').canonical).pathname, '/careers/ppc-executive')
  assert.equal(isCareerDetailPath('/careers/'), false)
  assert.equal(isCareerDetailPath('/careers/software-tester/'), true)
  assert.match(getMetadata('/genuinely-unknown-page').title, /Page Not Found/)
  assert.doesNotThrow(() => getMetadata('/careers/%malformed'))
  console.log('Career SEO checks passed for WordPress slugs, API states, aliases, and unrelated 404s.')
} finally {
  await server.close()
}
