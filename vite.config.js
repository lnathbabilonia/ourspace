import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/ourspace",

   server: {
    host: true,   // allows access from other devices on the network
    port: 5173
  }
})


