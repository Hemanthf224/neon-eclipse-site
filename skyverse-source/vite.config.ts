import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    assetsInlineLimit: process.env.WEB_BUILD ? 4096 : 18000000,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  esbuild: { jsx: 'automatic' },
})

