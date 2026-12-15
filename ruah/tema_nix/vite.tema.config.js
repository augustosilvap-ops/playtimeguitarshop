import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Build do tema Shopify: só JS e CSS (o HTML vira Liquid em scripts/tema.mjs). Tudo sai solto, com nomes fixos
// começando por "ruah-", porque a pasta assets/ da Shopify não tem subpastas e o tema referencia os arquivos pelo nome.
const r = (p) => resolve(import.meta.dirname, p);
export default defineConfig({
  base: './',
  publicDir: false,
  build: {
    outDir: 'dist-tema/assets',
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 0,
    cssCodeSplit: true,
    modulePreload: false,
    rollupOptions: {
      input: { main: r('src/main.js'), produto: r('src/produto.js'), base: r('src/base.js'), estilo: r('src/styles/site.css') },
      output: {
        entryFileNames: 'ruah-[name].js',
        chunkFileNames: 'ruah-[name].js',
        assetFileNames: 'ruah-[name][extname]',
      },
    },
  },
});
