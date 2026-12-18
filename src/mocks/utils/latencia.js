// ---------------------------------------------------------------------------
// Control centralizado de latencia simulada para los handlers de MSW.
// Permite mostrar estados de carga realistas en la primera petición y
// respuestas ágiles en consultas repetidas, con reinicio limpio entre tests.
// ---------------------------------------------------------------------------

const consultasRealizadas = new Set();

export function calcularRetraso(clave, msInicial = 180, msRepetida = 50) {
  if (consultasRealizadas.has(clave)) {
    return msRepetida;
  }
  consultasRealizadas.add(clave);
  return msInicial;
}

export function reiniciarLatencia() {
  consultasRealizadas.clear();
}
