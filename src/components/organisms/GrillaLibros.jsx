import { OPCION_TODOS } from '../../constants/biblioteca';
import EstadoVacio from '../molecules/EstadoVacio';
import TarjetaLibro from '../molecules/TarjetaLibro';

// ---------------------------------------------------------------------------
// Organismo: Grilla responsiva de libros con aviso explícito del límite máximo
// de 10 libros por género y estado vacío con limpieza de filtros.
// ---------------------------------------------------------------------------

export default function GrillaLibros({
  libros,
  limiteAplicado,
  limitePorGenero,
  totalEnGenero,
  generoAplicado,
  idsConsultaRapida,
  onAlternarConsultaRapida,
  onLimpiarFiltros,
  construirRuta,
}) {
  return (
    <div className="flex flex-col gap-4">
      {limiteAplicado && (
        <div
          role="note"
          data-testid="aviso-limite-genero"
          className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-xs sm:text-sm font-medium text-indigo-950"
        >
          {generoAplicado === OPCION_TODOS ? (
            <>
              Regla del catálogo activa: se muestra un{' '}
              <strong>máximo de {limitePorGenero} libros por cada género</strong>{' '}
              literario.
            </>
          ) : (
            <>
              El género <strong>{generoAplicado}</strong> cuenta con{' '}
              {totalEnGenero} títulos registrados; se muestra el{' '}
              <strong>máximo permitido de {limitePorGenero} libros por género</strong>.
            </>
          )}
        </div>
      )}

      {libros.length > 0 ? (
        <div
          data-testid="grilla-libros"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {libros.map((libro) => (
            <TarjetaLibro
              key={libro.id}
              libro={libro}
              enConsultaRapida={idsConsultaRapida.has(libro.id)}
              onAlternarConsultaRapida={onAlternarConsultaRapida}
              construirRuta={construirRuta}
            />
          ))}
        </div>
      ) : (
        <EstadoVacio
          testId="sin-resultados-libros"
          mensaje="No se encontraron libros que coincidan con los filtros aplicados."
          textoAccion="Limpiar filtros"
          onAccion={onLimpiarFiltros}
          testIdAccion="btn-limpiar-vacio-libros"
        />
      )}
    </div>
  );
}
