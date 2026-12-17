import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

// ---------------------------------------------------------------------------
// Configuración de Vite para "Lecturas para Todos".
// Integra React y Tailwind CSS vía PostCSS manteniendo compilación ágil.
// ---------------------------------------------------------------------------
export default defineConfig({
  plugins: [react()],
  base: '/',
  css: {
    postcss: {
      plugins: [tailwindcss(), autoprefixer()],
    },
  },
  build: {
    chunkSizeWarningLimit: 800,
  },
});
