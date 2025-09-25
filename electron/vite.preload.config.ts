import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  build: {
    outDir: 'dist/preload',
    sourcemap: true,
    lib: {
      entry: path.resolve(__dirname, '../src/main/preload.ts'),
      formats: ['cjs'],
      fileName: () => 'preload.js'
    },
    rollupOptions: {
      external: ['electron', 'path']
    }
  }
});
