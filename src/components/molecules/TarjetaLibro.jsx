import { Link } from 'react-router';
import { COLORES_PORTADA_GENERO } from '../../constants/biblioteca';
import { formatearFecha } from '../../utils/fechas';
import Insignia from '../atoms/Insignia';
import IndicadorCopias from './IndicadorCopias';

// ---------------------------------------------------------------------------
// Molécula: Tarjeta de libro del catálogo (REST).
// Muestra los datos clave del ejemplar (título, autor, ISBN, género), copias prestadas
// y disponibles, usuarios que mantienen copias actualmente prestadas y acceso
// a la ficha detallada GraphQL y a la lista global de consulta rápida.
// ---------------------------------------------------------------------------

export default function TarjetaLibro({
  libro,
  enConsultaRapida = false,
  onAlternarConsultaRapida = null,
  construirRuta = (ruta) => ruta,
}) {
  const gradiente =
    COLORES_PORTADA_GENERO[libro.genero] || COLORES_PORTADA_GENERO.Ficción;
  const prestatarios = libro.usuariosPrestamoActual || [];

  return (
    <article
      data-testid="libro-card"
      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div
        className={`bg-gradient-to-r ${gradiente} px-5 py-4 text-white flex flex-col gap-2`}
      >
        <div className="flex items-center justify-between gap-2">
          <Insignia
            texto={libro.genero}
            tipo={libro.genero}
            data-testid="libro-genero"
          />

          {onAlternarConsultaRapida && (
            <button
              type="button"
              aria-pressed={enConsultaRapida}
              onClick={() => onAlternarConsultaRapida(libro)}
              data-testid={`btn-consulta-rapida-${libro.id}`}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                enConsultaRapida
                  ? 'border-amber-300 bg-amber-400 text-indigo-950'
                  : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {enConsultaRapida ? 'En consulta rápida' : 'Guardar consulta'}
            </button>
          )}
        </div>

        <h2
          data-testid="libro-titulo"
          className="text-lg font-extrabold leading-snug text-white m-0"
        >
          {libro.titulo}
        </h2>

        <p
          data-testid="libro-autor"
          className="text-xs sm:text-sm text-slate-200 m-0"
        >
          {libro.autor} · {libro.anio}
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <dl className="grid grid-cols-1 gap-1.5 text-xs text-slate-600 m-0">
          <div className="flex items-center justify-between gap-2">
            <dt className="font-semibold text-slate-500">ISBN:</dt>
            <dd
              data-testid="libro-isbn"
              className="m-0 font-mono font-bold text-slate-800"
            >
              {libro.isbn}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="font-semibold text-slate-500">Editorial:</dt>
            <dd className="m-0 font-semibold text-slate-700">
              {libro.editorial}
            </dd>
          </div>
        </dl>

        <IndicadorCopias
          copiasTotales={libro.copiasTotales}
          copiasDisponibles={libro.copiasDisponibles}
          copiasPrestadas={libro.copiasPrestadas}
        />

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 m-0 mb-2">
            Usuarios con copias prestadas ({prestatarios.length})
          </h3>

          {prestatarios.length > 0 ? (
            <ul className="list-none p-0 m-0 flex flex-col gap-2">
              {prestatarios.map((prestatario) => (
                <li
                  key={prestatario.prestamoId}
                  data-testid="libro-prestatario"
                  className="flex flex-col gap-0.5 rounded-lg bg-slate-50 border border-slate-100 px-2.5 py-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={construirRuta(`/usuarios/${prestatario.usuarioId}`)}
                      className="font-bold text-indigo-800 hover:text-indigo-600 hover:underline no-underline"
                    >
                      {prestatario.nombreUsuario}
                    </Link>
                    <Insignia
                      texto={prestatario.estado}
                      tipo={prestatario.estado}
                    />
                  </div>
                  <span className="text-[11px] text-slate-500">
                    Devolución: {formatearFecha(prestatario.fechaDevolucion)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p
              data-testid="libro-sin-prestamos"
              className="text-xs italic text-slate-500 m-0"
            >
              Sin copias prestadas actualmente.
            </p>
          )}
        </div>

        <div className="mt-auto pt-2">
          <Link
            to={construirRuta(`/libros/${libro.id}`)}
            data-testid="ver-detalle-libro"
            className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-700 hover:bg-indigo-800 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Ver ficha detallada
          </Link>
        </div>
      </div>
    </article>
  );
}
