// ---------------------------------------------------------------------------
// Molécula: Tarjeta de indicador clave (KPI) para el panel de inicio.
// ---------------------------------------------------------------------------

const TONOS = {
  indigo: 'border-indigo-200 bg-indigo-50/70 text-indigo-950',
  emerald: 'border-emerald-200 bg-emerald-50/70 text-emerald-950',
  amber: 'border-amber-200 bg-amber-50/70 text-amber-950',
  slate: 'border-slate-200 bg-white text-slate-900',
};

export default function TarjetaEstadistica({
  etiqueta,
  valor,
  detalle,
  tono = 'slate',
  testId,
}) {
  return (
    <article
      data-testid={testId}
      className={`rounded-2xl border p-5 shadow-sm ${TONOS[tono] || TONOS.slate}`}
    >
      <p className="text-xs font-bold uppercase tracking-wider opacity-75 m-0">
        {etiqueta}
      </p>
      <p className="mt-2 text-3xl font-black tracking-tight m-0">{valor}</p>
      {detalle && (
        <p className="mt-1.5 text-xs opacity-80 leading-relaxed m-0">
          {detalle}
        </p>
      )}
    </article>
  );
}
