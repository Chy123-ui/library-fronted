import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://47.122.120.94', // 你的后端地址
        changeOrigin: true,
        secure: false, // ⭐ 忽略 HTTPS 自签名证书（关键）
      }
    }
  }
})
