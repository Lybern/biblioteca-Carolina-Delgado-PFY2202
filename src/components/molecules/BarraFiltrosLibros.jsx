import {
  MAX_LIBROS_POR_GENERO,
  OPCIONES_ORDEN_LIBROS,
  OPCION_TODOS,
} from '../../constants/biblioteca';
import Boton from '../atoms/Boton';
import CampoTexto from '../atoms/CampoTexto';
import Selector from '../atoms/Selector';

// ---------------------------------------------------------------------------
// Molécula: Barra de filtros del catálogo de libros envuelta en <search>.
// Permite filtrar por género literario (máx. 10 libros por género), buscar por
// título/autor/ISBN, ordenar resultados y mostrar solo libros con copias libres.
// ---------------------------------------------------------------------------

export default function BarraFiltrosLibros({
  busqueda,
  onCambioBusqueda,
  generos,
  generoSeleccionado,
  onSeleccionarGenero,
  ordenLibros,
  onCambioOrden,
  soloDisponibles,
  onCambioSoloDisponibles,
  cantidadFiltrosActivos,
  onLimpiarFiltros,
  totalResultados,
}) {
  const opcionesGenero = [OPCION_TODOS, ...generos];

  return (
    <section
      role="search"
      aria-label="Filtrar catálogo de libros"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <CampoTexto
          id="busqueda-libros"
          label="Buscar por título, autor o ISBN"
          type="search"
          value={busqueda}
          onChange={(e) => onCambioBusqueda(e.target.value)}
          placeholder="Ej: García Márquez, 978-84-376, Dune..."
          data-testid="input-busqueda-libros"
          className="md:col-span-6"
        />

        <Selector
          id="orden-libros"
          label="Ordenar catálogo por"
          value={ordenLibros}
          onChange={(e) => onCambioOrden(e.target.value)}
          opciones={OPCIONES_ORDEN_LIBROS}
          data-testid="select-orden-libros"
          className="md:col-span-3"
        />

        <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 pb-1">
          <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={soloDisponibles}
              onChange={(e) => onCambioSoloDisponibles(e.target.checked)}
              data-testid="checkbox-solo-disponibles"
              className="h-4 w-4 rounded border-slate-300 text-indigo-700 focus:ring-indigo-500"
            />
            Solo disponibles
          </label>
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 m-0 mb-2">
          Filtrar por género literario (máximo {MAX_LIBROS_POR_GENERO} libros
          por género)
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Géneros literarios"
        >
          {opcionesGenero.map((genero) => {
            const activo = genero === generoSeleccionado;
            return (
              <button
                key={genero}
                type="button"
                aria-pressed={activo}
                onClick={() => onSeleccionarGenero(genero)}
                data-testid={`filtro-genero-${genero}`}
                className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  activo
                    ? 'border-indigo-700 bg-indigo-700 text-white shadow-sm'
                    : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-800'
                }`}
              >
                {genero}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
        <p
          data-testid="contador-resultados-libros"
          className="text-xs sm:text-sm font-semibold text-slate-600 m-0"
        >
          {totalResultados}{' '}
          {totalResultados === 1 ? 'libro listado' : 'libros listados'}
        </p>

        {cantidadFiltrosActivos > 0 && (
          <Boton
            variant="secondary"
            onClick={onLimpiarFiltros}
            data-testid="btn-limpiar-filtros-libros"
          >
            Limpiar filtros ({cantidadFiltrosActivos})
          </Boton>
        )}
      </div>
    </section>
  );
}
