import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://app-rest-e-all-modules.herokuapp.com',
        changeOrigin: true,
      }
    }
  }
})
