import { defineConfig } from 'vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import { fileURLToPath, URL } from 'node:url'
import fs from 'fs'
import path from 'path'
const keyPath = path.resolve(process.cwd(), 'localhost+2-key.pem')
const certPath = path.resolve(process.cwd(), 'localhost+2.pem')

const isNetlify = !!process.env.NETLIFY
const isCI = !!process.env.CI
const loadLocalCerts = !isNetlify && !isCI && fs.existsSync(keyPath) && fs.existsSync(certPath)

const httpsConfig = loadLocalCerts
  ? { key: fs.readFileSync(keyPath), cert: fs.readFileSync(certPath) }
  : undefined

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    viteReact(),

    tailwindcss(),
  ],
  server: {
    host: true,
    https: httpsConfig,
    port: 5173
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    chunkSizeWarningLimit: 1600,
  },
})

