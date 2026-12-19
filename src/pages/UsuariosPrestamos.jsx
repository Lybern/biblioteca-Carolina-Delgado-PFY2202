import { useMemo } from 'react';
import { useQuery } from '@apollo/client/react';
import { useSearchParams } from 'react-router';
import Boton from '../components/atoms/Boton';
import AlertaError from '../components/molecules/AlertaError';
import BarraFiltrosUsuarios from '../components/molecules/BarraFiltrosUsuarios';
import EstadoCarga from '../components/molecules/EstadoCarga';
import ListaUsuariosPrestamos from '../components/organisms/ListaUsuariosPrestamos';
import { OPCION_TODOS } from '../constants/biblioteca';
import { OBTENER_USUARIOS_CON_PRESTAMOS } from '../graphql/operaciones';
import { useModoDebug } from '../hooks/useModoDebug';
import {
  selectCantidadFiltrosUsuariosActivos,
  useBibliotecaStore,
} from '../store/useBibliotecaStore';
import { coincideAlgunCampo, normalizarTexto } from '../utils/texto';

// ---------------------------------------------------------------------------
// Página: Visualización de Usuarios y Libros Prestados (GraphQL).
// Cumple RF-1 mostrando nombre del usuario, detalles del libro prestado
// (título, autor, ISBN) y fechas de préstamo y devolución mediante Apollo Client.
// Los filtros de búsqueda y estado se persisten en localStorage vía Zustand.
// ---------------------------------------------------------------------------

export default function UsuariosPrestamos() {
  const [searchParams, setSearchParams] = useSearchParams();
  const simularError = searchParams.get('error') === 'graphql';
  const { modoDebug, mostrarControlesPrueba, construirRuta } =
    useModoDebug(simularError);

  const busquedaUsuarios = useBibliotecaStore(
    (state) => state.busquedaUsuarios
  );
  const filtroEstadoPrestamo = useBibliotecaStore(
    (state) => state.filtroEstadoPrestamo
  );
  const cantidadFiltrosActivos = useBibliotecaStore(
    selectCantidadFiltrosUsuariosActivos
  );

  const setBusquedaUsuarios = useBibliotecaStore(
    (state) => state.setBusquedaUsuarios
  );
  const setFiltroEstadoPrestamo = useBibliotecaStore(
    (state) => state.setFiltroEstadoPrestamo
  );
  const limpiarFiltrosUsuarios = useBibliotecaStore(
    (state) => state.limpiarFiltrosUsuarios
  );

  const { data, loading, error, refetch } = useQuery(
    OBTENER_USUARIOS_CON_PRESTAMOS,
    {
      variables: { simularError },
      notifyOnNetworkStatusChange: true,
    }
  );

  const { usuariosFiltrados, totalPrestamosVisibles } = useMemo(() => {
    const usuarios = data?.usuarios || [];
    const termino = normalizarTexto(busquedaUsuarios);

    const resultado = usuarios
      .map((usuario) => {
        const prestamosOriginales = usuario.prestamos || [];
        const prestamosPorEstado =
          filtroEstadoPrestamo === OPCION_TODOS
            ? prestamosOriginales
            : prestamosOriginales.filter(
                (p) => p.estado === filtroEstadoPrestamo
              );

        const coincideUsuario = coincideAlgunCampo(
          [usuario.nombre, usuario.codigoSocio, usuario.correo],
          termino
        );

        const prestamosCoincidentes = coincideUsuario
          ? prestamosPorEstado
          : prestamosPorEstado.filter((p) =>
              coincideAlgunCampo(
                [p.libro?.titulo, p.libro?.autor, p.libro?.isbn, p.libro?.genero],
                termino
              )
            );

        if (filtroEstadoPrestamo !== OPCION_TODOS) {
          if (prestamosCoincidentes.length === 0) {
            return null;
          }
          return { ...usuario, prestamos: prestamosCoincidentes };
        }

        if (termino && !coincideUsuario && prestamosCoincidentes.length === 0) {
          return null;
        }

        return { ...usuario, prestamos: prestamosCoincidentes };
      })
      .filter(Boolean);

    const contadorPrestamos = resultado.reduce(
      (acumulado, usuario) => acumulado + usuario.prestamos.length,
      0
    );

    return {
      usuariosFiltrados: resultado,
      totalPrestamosVisibles: contadorPrestamos,
    };
  }, [data, busquedaUsuarios, filtroEstadoPrestamo]);

  const activarSimulacionError = () => {
    setSearchParams(
      modoDebug ? { debug: 'true', error: 'graphql' } : { error: 'graphql' }
    );
  };

  const limpiarSimulacionError = () => {
    setSearchParams(modoDebug ? { debug: 'true' } : {});
  };

  const manejarReintento = () => {
    if (simularError) {
      limpiarSimulacionError();
    } else {
      refetch();
    }
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-teal-50 border border-teal-200 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 mb-2">
            Consulta Relacional GraphQL
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 m-0">
            Usuarios y Libros Prestados
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm m-0 mt-1">
            Revisa cada usuario registrado junto con los libros solicitados en
            préstamo, su ISBN y las fechas de préstamo y devolución.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!simularError && (
            <Boton
              variant="secondary"
              onClick={() => refetch()}
              disabled={loading}
              data-testid="btn-actualizar-usuarios"
            >
              Actualizar listado
            </Boton>
          )}

          {mostrarControlesPrueba &&
            (simularError ? (
              <Boton
                variant="simulationActive"
                onClick={limpiarSimulacionError}
                data-testid="btn-restaurar-gql-usuarios"
              >
                Restaurar consulta
              </Boton>
            ) : (
              <Boton
                variant="simulation"
                onClick={activarSimulacionError}
                data-testid="btn-simular-error-gql-usuarios"
              >
                Simular error GraphQL
              </Boton>
            ))}
        </div>
      </div>

      <BarraFiltrosUsuarios
        busqueda={busquedaUsuarios}
        onCambioBusqueda={setBusquedaUsuarios}
        estadoSeleccionado={filtroEstadoPrestamo}
        onCambioEstado={setFiltroEstadoPrestamo}
        cantidadFiltrosActivos={cantidadFiltrosActivos}
        onLimpiarFiltros={limpiarFiltrosUsuarios}
        totalUsuarios={usuariosFiltrados.length}
        totalPrestamosVisibles={totalPrestamosVisibles}
      />

      {loading && (
        <EstadoCarga mensaje="Consultando usuarios y préstamos activos desde GraphQL..." />
      )}

      {error && (
        <AlertaError
          mensaje={error.message}
          onReintentar={manejarReintento}
          disabledReintento={loading}
        />
      )}

      {!loading && !error && (
        <ListaUsuariosPrestamos
          usuarios={usuariosFiltrados}
          onLimpiarFiltros={limpiarFiltrosUsuarios}
          construirRuta={construirRuta}
        />
      )}
    </section>
  );
}
