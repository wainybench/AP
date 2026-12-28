import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// the site lives at /AP/ on github pages, so keep the capital letters
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/AP/'
})
