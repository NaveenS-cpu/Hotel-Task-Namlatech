import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // send /api calls to the dummy backend
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
})
