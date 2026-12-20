import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import EnlaceBoton from '../components/atoms/EnlaceBoton';
import AlertaError from '../components/molecules/AlertaError';
import EstadoCarga from '../components/molecules/EstadoCarga';
import TarjetaEstadistica from '../components/molecules/TarjetaEstadistica';
import {
  COLORES_PORTADA_GENERO,
  DESCRIPCION_GENERO,
  MAX_LIBROS_POR_GENERO,
} from '../constants/biblioteca';
import { useConsultaRest } from '../hooks/useConsultaRest';
import { useModoDebug } from '../hooks/useModoDebug';
import { obtenerResumenBiblioteca } from '../services/bibliotecaService';
import { useBibliotecaStore } from '../store/useBibliotecaStore';

// ---------------------------------------------------------------------------
// Página: Portada Editorial de la Biblioteca "Lecturas para Todos".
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

  const consultarResumen = useCallback(
    (signal) => obtenerResumenBiblioteca({ signal }),
    []
  );

  const {
    datos: resumen,
    cargando,
    error,
    codigoError,
    recargar: reintentarResumen,
  } = useConsultaRest(consultarResumen, { clave: 'resumen' });

  const abrirGeneroEnCatalogo = (genero) => {
    setGeneroSeleccionado(genero);
    navigate(construirRuta('/libros'));
  };

  return (
    <section className="flex flex-col gap-10">
      <div className="relative overflow-hidden rounded-3xl bg-[#2C221E] text-[#FAF7F2] min-h-[300px] sm:min-h-[340px] flex items-end shadow-sm">
        <img
          src={`${import.meta.env.BASE_URL}biblioteca-hero.jpg`}
          alt="Interior cálido de la biblioteca Lecturas para Todos con estanterías de madera y libros"
          width="1344"
          height="756"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1F1612]/90 via-[#251A15]/75 to-[#1F1612]/25"
        />

        <div className="relative z-10 p-7 sm:p-11 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6B89C] m-0 mb-2.5">
            Biblioteca comunitaria · Acceso directo
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight leading-tight m-0 text-[#FAF7F2]">
            Biblioteca &ldquo;Lecturas para Todos&rdquo;
          </h1>

          <p className="mt-3.5 text-sm sm:text-base text-[#EFE6DC] leading-relaxed m-0 max-w-xl">
            Explora nuestra colección por género literario (hasta{' '}
            {MAX_LIBROS_POR_GENERO} títulos por género), revisa la
            disponibilidad de ejemplares y consulta los préstamos vigentes.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <EnlaceBoton
              to={construirRuta('/libros')}
              variant="accent"
              data-testid="btn-ir-catalogo"
              className="px-6 py-2.5 text-sm"
            >
              Explorar catálogo
            </EnlaceBoton>

            <EnlaceBoton
              to={construirRuta('/usuarios')}
              variant="heroOutline"
              data-testid="btn-ir-usuarios"
              className="px-6 py-2.5 text-sm"
            >
              Usuarios y préstamos
            </EnlaceBoton>
          </div>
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
            className="rounded-2xl border border-[#E6DDD1] bg-white grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#EFE7DC]"
          >
            <TarjetaEstadistica
              etiqueta="Títulos en colección"
              valor={resumen.totalLibros}
              detalle={`En ${resumen.generosDisponibles.length} géneros literarios`}
              tono="espresso"
              testId="kpi-total-libros"
            />
            <TarjetaEstadistica
              etiqueta="Copias disponibles"
              valor={resumen.copiasDisponibles}
              detalle={`De ${resumen.totalCopias} ejemplares en sala`}
              tono="emerald"
              testId="kpi-copias-disponibles"
            />
            <TarjetaEstadistica
              etiqueta="Copias prestadas"
              valor={resumen.copiasPrestadas}
              detalle={`${resumen.totalPrestamosActivos} préstamos activos`}
              tono="terracota"
              testId="kpi-copias-prestadas"
            />
            <TarjetaEstadistica
              etiqueta="Socios con préstamos"
              valor={`${resumen.usuariosConPrestamosActivos} / ${resumen.totalUsuarios}`}
              detalle="Lectores con ejemplares en préstamo"
              tono="stone"
              testId="kpi-usuarios-activos"
            />
          </div>

          <section aria-labelledby="titulo-generos-inicio">
            <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A4D30] m-0 mb-1">
                  Estanterías temáticas
                </p>
                <h2
                  id="titulo-generos-inicio"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E] m-0"
                >
                  Explorar por género literario
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#7A685E] m-0">
                Máximo {resumen.maxLibrosPorGenero} títulos listados por género
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {resumen.conteoPorGenero.map((item) => {
                const portada =
                  COLORES_PORTADA_GENERO[item.genero] ||
                  COLORES_PORTADA_GENERO.Ficción;
                const descripcion =
                  DESCRIPCION_GENERO[item.genero] ||
                  'Selección curada del catálogo general';

                return (
                  <button
                    key={item.genero}
                    type="button"
                    onClick={() => abrirGeneroEnCatalogo(item.genero)}
                    data-testid={`acceso-genero-${item.genero}`}
                    className="group text-left rounded-2xl border border-[#E6DDD1] bg-white hover:border-[#C7A189] hover:shadow-md p-5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A4D30] flex gap-4 items-start"
                  >
                    <div
                      aria-hidden="true"
                      className={`h-16 w-12 flex-shrink-0 rounded-md rounded-l-sm bg-gradient-to-br ${portada} shadow-sm border-l-4 border-black/25 flex items-end p-1.5`}
                    >
                      <span className="h-0.5 w-full bg-[#F5E6D3]/60 rounded-full" />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-serif text-xl font-semibold text-[#1F1714] group-hover:text-[#7C361D] transition-colors">
                          {item.genero}
                        </span>
                        <span className="text-sm font-semibold text-[#4A3B34] flex-shrink-0">
                          {item.totalLibros} títulos
                        </span>
                      </div>

                      <p className="text-sm text-[#57473E] leading-relaxed m-0">
                        {descripcion}
                      </p>

                      <div className="mt-2 pt-2.5 border-t border-[#E6DDD1] flex items-center justify-between gap-2 text-sm">
                        <span className="text-[#4A3B34]">
                          <strong className="font-bold text-[#1E462A]">
                            {item.copiasDisponibles} disp.
                          </strong>{' '}
                          ·{' '}
                          <strong className="font-bold text-[#7C361D]">
                            {item.copiasPrestadas} prest.
                          </strong>
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-semibold text-[#7C361D] group-hover:translate-x-0.5 transition-transform"
                        >
                          Abrir →
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}
    </section>
  );
}
