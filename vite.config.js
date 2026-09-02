import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/eco-code-platform/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        // 使用现代 API 替代 legacy JS API，提升 SCSS 编译性能（Vite 5.4 有效值：legacy/modern/modern-compiler）
        api: 'modern'
      }
    }
  },
  server: {
    port: 5173,
    open: true,
    // 允许监听项目根目录外的文件（如 node_modules 在其他盘）
    fs: {
      strict: false
    }
  },
  optimizeDeps: {
    // 预构建 echarts，避免首次访问地图页面时卡顿
    include: ['echarts/core', 'echarts/charts', 'echarts/components', 'echarts/renderers', 'vue', 'vue-router']
  },
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          'echarts': ['echarts']
        }
      }
    }
  }
})