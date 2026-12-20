import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { resetearEstadoMock } from '../mocks/reset';
import { server } from '../mocks/server';
import {
  ESTADO_INICIAL_BIBLIOTECA,
  useBibliotecaStore,
} from '../store/useBibliotecaStore';

// Polyfill puntual para jsdom (v20 en jest-fixed-jsdom): reconoce la etiqueta
// nativa HTML5 <search> como HTMLElement igual que los navegadores modernos.
if (
  typeof document !== 'undefined' &&
  typeof window !== 'undefined' &&
  window.HTMLUnknownElement &&
  document.createElement('search') instanceof window.HTMLUnknownElement
) {
  const crearElementoOriginal = document.createElement.bind(document);
  document.createElement = (tagName, options) => {
    const elemento = crearElementoOriginal(tagName, options);
    if (String(tagName).toLowerCase() === 'search') {
      Object.setPrototypeOf(elemento, window.HTMLElement.prototype);
    }
    return elemento;
  };
}

// ---------------------------------------------------------------------------
// Ciclo de vida global de pruebas con MSW (Node) y aislamiento de estado.
// - onUnhandledRequest: 'error' garantiza que ninguna petición escape sin mock.
// - afterEach desmonta la UI primero (evitando avisos act) y restaura handlers,
//   latencia mock, localStorage y store Zustand.
// ---------------------------------------------------------------------------
beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' });
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetearEstadoMock();
  localStorage.clear();
  useBibliotecaStore.setState({ ...ESTADO_INICIAL_BIBLIOTECA });
});

afterAll(() => {
  server.close();
});
