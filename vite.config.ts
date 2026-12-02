import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

const rootDir = import.meta.dirname;

export default defineConfig({
  base: '/team-store/',
  root: resolve(rootDir, 'src'),
  publicDir: resolve(rootDir, 'public'),

  build: {
    outDir: resolve(rootDir, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'src/index.html'),
        catalog: resolve(rootDir, 'src/pages/catalog/index.html'),
        cart: resolve(rootDir, 'src/pages/cart/index.html'),
      },
    },
  },

  server: {
    open: '/index.html',
  },

  test: {
    dir: resolve(rootDir, 'tests'),
    environment: 'node',
    globals: true,
  },
});
