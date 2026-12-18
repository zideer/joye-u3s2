import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-u3s2/
export default defineConfig({
  base: '/joye-u3s2/',
  server: {
    port: 5200,
    open: false
  },
  preview: {
    port: 4200
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
