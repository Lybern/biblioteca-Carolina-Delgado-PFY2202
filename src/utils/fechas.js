// ---------------------------------------------------------------------------
// Formateo de fechas calendario ISO (YYYY-MM-DD) sin desfase de zona horaria.
// Parsea año, mes y día en UTC para evitar desplazamientos de un día en husos
// horarios negativos como America/Santiago (UTC-3 / UTC-4).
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

  const [, anio, mes, dia] = coincidencia;
  const fechaUtc = new Date(
    Date.UTC(Number(anio), Number(mes) - 1, Number(dia))
  );

  if (Number.isNaN(fechaUtc.getTime())) {
    return fechaIso;
  }

  return formateadorFecha.format(fechaUtc);
}
