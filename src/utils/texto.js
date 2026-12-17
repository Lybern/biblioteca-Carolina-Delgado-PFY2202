// ---------------------------------------------------------------------------
// Utilidades puras de normalización y búsqueda segura de texto.
// Protegen todas las operaciones contra valores nulos o indefinidos y eliminan
// acentos para ofrecer búsquedas tolerantes en español.
// ---------------------------------------------------------------------------

/**
 * Convierte cualquier valor a minúsculas sin tildes de forma segura.
 */
export function normalizarTexto(valor) {
  if (valor === null || valor === undefined) {
    return '';
  }
  return String(valor)
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Comprueba si alguno de los campos recibidos contiene el término buscado.
 */
export function coincideAlgunCampo(campos, terminoNormalizado) {
  if (!terminoNormalizado) {
    return true;
  }
  return campos.some((campo) =>
    normalizarTexto(campo).includes(terminoNormalizado)
  );
}
