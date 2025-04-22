import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import commonjs from 'vite-plugin-commonjs';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),commonjs()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src")
    }
  },
  server:{
    proxy:{
      '/api':{
        target:"http://8.148.71.63:8081",
        changeOrigin:true,
        rewrite:path=>path.replace(/^\/api/,'')
      }
    }
  }
})
