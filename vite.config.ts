import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The site is served from https://abiyyumufti.github.io/plainfolio/.
// If the repository is renamed, change `base` to match.
export default defineConfig({
  base: '/plainfolio/',
  plugins: [react()],
})
