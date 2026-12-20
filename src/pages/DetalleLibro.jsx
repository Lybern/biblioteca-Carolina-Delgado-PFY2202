import { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { Link, useParams } from 'react-router';
import Boton from '../components/atoms/Boton';
import EnlaceBoton from '../components/atoms/EnlaceBoton';
import Insignia from '../components/atoms/Insignia';
import AlertaError from '../components/molecules/AlertaError';
import BotonConsultaRapida from '../components/molecules/BotonConsultaRapida';
import ControlesErrorGraphql from '../components/molecules/ControlesErrorGraphql';
import EstadoCarga from '../components/molecules/EstadoCarga';
import EstadoVacio from '../components/molecules/EstadoVacio';
import IndicadorCopias from '../components/molecules/IndicadorCopias';
import { COLORES_PORTADA_GENERO } from '../constants/biblioteca';
import { OBTENER_DETALLE_LIBRO } from '../graphql/operaciones';
import { useSimulacionErrorGraphql } from '../hooks/useSimulacionErrorGraphql';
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
      <div className="overflow-hidden rounded-2xl border border-[#E6DDD1] bg-white shadow-sm">
        <div
          className={`bg-gradient-to-br ${gradiente} p-6 sm:p-8 text-[#FAF7F2] flex flex-col gap-3 border-l-[6px] border-black/25`}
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

            <BotonConsultaRapida
              enConsultaRapida={enConsultaRapida}
              onClick={() => alternarConsultaRapida(libro)}
              textoActivo="Guardado en consulta rápida"
              textoInactivo="Guardar en consulta rápida"
              className="px-3 py-1.5"
              data-testid="btn-detalle-consulta-rapida"
            />
          </div>

          <h2
            data-testid="detalle-libro-titulo"
            className="font-serif text-2xl sm:text-4xl font-semibold m-0 text-[#FAF7F2]"
          >
            {libro.titulo}
          </h2>
          <p
            data-testid="detalle-libro-autor"
            className="text-sm sm:text-base text-[#E8DDD0] m-0"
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
        className="rounded-2xl border border-[#E6DDD1] bg-white p-6 shadow-sm flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F1EAE0]">
          <div>
            <h3
              id="titulo-prestatarios-libro"
              className="font-serif text-xl font-semibold text-[#2C221E] m-0"
            >
              Usuarios con copias actualmente prestadas ({prestatarios.length})
            </h3>
            <p className="text-xs sm:text-sm text-[#7A685E] m-0 mt-0.5">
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
                className="rounded-xl border border-[#EFE7DC] bg-[#FAF7F2] p-4 flex flex-col gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={construirRuta(`/usuarios/${prestatario.usuarioId}`)}
                      className="font-serif text-base font-semibold text-[#2C221E] hover:text-[#9A4D30] hover:underline no-underline"
                    >
                      {prestatario.nombreUsuario}
                    </Link>
                    <p className="text-xs text-[#7A685E] m-0">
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
                    className="rounded-lg bg-white border border-[#E6DDD1] px-3 py-1.5 text-xs font-medium text-[#3B2E28] m-0"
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
  const {
    simularError,
    mostrarControlesPrueba,
    construirRuta,
    activarSimulacionError,
    limpiarSimulacionError,
    crearManejadorReintento,
  } = useSimulacionErrorGraphql();

  const { data, loading, error, refetch } = useQuery(OBTENER_DETALLE_LIBRO, {
    variables: { id, simularError },
    notifyOnNetworkStatusChange: true,
  });

  const libro = data?.libro;
  const manejarReintento = crearManejadorReintento(refetch);

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-2 border-b border-[#E6DDD1]">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#9A4D30] mb-1">
            Ficha Técnica GraphQL
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E] m-0">
            Detalle del Libro y Copias Prestadas
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <EnlaceBoton
            to={construirRuta('/libros')}
            variant="secondary"
            data-testid="btn-volver-libros"
          >
            Volver al catálogo
          </EnlaceBoton>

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

          <ControlesErrorGraphql
            mostrar={mostrarControlesPrueba}
            simularError={simularError}
            onSimular={activarSimulacionError}
            onRestaurar={limpiarSimulacionError}
            testIdSimular="btn-simular-error-gql-libro"
            testIdRestaurar="btn-restaurar-gql-libro"
          />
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
        <EstadoVacio
          tono="alerta"
          testId="libro-no-encontrado"
          titulo={`Libro “${id}” no registrado en el catálogo`}
          mensaje="No encontramos un ejemplar asociado al identificador indicado. Selecciona un título disponible desde el catálogo general."
          rutaAccion={construirRuta('/libros')}
          textoRutaAccion="Ir al catálogo de libros"
        />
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
