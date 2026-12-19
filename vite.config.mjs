import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { createInstrumenter } from 'istanbul-lib-instrument';

// ---------------------------------------------------------------------------
// Plugin ligero de instrumentación Istanbul exclusivo para Cypress E2E.
// Se ejecuta en fase `pre` directamente sobre el código fuente JSX/JS cuando
// CYPRESS_COVERAGE=true (npm run cy:coverage), preservando las líneas exactas
// sin ruido de HMR/Fast Refresh y sin impactar `dev` ni `build`.
// ---------------------------------------------------------------------------
function pluginCoberturaIstanbul() {
  const instrumenter = createInstrumenter({
    esModules: true,
    produceSourceMap: true,
    parserPlugins: ['jsx'],
  });

  return {
    name: 'cobertura-istanbul-cypress',
    enforce: 'pre',
    transform(code, id) {
      const rutaLimpia = id.split('?')[0].replace(/\\/g, '/');
      const esCodigoFuente = /\/src\/.*\.(js|jsx)$/.test(rutaLimpia);
      const esExcluido =
        /\/src\/(mocks|test)\//.test(rutaLimpia) ||
        /\/src\/main\.jsx$/.test(rutaLimpia) ||
        /\.test\.(js|jsx)$/.test(rutaLimpia);

      if (!esCodigoFuente || esExcluido) {
        return null;
      }

      const instrumentado = instrumenter.instrumentSync(code, rutaLimpia);

      return {
        code: instrumentado,
        map: instrumenter.lastSourceMap(),
      };
    },
  };
}

const habilitarCoberturaE2E = process.env.CYPRESS_COVERAGE === 'true';

export default defineConfig({
  plugins: [
    ...(habilitarCoberturaE2E ? [pluginCoberturaIstanbul()] : []),
    react(),
  ],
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
