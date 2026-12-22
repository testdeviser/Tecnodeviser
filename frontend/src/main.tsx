import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { preloadRoute } from './lazyPage'
import { routes } from './routes'

const app = (
  <StrictMode>
    <BrowserRouter><App /></BrowserRouter>
  </StrictMode>
)
const root = document.getElementById('root')!

// After a new deploy, a tab that was already open can ask for a page file that no longer
// exists. Reload to get the new files (at most once a minute, so it can never loop).
window.addEventListener('vite:preloadError', () => {
  try {
    const last = Number(sessionStorage.getItem('td-chunk-reload') || 0)
    if (Date.now() - last < 60_000) return
    sessionStorage.setItem('td-chunk-reload', String(Date.now()))
  } catch { return }
  window.location.reload()
})

// Load this page's code first, so the prerendered HTML is taken over without a flash.
preloadRoute(routes, window.location.pathname)
  .catch(() => undefined) // the page's own lazy() retries and reports the error
  .then(() => {
    if (root.hasChildNodes()) {
      hydrateRoot(root, app)
    } else {
      createRoot(root).render(app)
    }
  })




