import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { pagesFor, preloadRoute } from './lazyPage'
import { routes } from './routes'
export { publicPaths, routeAliases, siteUrl, getMetadata, renderMetadata, escapeHtml } from './seo/metadata'

/** Source files of the page at this path (keys in Vite's build manifest). */
export const pageSources = (pathname: string) => pagesFor(routes, pathname).map((page) => page.source)

export async function render(pathname: string) {
  await preloadRoute(routes, pathname)
  return renderToString(<StaticRouter location={pathname}><App /></StaticRouter>)
}
