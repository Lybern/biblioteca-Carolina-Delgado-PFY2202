// ---------------------------------------------------------------------------
// Formateo de fechas calendario ISO (YYYY-MM-DD) sin desfase de zona horaria.
// Parsea año, mes y día en UTC y valida que la fecha exista realmente en el
// calendario (evita desbordamientos silenciosos como "2026-02-31").
// ---------------------------------------------------------------------------

const formateadorFecha = new Intl.DateTimeFormat('es-CL', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Formatea una fecha ISO `YYYY-MM-DD` a formato legible en español (ej. "05 dic 2026").
 */
export function formatearFecha(fechaIso) {
  if (!fechaIso || typeof fechaIso !== 'string') {
    return 'Sin fecha';
  }

  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fechaIso.trim());
  if (!coincidencia) {
    return fechaIso;
  }

  const anio = Number(coincidencia[1]);
  const mes = Number(coincidencia[2]);
  const dia = Number(coincidencia[3]);
  const fechaUtc = new Date(Date.UTC(anio, mes - 1, dia));

  const esFechaCalendarioValida =
    fechaUtc.getUTCFullYear() === anio &&
    fechaUtc.getUTCMonth() === mes - 1 &&
    fechaUtc.getUTCDate() === dia;

  if (!esFechaCalendarioValida) {
    return fechaIso;
  }

  return formateadorFecha.format(fechaUtc);
}
