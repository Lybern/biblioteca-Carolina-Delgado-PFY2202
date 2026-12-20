import Insignia from '../atoms/Insignia';

// ---------------------------------------------------------------------------
// Molécula: Indicador limpio y editorial de copias disponibles y prestadas.
// Presenta siempre los números exactos en tres recuadros diferenciados junto
// con la insignia textual de disponibilidad.
// ---------------------------------------------------------------------------

export default function IndicadorCopias({
  copiasTotales,
  copiasDisponibles,
  copiasPrestadas,
}) {
  const hayDisponibles = copiasDisponibles > 0;

  return (
    <div
      data-testid="indicador-copias"
      className="py-4 border-y border-[#E6DDD1] flex flex-col gap-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[#4A3B34]">
          Ejemplares en biblioteca
        </span>
        <Insignia
          texto={hayDisponibles ? 'Disponible' : 'Sin copias'}
          tipo={hayDisponibles ? 'Disponible' : 'Sin copias'}
          data-testid="estado-disponibilidad"
        />
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-2 py-2.5">
          <p className="text-xs font-semibold text-[#57473E] m-0">
            Disponibles
          </p>
          <p
            data-testid="copias-disponibles"
            className={`font-serif text-2xl font-bold m-0 mt-1 ${
              hayDisponibles ? 'text-[#1E462A]' : 'text-[#782422]'
            }`}
          >
            {copiasDisponibles}
          </p>
        </div>

        <div className="rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-2 py-2.5">
          <p className="text-xs font-semibold text-[#57473E] m-0">Prestadas</p>
          <p
            data-testid="copias-prestadas"
            className="font-serif text-2xl font-bold text-[#7C361D] m-0 mt-1"
          >
            {copiasPrestadas}
          </p>
        </div>

        <div className="rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] px-2 py-2.5">
          <p className="text-xs font-semibold text-[#57473E] m-0">Totales</p>
          <p
            data-testid="copias-totales"
            className="font-serif text-2xl font-bold text-[#1F1714] m-0 mt-1"
          >
            {copiasTotales}
          </p>
        </div>
      </div>
    </div>
  );
}
