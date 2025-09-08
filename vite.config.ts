import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    cssCodeSplit: true, // conserva CSS por archivo
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: ({ name }) => {
          // Quita el hash de archivos CSS, imágenes, fuentes, etc.
          if (name && name.endsWith('.css')) return 'assets/[name]';
          return 'assets/[name]';
        },
      },
    },
  },
})