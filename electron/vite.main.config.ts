import { defineConfig } from 'vite';
import path from 'node:path';
import { builtinModules } from 'node:module';

const nodeExternals = new Set([
  // Keep Electron runtime external so its native resource paths resolve correctly.
  'electron',
  'node-fetch',
  'electron-store',
  'keytar',
  ...builtinModules,
  ...builtinModules.map((moduleId) => `node:${moduleId}`)
]);

export default defineConfig({
  build: {
    outDir: 'dist/main',
    sourcemap: true,
    target: 'node18',
    lib: {
      entry: path.resolve(__dirname, '../src/main/main.ts'),
      formats: ['cjs'],
      fileName: () => 'main.cjs'
    },
    rollupOptions: {
      external: [...nodeExternals],
      output: {
        format: 'cjs',
        entryFileNames: 'main.cjs'
      }
    }
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development')
  }
});
