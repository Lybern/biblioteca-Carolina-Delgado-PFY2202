import { Link, NavLink } from 'react-router';
import { useModoDebug } from '../../hooks/useModoDebug';
import {
  selectCantidadFiltrosLibrosActivos,
  selectCantidadFiltrosUsuariosActivos,
  useBibliotecaStore,
} from '../../store/useBibliotecaStore';
import Boton from '../atoms/Boton';

// ---------------------------------------------------------------------------
// Organismo: Barra lateral con navegación principal (react-router v7) y panel
// de consulta rápida persistido en localStorage mediante Zustand.
// ---------------------------------------------------------------------------

export default function BarraLateral() {
  const { construirRuta } = useModoDebug();
  const librosConsultaRapida = useBibliotecaStore(
    (state) => state.librosConsultaRapida
  );
  const alternarConsultaRapida = useBibliotecaStore(
    (state) => state.alternarConsultaRapida
  );
  const limpiarConsultaRapida = useBibliotecaStore(
    (state) => state.limpiarConsultaRapida
  );
  const reiniciarPreferencias = useBibliotecaStore(
    (state) => state.reiniciarPreferencias
  );
  const filtrosLibros = useBibliotecaStore(selectCantidadFiltrosLibrosActivos);
  const filtrosUsuarios = useBibliotecaStore(
    selectCantidadFiltrosUsuariosActivos
  );

  const hayPreferenciasGuardadas =
    librosConsultaRapida.length > 0 || filtrosLibros > 0 || filtrosUsuarios > 0;

  const clasesNav = ({ isActive }) =>
    `flex items-center justify-center lg:justify-start gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors no-underline border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
      isActive
        ? 'border-indigo-700 bg-indigo-700 text-white shadow-sm'
        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-900'
    }`;

  return (
    <aside className="w-full lg:w-64 flex-shrink-0 flex flex-col gap-4">
      <nav
        aria-label="Navegación principal"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400 m-0 mb-3 pb-2 border-b border-slate-100">
          Menú Principal
        </p>

        <ul className="list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
          <li>
            <NavLink
              to={construirRuta('/')}
              end
              data-testid="nav-inicio"
              className={clasesNav}
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink
              to={construirRuta('/libros')}
              data-testid="nav-libros"
              className={clasesNav}
            >
              Catálogo de Libros
            </NavLink>
          </li>
          <li>
            <NavLink
              to={construirRuta('/usuarios')}
              data-testid="nav-usuarios"
              className={clasesNav}
            >
              Usuarios y Préstamos
            </NavLink>
          </li>
        </ul>
      </nav>

      <section
        aria-label="Consulta rápida guardada"
        data-testid="panel-consulta-rapida"
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
      >
        <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-slate-100">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600 m-0">
            Consulta rápida ({librosConsultaRapida.length})
          </h2>
          {librosConsultaRapida.length > 0 && (
            <button
              type="button"
              onClick={limpiarConsultaRapida}
              data-testid="btn-limpiar-consulta-rapida"
              className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 hover:underline bg-transparent border-0 p-0 cursor-pointer"
            >
              Vaciar
            </button>
          )}
        </div>

        {librosConsultaRapida.length > 0 ? (
          <ul className="list-none p-0 m-0 flex flex-col gap-2">
            {librosConsultaRapida.map((libro) => (
              <li
                key={libro.id}
                data-testid="item-consulta-rapida"
                className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 flex items-start justify-between gap-2"
              >
                <div className="min-w-0 flex-1">
                  <Link
                    to={construirRuta(`/libros/${libro.id}`)}
                    className="block text-xs font-bold text-indigo-900 hover:underline no-underline truncate"
                  >
                    {libro.titulo}
                  </Link>
                  <p className="text-[11px] text-slate-500 m-0 truncate">
                    {libro.autor} · {libro.genero}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => alternarConsultaRapida(libro)}
                  aria-label={`Quitar ${libro.titulo} de consulta rápida`}
                  data-testid={`btn-quitar-consulta-${libro.id}`}
                  className="flex-shrink-0 rounded-md px-1.5 py-0.5 text-xs font-bold text-slate-400 hover:bg-slate-200 hover:text-slate-700 bg-transparent border-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-500 leading-relaxed m-0">
            Guarda libros desde el catálogo para tener acceso directo durante tu
            sesión (persistido en almacenamiento local).
          </p>
        )}

        {hayPreferenciasGuardadas && (
          <div className="mt-3 pt-3 border-t border-slate-100">
            <Boton
              variant="secondary"
              onClick={reiniciarPreferencias}
              data-testid="btn-reiniciar-preferencias"
              className="w-full text-xs"
            >
              Restablecer sesión
            </Boton>
          </div>
        )}
      </section>
    </aside>
  );
}
