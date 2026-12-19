import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import { createInstrumenter } from 'istanbul-lib-instrument';

// ---------------------------------------------------------------------------
// Plugin ligero de instrumentación Istanbul exclusivo para Cypress E2E.
// Solo se activa cuando CYPRESS_COVERAGE=true (npm run cy:coverage) para medir
// cobertura real de sentencias, líneas y funciones sin impactar build ni dev.
// ---------------------------------------------------------------------------
function pluginCoberturaIstanbul() {
  const instrumenter = createInstrumenter({
    esModules: true,
    produceSourceMap: true,
  });

  return {
    name: 'cobertura-istanbul-cypress',
    enforce: 'post',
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

      const sourceMap = this.getCombinedSourcemap();
      const instrumentado = instrumenter.instrumentSync(
        code,
        rutaLimpia,
        sourceMap
      );

      return {
        code: instrumentado,
        map: instrumenter.lastSourceMap(),
      };
    },
  };
}

const habilitarCoberturaE2E = process.env.CYPRESS_COVERAGE === 'true';

export default defineConfig({
  plugins: [react(), ...(habilitarCoberturaE2E ? [pluginCoberturaIstanbul()] : [])],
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
