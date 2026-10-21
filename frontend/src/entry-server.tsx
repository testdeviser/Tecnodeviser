import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
export { publicPaths, routeAliases, siteUrl, getMetadata, renderMetadata, escapeHtml } from './seo/metadata'

export function render(pathname: string) {
  return renderToString(<StaticRouter location={pathname}><App /></StaticRouter>)
}
