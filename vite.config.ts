import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Vite normalises module ids to forward slashes, also on Windows.
const vendor = (pkgs: string[]) => new RegExp(`node_modules/(${pkgs.join('|')})/`)

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // used by scripts/prerender.mjs to preload each page's code
    manifest: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: vendor(['react', 'react-dom', 'react-router', 'react-router-dom', 'scheduler', 'cookie', 'set-cookie-parser']) },
          ],
        },
      },
    },
  },
})
