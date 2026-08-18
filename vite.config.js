import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/kontoret/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        services: resolve(__dirname, 'services.html'),
        team: resolve(__dirname, 'team.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
