import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // './' позволяет открывать сайт по адресу https://<логин>.github.io/<репозиторий>/
  base: './',
  plugins: [react(), tailwindcss()],
})
