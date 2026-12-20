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
      className="flex items-center justify-center gap-3 rounded-2xl border border-[#E6DDD1] bg-white p-8 text-sm font-medium text-[#6E5C52]"
    >
      <Spinner tamano="md" />
      <span>{mensaje}</span>
    </div>
  );
}
