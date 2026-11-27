import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: { __ON_NETLIFY__: JSON.stringify(Boolean(process.env.NETLIFY)) },
  build: {
    rollupOptions: { input: { main: 'index.html', notfound: '404.html' } },
    chunkSizeWarningLimit: 700,
  },
})
