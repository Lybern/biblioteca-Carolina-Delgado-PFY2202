import Insignia from '../atoms/Insignia';

// ---------------------------------------------------------------------------
// Molécula: Indicador cuantitativo y visual de copias disponibles y prestadas.
// Presenta siempre los números exactos junto con texto de estado (sin depender
// únicamente del color).
// ---------------------------------------------------------------------------

export default function IndicadorCopias({
  copiasTotales,
  copiasDisponibles,
  copiasPrestadas,
}) {
  const porcentajeDisponible =
    copiasTotales > 0
      ? Math.round((copiasDisponibles / copiasTotales) * 100)
      : 0;
  const hayDisponibles = copiasDisponibles > 0;

  return (
    <div
      data-testid="indicador-copias"
      className="rounded-xl border border-slate-200 bg-slate-50 p-3"
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Disponibilidad de copias
        </span>
        <Insignia
          texto={hayDisponibles ? 'Disponible' : 'Sin copias'}
          tipo={hayDisponibles ? 'Disponible' : 'Sin copias'}
          data-testid="estado-disponibilidad"
        />
      </div>

      <div className="grid grid-cols-3 gap-2 text-center mb-2.5">
        <div className="rounded-lg bg-white border border-slate-200 px-2 py-1.5">
          <p className="text-[11px] text-slate-500 m-0">Disponibles</p>
          <p
            data-testid="copias-disponibles"
            className={`text-base font-extrabold m-0 ${
              hayDisponibles ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {copiasDisponibles}
          </p>
        </div>

        <div className="rounded-lg bg-white border border-slate-200 px-2 py-1.5">
          <p className="text-[11px] text-slate-500 m-0">Prestadas</p>
          <p
            data-testid="copias-prestadas"
            className="text-base font-extrabold text-amber-800 m-0"
          >
            {copiasPrestadas}
          </p>
        </div>

        <div className="rounded-lg bg-white border border-slate-200 px-2 py-1.5">
          <p className="text-[11px] text-slate-500 m-0">Totales</p>
          <p
            data-testid="copias-totales"
            className="text-base font-extrabold text-slate-800 m-0"
          >
            {copiasTotales}
          </p>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label="Porcentaje de copias disponibles"
        aria-valuenow={copiasDisponibles}
        aria-valuemin={0}
        aria-valuemax={copiasTotales}
        className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className={`h-full rounded-full transition-all ${
            hayDisponibles ? 'bg-emerald-600' : 'bg-rose-500'
          }`}
          style={{ width: `${porcentajeDisponible}%` }}
        />
      </div>
    </div>
  );
}
