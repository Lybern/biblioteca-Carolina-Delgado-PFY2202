import { Link } from 'react-router';
import { useModoDebug } from '../../hooks/useModoDebug';
import {
  selectCantidadFiltrosLibrosActivos,
  selectCantidadFiltrosUsuariosActivos,
  useBibliotecaStore,
} from '../../store/useBibliotecaStore';

// ---------------------------------------------------------------------------
// Organismo: Encabezado institucional de "Lecturas para Todos".
// Reserva el elemento <h1> para el título principal de cada vista y muestra
// indicadores en vivo conectados al estado global Zustand.
// ---------------------------------------------------------------------------

export default function Encabezado() {
  const { construirRuta } = useModoDebug();
  const totalConsultaRapida = useBibliotecaStore(
    (state) => state.librosConsultaRapida.length
  );
  const filtrosLibros = useBibliotecaStore(selectCantidadFiltrosLibrosActivos);
  const filtrosUsuarios = useBibliotecaStore(
    selectCantidadFiltrosUsuariosActivos
  );
  const totalFiltros = filtrosLibros + filtrosUsuarios;

  return (
    <header className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 text-white shadow-md border-b border-indigo-800/60">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:py-5 flex items-center justify-between flex-wrap gap-4">
        <Link
          to={construirRuta('/')}
          data-testid="marca-biblioteca"
          className="flex items-center gap-3.5 no-underline text-white group"
        >
          <div className="h-11 w-11 rounded-xl bg-amber-400/15 group-hover:bg-amber-400/25 border border-amber-300/40 shadow-sm flex items-center justify-center transition-colors">
            <svg
              width="24"
              height="24"
              className="h-6 w-6 text-amber-300 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
          <div>
            <p className="text-lg sm:text-2xl font-black tracking-tight m-0 text-white">
              Lecturas para Todos
            </p>
            <p className="text-xs sm:text-sm text-indigo-200 m-0">
              Sistema de visualización de catálogo, copias y préstamos
            </p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {totalFiltros > 0 && (
            <span
              data-testid="badge-filtros-activos"
              className="inline-flex items-center rounded-full bg-indigo-800/80 border border-indigo-400/40 px-3 py-1 text-xs font-semibold text-indigo-100"
            >
              {totalFiltros}{' '}
              {totalFiltros === 1 ? 'filtro activo' : 'filtros activos'}
            </span>
          )}

          <span
            data-testid="badge-consulta-rapida"
            className="inline-flex items-center rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-xs font-semibold text-amber-100"
          >
            Consulta rápida: {totalConsultaRapida}
          </span>
        </div>
      </div>
    </header>
  );
}
