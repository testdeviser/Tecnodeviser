import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({

plugins:[
    react(),
    tailwindcss()
],

// Base path for subfolder deployment at /tecno-new
base: "/tecno-new/",

optimizeDeps: {
  include: ["react-slick"],
},
build: {
  commonjsOptions: {
    include: [/react-slick/, /node_modules/],
    transformMixedEsModules: true,
  },
  outDir: "dist",
},

  server: {
    port: 5173,
    strictPort: true,

    proxy: {
      "/tecno-new/api/newsletter.php": {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/tecno-new/, ""),
      },
      "/tecno-new/api/contact.php": {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/tecno-new/, ""),
      },
      "/api": {
        target: "http://127.0.0.1:5000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
