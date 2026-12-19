import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { resetearEstadoMock } from '../mocks/reset';
import { server } from '../mocks/server';
import {
  ESTADO_INICIAL_BIBLIOTECA,
  useBibliotecaStore,
} from '../store/useBibliotecaStore';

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
