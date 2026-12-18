import { Link } from 'react-router';
import Boton from '../atoms/Boton';

// ---------------------------------------------------------------------------
// Molécula: Alerta accesible de contingencia diferenciada por tipo de error.
// Ante 404 ofrece restablecer/volver; ante 500, 503 o error GraphQL permite
// reintentar la consulta conservando la estabilidad de la interfaz.
// ---------------------------------------------------------------------------

export default function AlertaError({
  mensaje,
  codigo = null,
  onReintentar = null,
  onRestablecer = null,
  disabledReintento = false,
  rutaVolver = null,
  textoVolver = 'Volver al catálogo',
}) {
  const esNoEncontrado = codigo === 404;

  const titulo = esNoEncontrado
    ? 'Recurso no disponible (404)'
    : codigo
      ? `Incidencia en el servicio (${codigo})`
      : 'No se pudo completar la consulta';

  return (
    <div
      role="alert"
      data-testid="alerta-error"
      className={`rounded-2xl border p-5 shadow-sm ${
        esNoEncontrado
          ? 'border-amber-300 bg-amber-50 text-amber-950'
          : 'border-rose-300 bg-rose-50 text-rose-950'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-sm sm:text-base font-extrabold m-0">{titulo}</h2>
          <p className="mt-1 text-xs sm:text-sm opacity-90 m-0">{mensaje}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
          {onReintentar && (
            <Boton
              variant="primary"
              onClick={onReintentar}
              disabled={disabledReintento}
              data-testid="btn-reintentar"
            >
              Reintentar consulta
            </Boton>
          )}

          {onRestablecer && (
            <Boton
              variant="secondary"
              onClick={onRestablecer}
              disabled={disabledReintento}
              data-testid="btn-restablecer"
            >
              Restablecer catálogo
            </Boton>
          )}

          {rutaVolver && (
            <Link
              to={rutaVolver}
              data-testid="link-alerta-volver"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-100 no-underline"
            >
              {textoVolver}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
