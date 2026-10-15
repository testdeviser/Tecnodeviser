import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


export default defineConfig({

plugins:[
    react(),
    tailwindcss()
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
},

  server: {
    port: 5173,
    strictPort: true,

    proxy: {
      "/api/course.php": {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
      },
      "/api/newsletter.php": {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
      },
      "/api/contact.php": {
        target: "http://127.0.0.1:5001",
        changeOrigin: true,
      },
      "/api": {
        target: "http://127.0.0.1:5000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
