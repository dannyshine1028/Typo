import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  root: 'app',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, 'app/index.html')
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'app')
    }
  }
});
