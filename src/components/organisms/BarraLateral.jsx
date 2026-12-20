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
    `inline-flex items-center py-3 text-sm font-medium transition-colors no-underline border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A4D30] ${
      isActive
        ? 'border-[#9A4D30] text-[#2C221E] font-semibold'
        : 'border-transparent text-[#6E5C52] hover:text-[#2C221E] hover:border-[#D6C8B9]'
    }`;

  return (
    <div className="bg-white/80 backdrop-blur-sm border-b border-[#E6DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Navegación principal">
          <ul className="list-none p-0 m-0 flex flex-wrap items-center gap-6 sm:gap-8">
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

        {hayPreferenciasGuardadas && (
          <div className="py-2">
            <Boton
              variant="ghost"
              onClick={reiniciarPreferencias}
              data-testid="btn-reiniciar-preferencias"
              className="text-xs px-3 py-1.5"
            >
              Restablecer sesión
            </Boton>
          </div>
        )}
      </div>

      {librosConsultaRapida.length > 0 && (
        <section
          aria-label="Consulta rápida guardada"
          data-testid="panel-consulta-rapida"
          className="border-t border-[#EFE7DC] bg-[#F5EFE6]/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold text-[#6E5C52] mr-1">
              Estantería rápida ({librosConsultaRapida.length}):
            </span>

            <ul className="list-none p-0 m-0 flex flex-wrap items-center gap-2 flex-1">
              {librosConsultaRapida.map((libro) => (
                <li
                  key={libro.id}
                  data-testid="item-consulta-rapida"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFD4C6] bg-white px-3 py-1 text-xs"
                >
                  <Link
                    to={construirRuta(`/libros/${libro.id}`)}
                    className="font-medium text-[#2C221E] hover:text-[#9A4D30] hover:underline no-underline max-w-[200px] truncate"
                  >
                    {libro.titulo}
                  </Link>
                  <button
                    type="button"
                    onClick={() => alternarConsultaRapida(libro)}
                    aria-label={`Quitar ${libro.titulo} de consulta rápida`}
                    data-testid={`btn-quitar-consulta-${libro.id}`}
                    className="rounded-full px-1 text-xs font-bold text-[#8A776C] hover:text-[#2C221E] bg-transparent border-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A4D30]"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={limpiarConsultaRapida}
              data-testid="btn-limpiar-consulta-rapida"
              className="text-xs font-medium text-[#9A4D30] hover:text-[#73351F] hover:underline bg-transparent border-0 p-0 cursor-pointer"
            >
              Vaciar
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
