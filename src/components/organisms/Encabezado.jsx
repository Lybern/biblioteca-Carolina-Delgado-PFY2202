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
    <header className="bg-[#FAF7F2] text-[#2C221E] border-b border-[#E6DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between flex-wrap gap-4">
        <Link
          to={construirRuta('/')}
          data-testid="marca-biblioteca"
          className="flex items-center gap-3.5 no-underline text-[#2C221E] group"
        >
          <div className="h-10 w-10 rounded-xl bg-[#2C221E] group-hover:bg-[#9A4D30] flex items-center justify-center transition-colors">
            <svg
              width="22"
              height="22"
              className="h-5 w-5 text-[#F6EFE6] flex-shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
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
            <p className="font-serif text-xl sm:text-2xl font-semibold tracking-tight m-0 text-[#2C221E]">
              Lecturas para Todos
            </p>
            <p className="text-sm text-[#57473E] m-0">
              Biblioteca comunitaria · Catálogo y préstamos
            </p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {totalFiltros > 0 && (
            <span
              data-testid="badge-filtros-activos"
              className="inline-flex items-center rounded-full bg-[#F2E6DA] border border-[#DFC9B4] px-3 py-1 text-xs font-medium text-[#7A3B23]"
            >
              {totalFiltros}{' '}
              {totalFiltros === 1 ? 'filtro activo' : 'filtros activos'}
            </span>
          )}

          <span
            data-testid="badge-consulta-rapida"
            className="inline-flex items-center rounded-full bg-white border border-[#E2D8CC] px-3 py-1 text-xs font-medium text-[#5A4940]"
          >
            Consulta rápida: {totalConsultaRapida}
          </span>
        </div>
      </div>
    </header>
  );
}
