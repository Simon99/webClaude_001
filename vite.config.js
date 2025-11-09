import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/webClaude_001/',
  build: {
    outDir: 'docs',
  },
})
