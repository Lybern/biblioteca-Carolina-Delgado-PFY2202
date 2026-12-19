import { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { Link, useParams, useSearchParams } from 'react-router';
import Boton from '../components/atoms/Boton';
import Insignia from '../components/atoms/Insignia';
import AlertaError from '../components/molecules/AlertaError';
import EstadoCarga from '../components/molecules/EstadoCarga';
import IndicadorCopias from '../components/molecules/IndicadorCopias';
import { COLORES_PORTADA_GENERO } from '../constants/biblioteca';
import { OBTENER_DETALLE_LIBRO } from '../graphql/operaciones';
import { useModoDebug } from '../hooks/useModoDebug';
import { useBibliotecaStore } from '../store/useBibliotecaStore';
import { formatearFecha } from '../utils/fechas';

// ---------------------------------------------------------------------------
// Subcomponente montado con `key={id}` para garantizar que cualquier estado
// local (como mostrar correos de contacto de prestatarios) se reinicie
// automáticamente al cambiar el identificador del libro en la ruta.
// ---------------------------------------------------------------------------

function ContenidoDetalleLibro({ libro, construirRuta }) {
  const [mostrarContacto, setMostrarContacto] = useState(false);

  const enConsultaRapida = useBibliotecaStore((state) =>
    state.librosConsultaRapida.some((item) => item.id === libro.id)
  );
  const alternarConsultaRapida = useBibliotecaStore(
    (state) => state.alternarConsultaRapida
  );

  const gradiente =
    COLORES_PORTADA_GENERO[libro.genero] || COLORES_PORTADA_GENERO.Ficción;
  const prestatarios = libro.usuariosPrestamoActual || [];

  return (
    <div className="flex flex-col gap-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div
          className={`bg-gradient-to-r ${gradiente} p-6 sm:p-8 text-white flex flex-col gap-3`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Insignia texto={libro.genero} tipo={libro.genero} />
              <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-bold text-white">
                Año {libro.anio}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-mono font-bold text-white">
                ISBN {libro.isbn}
              </span>
            </div>

            <button
              type="button"
              aria-pressed={enConsultaRapida}
              onClick={() => alternarConsultaRapida(libro)}
              data-testid="btn-detalle-consulta-rapida"
              className={`rounded-lg px-3 py-1.5 text-xs font-bold border transition-colors ${
                enConsultaRapida
                  ? 'border-amber-300 bg-amber-400 text-indigo-950'
                  : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {enConsultaRapida
                ? 'Guardado en consulta rápida'
                : 'Guardar en consulta rápida'}
            </button>
          </div>

          <h2
            data-testid="detalle-libro-titulo"
            className="text-2xl sm:text-3xl font-black m-0 text-white"
          >
            {libro.titulo}
          </h2>
          <p
            data-testid="detalle-libro-autor"
            className="text-sm sm:text-base text-slate-200 m-0"
          >
            {libro.autor} · Editorial {libro.editorial}
          </p>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 m-0">
              Sinopsis
            </h3>
            <p
              data-testid="detalle-libro-sinopsis"
              className="text-sm sm:text-base text-slate-700 leading-relaxed m-0"
            >
              {libro.sinopsis}
            </p>
          </div>

          <div className="lg:col-span-5">
            <IndicadorCopias
              copiasTotales={libro.copiasTotales}
              copiasDisponibles={libro.copiasDisponibles}
              copiasPrestadas={libro.copiasPrestadas}
            />
          </div>
        </div>
      </div>

      <section
        aria-labelledby="titulo-prestatarios-libro"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3
              id="titulo-prestatarios-libro"
              className="text-lg font-extrabold text-slate-900 m-0"
            >
              Usuarios con copias actualmente prestadas ({prestatarios.length})
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 m-0 mt-0.5">
              Información sincronizada con el registro general de préstamos.
            </p>
          </div>

          {prestatarios.length > 0 && (
            <Boton
              variant="secondary"
              aria-pressed={mostrarContacto}
              onClick={() => setMostrarContacto((prev) => !prev)}
              data-testid="btn-toggle-contacto"
            >
              {mostrarContacto
                ? 'Ocultar correos de contacto'
                : 'Mostrar correos de contacto'}
            </Boton>
          )}
        </div>

        {prestatarios.length > 0 ? (
          <ul className="list-none p-0 m-0 grid grid-cols-1 md:grid-cols-2 gap-4">
            {prestatarios.map((prestatario) => (
              <li
                key={prestatario.prestamoId}
                data-testid="detalle-prestatario-card"
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={construirRuta(`/usuarios/${prestatario.usuarioId}`)}
                      className="text-sm sm:text-base font-extrabold text-indigo-900 hover:underline no-underline"
                    >
                      {prestatario.nombreUsuario}
                    </Link>
                    <p className="text-xs text-slate-500 m-0">
                      Socio {prestatario.codigoSocio}
                    </p>
                  </div>
                  <Insignia
                    texto={prestatario.estado}
                    tipo={prestatario.estado}
                  />
                </div>

                {mostrarContacto && (
                  <p
                    data-testid="contacto-prestatario"
                    className="rounded-lg bg-indigo-50 border border-indigo-100 px-3 py-1.5 text-xs font-medium text-indigo-950 m-0"
                  >
                    Correo: {prestatario.correo}
                  </p>
                )}

                <dl className="grid grid-cols-2 gap-2 m-0 text-xs pt-1">
                  <div>
                    <dt className="text-slate-500">Préstamo</dt>
                    <dd className="m-0 font-bold text-slate-800">
                      {formatearFecha(prestatario.fechaPrestamo)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Devolución</dt>
                    <dd className="m-0 font-bold text-slate-800">
                      {formatearFecha(prestatario.fechaDevolucion)}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        ) : (
          <p
            data-testid="detalle-sin-prestatarios"
            className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm italic text-slate-500 m-0"
          >
            Todas las copias de este libro se encuentran disponibles en sala.
          </p>
        )}
      </section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Página: Ficha Detallada de Libro (GraphQL — Apollo Client).
// ---------------------------------------------------------------------------

export default function DetalleLibro() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const simularError = searchParams.get('error') === 'graphql';
  const { modoDebug, mostrarControlesPrueba, construirRuta } =
    useModoDebug(simularError);

  const { data, loading, error, refetch } = useQuery(OBTENER_DETALLE_LIBRO, {
    variables: { id, simularError },
    notifyOnNetworkStatusChange: true,
  });

  const libro = data?.libro;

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
            Ficha Técnica GraphQL
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 m-0">
            Detalle del Libro y Copias Prestadas
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={construirRuta('/libros')}
            data-testid="btn-volver-libros"
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 no-underline"
          >
            Volver al catálogo
          </Link>

          {!simularError && (
            <Boton
              variant="secondary"
              onClick={() => refetch()}
              disabled={loading}
              data-testid="btn-actualizar-detalle-libro"
            >
              Actualizar ficha
            </Boton>
          )}

          {mostrarControlesPrueba &&
            (simularError ? (
              <Boton
                variant="simulationActive"
                onClick={limpiarSimulacionError}
                data-testid="btn-restaurar-gql-libro"
              >
                Restaurar consulta
              </Boton>
            ) : (
              <Boton
                variant="simulation"
                onClick={activarSimulacionError}
                data-testid="btn-simular-error-gql-libro"
              >
                Simular error GraphQL
              </Boton>
            ))}
        </div>
      </div>

      {loading && (
        <EstadoCarga
          mensaje={`Consultando detalles y préstamos del libro "${id}"...`}
        />
      )}

      {error && (
        <AlertaError
          mensaje={error.message}
          onReintentar={manejarReintento}
          disabledReintento={loading}
          rutaVolver={construirRuta('/libros')}
          textoVolver="Volver al catálogo"
        />
      )}

      {!loading && !error && !libro && (
        <div
          role="alert"
          data-testid="libro-no-encontrado"
          className="rounded-2xl border border-amber-300 bg-amber-50 p-6 text-sm text-amber-950 shadow-sm"
        >
          <h2 className="text-base font-extrabold m-0 mb-1">
            Libro &ldquo;{id}&rdquo; no registrado en el catálogo
          </h2>
          <p className="m-0 mb-4 text-amber-900">
            No encontramos un ejemplar asociado al identificador indicado.
            Selecciona un título disponible desde el catálogo general.
          </p>
          <Link
            to={construirRuta('/libros')}
            className="inline-flex items-center justify-center rounded-lg border border-amber-300 bg-white hover:bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-950 no-underline"
          >
            Ir al catálogo de libros
          </Link>
        </div>
      )}

      {!loading && !error && libro && (
        <ContenidoDetalleLibro
          key={libro.id}
          libro={libro}
          construirRuta={construirRuta}
        />
      )}
    </section>
  );
}
