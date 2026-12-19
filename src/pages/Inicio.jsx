import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import Insignia from '../components/atoms/Insignia';
import AlertaError from '../components/molecules/AlertaError';
import EstadoCarga from '../components/molecules/EstadoCarga';
import TarjetaEstadistica from '../components/molecules/TarjetaEstadistica';
import { MAX_LIBROS_POR_GENERO } from '../constants/biblioteca';
import { useModoDebug } from '../hooks/useModoDebug';
import { obtenerResumenBiblioteca } from '../services/bibliotecaService';
import { useBibliotecaStore } from '../store/useBibliotecaStore';

// ---------------------------------------------------------------------------
// Página: Portada y Panel General de la Biblioteca "Lecturas para Todos".
// Entrada directa sin login. Consulta el resumen global vía REST (GET /api/resumen)
// con cancelación mediante AbortController y ofrece accesos rápidos por género
// literario sincronizados con el estado global de Zustand.
// ---------------------------------------------------------------------------

export default function Inicio() {
  const navigate = useNavigate();
  const { construirRuta } = useModoDebug();
  const setGeneroSeleccionado = useBibliotecaStore(
    (state) => state.setGeneroSeleccionado
  );

  const [intento, setIntento] = useState(0);
  const [estadoSolicitud, setEstadoSolicitud] = useState({
    intentoResuelto: -1,
    resumen: null,
    error: '',
    codigoError: null,
  });

  useEffect(() => {
    const controlador = new AbortController();

    obtenerResumenBiblioteca({ signal: controlador.signal })
      .then((datos) => {
        setEstadoSolicitud({
          intentoResuelto: intento,
          resumen: datos,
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
          intentoResuelto: intento,
          error: err.message,
          codigoError: err.status || 500,
        }));
      });

    return () => {
      controlador.abort();
    };
  }, [intento]);

  const cargando = estadoSolicitud.intentoResuelto !== intento;
  const { resumen, error, codigoError } = estadoSolicitud;

  const reintentarResumen = () => {
    setIntento((prev) => prev + 1);
  };

  const abrirGeneroEnCatalogo = (genero) => {
    setGeneroSeleccionado(genero);
    navigate(construirRuta('/libros'));
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 p-6 sm:p-8 text-white shadow-md border border-indigo-800/50">
        <span className="inline-block rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-200 mb-3">
          Portal de Consulta Directa
        </span>

        <h1 className="text-2xl sm:text-4xl font-black tracking-tight m-0 text-white">
          Biblioteca &ldquo;Lecturas para Todos&rdquo;
        </h1>

        <p className="mt-3 max-w-2xl text-sm sm:text-base text-indigo-100 leading-relaxed m-0">
          Consulta en tiempo real la colección filtrada por género literario
          (hasta {MAX_LIBROS_POR_GENERO} títulos por género), verifica la
          disponibilidad exacta de copias y revisa los préstamos vigentes por
          cada usuario sin necesidad de iniciar sesión.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={construirRuta('/libros')}
            data-testid="btn-ir-catalogo"
            className="inline-flex items-center justify-center rounded-xl bg-amber-400 hover:bg-amber-300 px-5 py-3 text-sm font-extrabold text-indigo-950 shadow-sm transition-colors no-underline"
          >
            Explorar catálogo de libros
          </Link>

          <Link
            to={construirRuta('/usuarios')}
            data-testid="btn-ir-usuarios"
            className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-bold text-white transition-colors no-underline"
          >
            Ver usuarios y préstamos
          </Link>
        </div>
      </div>

      {cargando && (
        <EstadoCarga mensaje="Cargando indicadores generales de la biblioteca..." />
      )}

      {!cargando && error && (
        <AlertaError
          mensaje={error}
          codigo={codigoError}
          onReintentar={reintentarResumen}
          disabledReintento={cargando}
        />
      )}

      {!cargando && !error && resumen && (
        <>
          <div
            data-testid="resumen-estadisticas"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
          >
            <TarjetaEstadistica
              etiqueta="Títulos en colección"
              valor={resumen.totalLibros}
              detalle={`Distribuidos en ${resumen.generosDisponibles.length} géneros literarios`}
              tono="indigo"
              testId="kpi-total-libros"
            />
            <TarjetaEstadistica
              etiqueta="Copias disponibles"
              valor={resumen.copiasDisponibles}
              detalle={`De un total de ${resumen.totalCopias} ejemplares físicos`}
              tono="emerald"
              testId="kpi-copias-disponibles"
            />
            <TarjetaEstadistica
              etiqueta="Copias prestadas"
              valor={resumen.copiasPrestadas}
              detalle={`${resumen.totalPrestamosActivos} préstamos registrados actualmente`}
              tono="amber"
              testId="kpi-copias-prestadas"
            />
            <TarjetaEstadistica
              etiqueta="Socios con préstamos"
              valor={`${resumen.usuariosConPrestamosActivos} / ${resumen.totalUsuarios}`}
              detalle="Usuarios con libros actualmente en circulación"
              tono="slate"
              testId="kpi-usuarios-activos"
            />
          </div>

          <section
            aria-labelledby="titulo-generos-inicio"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2
                  id="titulo-generos-inicio"
                  className="text-lg font-extrabold text-slate-900 m-0"
                >
                  Explorar por género literario
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 m-0 mt-0.5">
                  Selecciona un género para filtrar el catálogo (máximo{' '}
                  {resumen.maxLibrosPorGenero} libros mostrados por género).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {resumen.conteoPorGenero.map((item) => (
                <button
                  key={item.genero}
                  type="button"
                  onClick={() => abrirGeneroEnCatalogo(item.genero)}
                  data-testid={`acceso-genero-${item.genero}`}
                  className="text-left rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 p-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Insignia texto={item.genero} tipo={item.genero} />
                    <span className="text-xs font-bold text-slate-600">
                      {item.totalLibros} títulos
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 m-0">
                    <strong className="text-emerald-700">
                      {item.copiasDisponibles} disponibles
                    </strong>{' '}
                    ·{' '}
                    <strong className="text-amber-800">
                      {item.copiasPrestadas} prestadas
                    </strong>
                  </p>
                </button>
              ))}
            </div>
          </section>
        </>
      )}
    </section>
  );
}
