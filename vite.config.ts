import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Endereços relativos: o site funciona também dentro de uma subpasta, como no GitHub Pages.
  base: './',
  plugins: [react(), tailwindcss()],
})
