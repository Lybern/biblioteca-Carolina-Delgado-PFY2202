import { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { useParams } from 'react-router';
import Boton from '../components/atoms/Boton';
import EnlaceBoton from '../components/atoms/EnlaceBoton';
import Insignia from '../components/atoms/Insignia';
import AlertaError from '../components/molecules/AlertaError';
import ControlesErrorGraphql from '../components/molecules/ControlesErrorGraphql';
import EstadoCarga from '../components/molecules/EstadoCarga';
import EstadoVacio from '../components/molecules/EstadoVacio';
import ItemPrestamoLibro from '../components/molecules/ItemPrestamoLibro';
import { OPCION_TODOS } from '../constants/biblioteca';
import { OBTENER_DETALLE_USUARIO } from '../graphql/operaciones';
import { useSimulacionErrorGraphql } from '../hooks/useSimulacionErrorGraphql';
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
      <div className="rounded-2xl border border-[#E6DDD1] bg-white p-6 shadow-sm flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                data-testid="detalle-usuario-nombre"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E] m-0"
              >
                {usuario.nombre}
              </h2>
              <Insignia texto={usuario.codigoSocio} tipo="Neutral" />
            </div>
            <p className="text-sm text-[#7A685E] m-0 mt-1">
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
        className="rounded-2xl border border-[#E6DDD1] bg-white p-6 shadow-sm flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F1EAE0]">
          <h3
            id="titulo-prestamos-usuario"
            className="font-serif text-xl font-semibold text-[#2C221E] m-0"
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
                  className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                    estadoLocal === estado
                      ? 'border-[#2C221E] bg-[#2C221E] text-[#FAF7F2]'
                      : 'border-[#DDD1C4] bg-[#FAF7F2] text-[#4A3B34] hover:bg-[#F3ECE3]'
                  }`}
                >
                  {estado}
                </button>
              ))}
            </div>
          )}
        </div>

        {prestamosVisibles.length > 0 ? (
          <ul className="list-none p-0 m-0 divide-y divide-[#F1EAE0]">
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
  const {
    simularError,
    mostrarControlesPrueba,
    construirRuta,
    activarSimulacionError,
    limpiarSimulacionError,
    crearManejadorReintento,
  } = useSimulacionErrorGraphql();

  const { data, loading, error, refetch } = useQuery(OBTENER_DETALLE_USUARIO, {
    variables: { id, simularError },
    notifyOnNetworkStatusChange: true,
  });

  const usuario = data?.usuario;
  const manejarReintento = crearManejadorReintento(refetch);

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-2 border-b border-[#E6DDD1]">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#9A4D30] mb-1">
            Ficha de Socio GraphQL
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E] m-0">
            Detalle de Usuario y Préstamos
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <EnlaceBoton
            to={construirRuta('/usuarios')}
            variant="secondary"
            data-testid="btn-volver-usuarios"
          >
            Volver a usuarios
          </EnlaceBoton>

          {!simularError && (
            <Boton
              variant="secondary"
              onClick={() => refetch()}
              disabled={loading}
              data-testid="btn-actualizar-detalle-usuario"
            >
              Actualizar ficha
            </Boton>
          )}

          <ControlesErrorGraphql
            mostrar={mostrarControlesPrueba}
            simularError={simularError}
            onSimular={activarSimulacionError}
            onRestaurar={limpiarSimulacionError}
            testIdSimular="btn-simular-error-gql-usuario"
            testIdRestaurar="btn-restaurar-gql-usuario"
          />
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
        <EstadoVacio
          tono="alerta"
          testId="usuario-no-encontrado"
          titulo={`Usuario “${id}” no registrado en la biblioteca`}
          mensaje="No encontramos un socio con el identificador indicado. Regresa al listado general de usuarios y préstamos."
          rutaAccion={construirRuta('/usuarios')}
          textoRutaAccion="Ir a usuarios y préstamos"
        />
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
