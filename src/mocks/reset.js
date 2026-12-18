import { reiniciarLatencia } from './utils/latencia';

// ---------------------------------------------------------------------------
// Reinicia el estado interno de los mocks entre pruebas automatizadas.
// ---------------------------------------------------------------------------
export function resetearEstadoMock() {
  reiniciarLatencia();
}
