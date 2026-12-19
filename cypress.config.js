import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'cypress';
import libCoverage from 'istanbul-lib-coverage';

// ---------------------------------------------------------------------------
// Configuración End-to-End de Cypress 16 con recolección nativa de cobertura
// Istanbul (`window.__coverage__` -> `.nyc_output/out.json`), evitando plugins
// externos incompatibles con la eliminación de `Cypress.env()` en Cypress 16.
// ---------------------------------------------------------------------------
const directorioNyc = resolve(process.cwd(), '.nyc_output');
const archivoSalida = resolve(directorioNyc, 'out.json');

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    video: false,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      let mapaCobertura = libCoverage.createCoverageMap({});

      on('before:run', () => {
        mapaCobertura = libCoverage.createCoverageMap({});
        rmSync(directorioNyc, { recursive: true, force: true });
      });

      on('task', {
        guardarCobertura(datosVentana) {
          if (datosVentana && typeof datosVentana === 'object') {
            mapaCobertura.merge(datosVentana);
            mkdirSync(directorioNyc, { recursive: true });
            writeFileSync(
              archivoSalida,
              JSON.stringify(mapaCobertura.toJSON()),
              'utf8'
            );
          }
          return null;
        },
      });

      return config;
    },
  },
  defaultCommandTimeout: 10000,
  viewportWidth: 1280,
  viewportHeight: 800,
});
