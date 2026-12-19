import { useEffect, useMemo, useState } from 'react';
import Boton from '../components/atoms/Boton';
import AlertaError from '../components/molecules/AlertaError';
import BarraFiltrosLibros from '../components/molecules/BarraFiltrosLibros';
import EstadoCarga from '../components/molecules/EstadoCarga';
import GrillaLibros from '../components/organisms/GrillaLibros';
import {
  GENEROS_LITERARIOS,
  MAX_LIBROS_POR_GENERO,
  OPCION_TODOS,
} from '../constants/biblioteca';
import { useModoDebug } from '../hooks/useModoDebug';
import { obtenerLibros } from '../services/bibliotecaService';
import {
  selectCantidadFiltrosLibrosActivos,
  useBibliotecaStore,
} from '../store/useBibliotecaStore';
import { coincideAlgunCampo, normalizarTexto } from '../utils/texto';

// ---------------------------------------------------------------------------
// Página: Catálogo de Libros y Disponibilidad por Género (REST).
// Consulta GET /api/libros?genero=... con AbortController para evitar carreras,
// respeta un máximo de 10 libros por género y comparte los filtros activos y la
// lista de consulta rápida a través del estado global Zustand + localStorage.
// ---------------------------------------------------------------------------

export default function CatalogoLibros() {
  const { mostrarControlesPrueba, construirRuta } = useModoDebug();

  const generoSeleccionado = useBibliotecaStore(
    (state) => state.generoSeleccionado
  );
  const busquedaLibros = useBibliotecaStore((state) => state.busquedaLibros);
  const soloDisponibles = useBibliotecaStore((state) => state.soloDisponibles);
  const ordenLibros = useBibliotecaStore((state) => state.ordenLibros);
  const librosConsultaRapida = useBibliotecaStore(
    (state) => state.librosConsultaRapida
  );
  const cantidadFiltrosActivos = useBibliotecaStore(
    selectCantidadFiltrosLibrosActivos
  );

  const setGeneroSeleccionado = useBibliotecaStore(
    (state) => state.setGeneroSeleccionado
  );
  const setBusquedaLibros = useBibliotecaStore(
    (state) => state.setBusquedaLibros
  );
  const setSoloDisponibles = useBibliotecaStore(
    (state) => state.setSoloDisponibles
  );
  const setOrdenLibros = useBibliotecaStore((state) => state.setOrdenLibros);
  const limpiarFiltrosLibros = useBibliotecaStore(
    (state) => state.limpiarFiltrosLibros
  );
  const alternarConsultaRapida = useBibliotecaStore(
    (state) => state.alternarConsultaRapida
  );

  // Vincula la simulación de error al género vigente: si el género cambia desde
  // cualquier componente (ej. Restablecer sesión en BarraLateral), el error se
  // descarta automáticamente y se realiza una consulta limpia.
  const [simulacionError, setSimulacionError] = useState(null);
  const [intento, setIntento] = useState(0);

  const tipoErrorActivo =
    simulacionError && simulacionError.genero === generoSeleccionado
      ? simulacionError.tipoError
      : '';
  const claveSolicitud = `${generoSeleccionado}|${tipoErrorActivo}|${intento}`;

  const [estadoSolicitud, setEstadoSolicitud] = useState({
    claveResuelta: '',
    datos: {
      libros: [],
      totalEnGenero: 0,
      limitePorGenero: MAX_LIBROS_POR_GENERO,
      limiteAplicado: false,
      generoAplicado: generoSeleccionado,
      generosDisponibles: [...GENEROS_LITERARIOS],
    },
    error: '',
    codigoError: null,
  });

  useEffect(() => {
    const controlador = new AbortController();

    obtenerLibros({
      genero: generoSeleccionado,
      tipoError: tipoErrorActivo,
      signal: controlador.signal,
    })
      .then((datos) => {
        setEstadoSolicitud({
          claveResuelta: claveSolicitud,
          datos,
          error: '',
          codigoError: null,
        });
      })
      .catch((err) => {
        if (err?.name === 'AbortError') {
          return;
        }
        setEstadoSolicitud((prev) => ({
          ...prev,
          claveResuelta: claveSolicitud,
          error: err.message,
          codigoError: err.status || 500,
        }));
      });

    return () => {
      controlador.abort();
    };
  }, [generoSeleccionado, tipoErrorActivo, claveSolicitud]);

  const cargando = estadoSolicitud.claveResuelta !== claveSolicitud;
  const respuestaCatalogo = estadoSolicitud.datos;
  const error = cargando ? '' : estadoSolicitud.error;
  const codigoError = cargando ? null : estadoSolicitud.codigoError;

  const solicitarCatalogo = (tipoError = '') => {
    setSimulacionError(
      tipoError ? { genero: generoSeleccionado, tipoError } : null
    );
    setIntento((prev) => prev + 1);
  };

  const manejarSeleccionGenero = (nuevoGenero) => {
    if (nuevoGenero === generoSeleccionado && !error) {
      return;
    }
    setSimulacionError(null);
    if (nuevoGenero === generoSeleccionado) {
      setIntento((prev) => prev + 1);
      return;
    }
    setGeneroSeleccionado(nuevoGenero);
  };

  const manejarLimpiarFiltros = () => {
    setSimulacionError(null);
    if (generoSeleccionado === OPCION_TODOS && error) {
      setIntento((prev) => prev + 1);
    }
    limpiarFiltrosLibros();
  };

  const idsConsultaRapida = useMemo(
    () => new Set(librosConsultaRapida.map((item) => item.id)),
    [librosConsultaRapida]
  );

  // Filtra de forma segura ante valores nulos y ordena sin mutar el arreglo origen
  const librosVisibles = useMemo(() => {
    const termino = normalizarTexto(busquedaLibros);
    const filtrados = respuestaCatalogo.libros.filter((libro) => {
      if (soloDisponibles && libro.copiasDisponibles <= 0) {
        return false;
      }
      return coincideAlgunCampo(
        [libro.titulo, libro.autor, libro.isbn, libro.genero, libro.editorial],
        termino
      );
    });

    const compararTitulos = (a, b) =>
      (a.titulo || '').localeCompare(b.titulo || '', 'es');

    if (ordenLibros === 'disponibles') {
      return filtrados.toSorted(
        (a, b) =>
          b.copiasDisponibles - a.copiasDisponibles || compararTitulos(a, b)
      );
    }

    if (ordenLibros === 'prestadas') {
      return filtrados.toSorted(
        (a, b) => b.copiasPrestadas - a.copiasPrestadas || compararTitulos(a, b)
      );
    }

    return filtrados.toSorted(compararTitulos);
  }, [respuestaCatalogo.libros, busquedaLibros, soloDisponibles, ordenLibros]);

  const generosDisponibles =
    respuestaCatalogo.generosDisponibles?.length > 0
      ? respuestaCatalogo.generosDisponibles
      : GENEROS_LITERARIOS;

  return (
    <section className="flex flex-col gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-indigo-50 border border-indigo-200 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2">
            Catálogo REST
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 m-0">
            Catálogo de Libros por Género
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm m-0 mt-1">
            Visualiza hasta {MAX_LIBROS_POR_GENERO} libros por género con sus
            copias prestadas, disponibles y usuarios prestatarios actuales.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Boton
            variant="secondary"
            onClick={() => solicitarCatalogo()}
            disabled={cargando}
            data-testid="btn-actualizar-libros"
          >
            Actualizar catálogo
          </Boton>

          {mostrarControlesPrueba && (
            <>
              <Boton
                variant="simulation"
                onClick={() => solicitarCatalogo('404')}
                disabled={cargando}
                data-testid="btn-simular-404"
              >
                Simular 404
              </Boton>
              <Boton
                variant="simulation"
                onClick={() => solicitarCatalogo('500')}
                disabled={cargando}
                data-testid="btn-simular-500"
              >
                Simular 500
              </Boton>
            </>
          )}
        </div>
      </div>

      <BarraFiltrosLibros
        busqueda={busquedaLibros}
        onCambioBusqueda={setBusquedaLibros}
        generos={generosDisponibles}
        generoSeleccionado={generoSeleccionado}
        onSeleccionarGenero={manejarSeleccionGenero}
        ordenLibros={ordenLibros}
        onCambioOrden={setOrdenLibros}
        soloDisponibles={soloDisponibles}
        onCambioSoloDisponibles={setSoloDisponibles}
        cantidadFiltrosActivos={cantidadFiltrosActivos}
        onLimpiarFiltros={manejarLimpiarFiltros}
        totalResultados={librosVisibles.length}
      />

      {cargando && (
        <EstadoCarga mensaje="Consultando catálogo de libros y disponibilidad..." />
      )}

      {error && (
        <AlertaError
          mensaje={error}
          codigo={codigoError}
          onReintentar={codigoError !== 404 ? () => solicitarCatalogo() : null}
          onRestablecer={codigoError === 404 ? () => solicitarCatalogo() : null}
          disabledReintento={cargando}
        />
      )}

      {!cargando &&
        error &&
        codigoError !== 404 &&
        respuestaCatalogo.libros.length > 0 && (
          <div
            role="note"
            className="rounded-xl border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-950"
          >
            Mostrando el último catálogo consultado en memoria mientras se
            restablece el servicio.
          </div>
        )}

      {!cargando && codigoError !== 404 && (
        <GrillaLibros
          libros={librosVisibles}
          limiteAplicado={respuestaCatalogo.limiteAplicado}
          limitePorGenero={respuestaCatalogo.limitePorGenero}
          totalEnGenero={respuestaCatalogo.totalEnGenero}
          generoAplicado={respuestaCatalogo.generoAplicado}
          idsConsultaRapida={idsConsultaRapida}
          onAlternarConsultaRapida={alternarConsultaRapida}
          onLimpiarFiltros={manejarLimpiarFiltros}
          construirRuta={construirRuta}
        />
      )}
    </section>
  );
}
