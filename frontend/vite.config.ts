import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'


export default defineConfig({

  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'prerender-preview',
      configurePreviewServer(server) {
        const output = resolve(server.config.root, server.config.build.outDir)
        const manifest = JSON.parse(readFileSync(resolve(output, 'prerender-manifest.json'), 'utf8')) as {
          paths: string[]; aliases: Record<string, string>
        }
        server.middlewares.use((request, response, next) => {
          const url = new URL(request.url || '/', 'http://localhost')
          const path = url.pathname.replace(/\/+$/, '') || '/'
          if (manifest.aliases[path]) {
            response.writeHead(301, { Location: manifest.aliases[path] + url.search })
            response.end()
            return
          }
          if (manifest.paths.includes(path)) {
            response.setHeader('Content-Type', 'text/html; charset=utf-8')
            response.end(readFileSync(resolve(output, path === '/' ? 'index.html' : `${path.slice(1)}.html`)))
            return
          }
          if (/^\/(?:products\/[A-Za-z0-9_-]+(?:\/compare)?|checkout(?:\/auth)?|payment-success|cart|account\/(?:dashboard|login)|login|reset-password)$/.test(path)) {
            response.setHeader('Content-Type', 'text/html; charset=utf-8')
            response.end(readFileSync(resolve(output, 'app.html')))
            return
          }
          // Let Vite serve real assets; avoid its SPA fallback for missing URLs.
          const file = resolve(output, `.${url.pathname}`)
          if (file.startsWith(output + '/')) {
            try {
              if (statSync(file).isFile()) { next(); return }
            } catch { /* Return the static 404 below. */ }
          }
          response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
          response.end(readFileSync(resolve(output, '404.html')))
        })
      },
    },
  ],

  // Deploy at the domain root
  base: "/",

  optimizeDeps: {
    include: ["react-slick"],
  },
  build: {
    commonjsOptions: {
      include: [/react-slick/, /node_modules/],
      transformMixedEsModules: true,
    },
    outDir: "dist",
    manifest: true, // read by scripts/prerender.mjs
  },

  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: ["192.168.1.21:5173"],
    proxy: {
      "/api/course.php": {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
      },
      "/api/newsletter.php": {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
      },
      "/api/custom-quote.php": {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
      },
      "/api/contact.php": {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
      },
      "/api": {
        target: "http://192.168.1.21:8001",
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
