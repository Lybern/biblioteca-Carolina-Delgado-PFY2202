import { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { Link, useParams, useSearchParams } from 'react-router';
import Boton from '../components/atoms/Boton';
import Insignia from '../components/atoms/Insignia';
import AlertaError from '../components/molecules/AlertaError';
import EstadoCarga from '../components/molecules/EstadoCarga';
import ItemPrestamoLibro from '../components/molecules/ItemPrestamoLibro';
import { OPCION_TODOS } from '../constants/biblioteca';
import { OBTENER_DETALLE_USUARIO } from '../graphql/operaciones';
import { useModoDebug } from '../hooks/useModoDebug';
import { formatearFecha } from '../utils/fechas';

// ---------------------------------------------------------------------------
// Subcomponente montado con `key={usuario.id}` para reiniciar cualquier filtro
// local de estado de préstamo cuando se cambia de usuario en la ruta.
// ---------------------------------------------------------------------------

function ContenidoDetalleUsuario({ usuario, construirRuta }) {
  const [estadoLocal, setEstadoLocal] = useState(OPCION_TODOS);
  const prestamos = usuario.prestamos || [];

  const estadosPresentes = Array.from(new Set(prestamos.map((p) => p.estado)));
  const prestamosVisibles =
    estadoLocal === OPCION_TODOS
      ? prestamos
      : prestamos.filter((p) => p.estado === estadoLocal);

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                data-testid="detalle-usuario-nombre"
                className="text-2xl font-black text-slate-900 m-0"
              >
                {usuario.nombre}
              </h2>
              <Insignia texto={usuario.codigoSocio} tipo="Neutral" />
            </div>
            <p className="text-sm text-slate-600 m-0 mt-1">
              {usuario.correo} · {usuario.telefono}
            </p>
          </div>

          <Insignia
            texto={
              prestamos.length === 1
                ? '1 préstamo activo'
                : `${prestamos.length} préstamos activos`
            }
            tipo={prestamos.length > 0 ? 'Disponible' : 'Neutral'}
          />
        </div>

        <p className="text-xs text-slate-500 m-0 pt-3 border-t border-slate-100">
          Socio registrado desde el{' '}
          <strong className="text-slate-700">
            {formatearFecha(usuario.fechaRegistro)}
          </strong>
        </p>
      </div>

      <section
        aria-labelledby="titulo-prestamos-usuario"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3
            id="titulo-prestamos-usuario"
            className="text-lg font-extrabold text-slate-900 m-0"
          >
            Libros solicitados en préstamo ({prestamosVisibles.length})
          </h3>

          {estadosPresentes.length > 1 && (
            <div
              role="group"
              aria-label="Filtrar préstamos del usuario por estado"
              className="flex flex-wrap gap-1.5"
            >
              {[OPCION_TODOS, ...estadosPresentes].map((estado) => (
                <button
                  key={estado}
                  type="button"
                  aria-pressed={estadoLocal === estado}
                  onClick={() => setEstadoLocal(estado)}
                  data-testid={`filtro-local-estado-${estado}`}
                  className={`rounded-full px-3 py-1 text-xs font-bold border transition-colors ${
                    estadoLocal === estado
                      ? 'border-indigo-700 bg-indigo-700 text-white'
                      : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-indigo-50'
                  }`}
                >
                  {estado}
                </button>
              ))}
            </div>
          )}
        </div>

        {prestamosVisibles.length > 0 ? (
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            {prestamosVisibles.map((prestamo) => (
              <ItemPrestamoLibro
                key={prestamo.id}
                prestamo={prestamo}
                construirRuta={construirRuta}
              />
            ))}
          </ul>
        ) : (
          <p
            data-testid="detalle-usuario-sin-prestamos"
            className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm italic text-slate-500 m-0"
          >
            Este usuario no mantiene préstamos activos en esta categoría.
          </p>
        )}
      </section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Página: Ficha Detallada de Usuario y Préstamos (GraphQL — Apollo Client).
// ---------------------------------------------------------------------------

export default function DetalleUsuario() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const simularError = searchParams.get('error') === 'graphql';
  const { modoDebug, mostrarControlesPrueba, construirRuta } =
    useModoDebug(simularError);

  const { data, loading, error, refetch } = useQuery(OBTENER_DETALLE_USUARIO, {
    variables: { id, simularError },
    notifyOnNetworkStatusChange: true,
  });

  const usuario = data?.usuario;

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
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-teal-800 mb-1.5">
            Ficha de Socio GraphQL
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 m-0">
            Detalle de Usuario y Préstamos
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={construirRuta('/usuarios')}
            data-testid="btn-volver-usuarios"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 no-underline"
          >
            Volver a usuarios
          </Link>

          {mostrarControlesPrueba &&
            (simularError ? (
              <Boton
                variant="simulationActive"
                onClick={limpiarSimulacionError}
                data-testid="btn-restaurar-gql-usuario"
              >
                Restaurar consulta
              </Boton>
            ) : (
              <Boton
                variant="simulation"
                onClick={activarSimulacionError}
                data-testid="btn-simular-error-gql-usuario"
              >
                Simular error GraphQL
              </Boton>
            ))}
        </div>
      </div>

      {loading && (
        <EstadoCarga
          mensaje={`Consultando ficha y préstamos del usuario "${id}"...`}
        />
      )}

      {error && (
        <AlertaError
          mensaje={error.message}
          onReintentar={manejarReintento}
          disabledReintento={loading}
          rutaVolver={construirRuta('/usuarios')}
          textoVolver="Volver a usuarios"
        />
      )}

      {!loading && !error && !usuario && (
        <div
          role="alert"
          data-testid="usuario-no-encontrado"
          className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-sm text-amber-950 shadow-sm"
        >
          <h2 className="text-base font-extrabold m-0 mb-1">
            Usuario &ldquo;{id}&rdquo; no registrado en la biblioteca
          </h2>
          <p className="m-0 mb-4 text-amber-900">
            No encontramos un socio con el identificador indicado. Regresa al
            listado general de usuarios y préstamos.
          </p>
          <Link
            to={construirRuta('/usuarios')}
            className="inline-flex items-center justify-center rounded-lg border border-amber-300 bg-white hover:bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-950 no-underline"
          >
            Ir a usuarios y préstamos
          </Link>
        </div>
      )}

      {!loading && !error && usuario && (
        <ContenidoDetalleUsuario
          key={usuario.id}
          usuario={usuario}
          construirRuta={construirRuta}
        />
      )}
    </section>
  );
}
