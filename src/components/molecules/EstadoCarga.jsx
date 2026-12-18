import Spinner from '../atoms/Spinner';

// ---------------------------------------------------------------------------
// Molécula: Indicador accesible de espera durante solicitudes REST o GraphQL.
// ---------------------------------------------------------------------------

export default function EstadoCarga({ mensaje = 'Cargando información...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="estado-carga"
      className="flex items-center justify-center gap-3 rounded-2xl border border-indigo-100 bg-white p-8 text-sm font-medium text-slate-700 shadow-sm"
    >
      <Spinner tamano="md" />
      <span>{mensaje}</span>
    </div>
  );
}
