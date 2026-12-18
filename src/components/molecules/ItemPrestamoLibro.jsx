import { Link } from 'react-router';
import { formatearFecha } from '../../utils/fechas';
import Insignia from '../atoms/Insignia';

// ---------------------------------------------------------------------------
// Molécula: Detalle de un libro prestado a un usuario.
// Muestra título, autor, ISBN, género y fechas exactas de préstamo/devolución.
// ---------------------------------------------------------------------------

export default function ItemPrestamoLibro({ prestamo, construirRuta }) {
  const { libro, fechaPrestamo, fechaDevolucion, estado } = prestamo;
  const rutaLibro = construirRuta
    ? construirRuta(`/libros/${libro.id}`)
    : `/libros/${libro.id}`;

  return (
    <li
      data-testid="item-prestamo-libro"
      className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            to={rutaLibro}
            data-testid="prestamo-libro-titulo"
            className="text-sm sm:text-base font-extrabold text-indigo-900 hover:text-indigo-700 hover:underline no-underline"
          >
            {libro.titulo}
          </Link>
          <p
            data-testid="prestamo-libro-autor"
            className="text-xs sm:text-sm text-slate-600 m-0 mt-0.5"
          >
            Autor: <span className="font-semibold text-slate-800">{libro.autor}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Insignia texto={libro.genero} tipo={libro.genero} />
          <Insignia
            texto={estado}
            tipo={estado}
            data-testid="prestamo-estado"
          />
        </div>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2 m-0 text-xs">
        <div className="rounded-lg bg-white border border-slate-200 px-3 py-2">
          <dt className="text-slate-500 font-medium">ISBN</dt>
          <dd
            data-testid="prestamo-libro-isbn"
            className="m-0 mt-0.5 font-mono font-bold text-slate-800"
          >
            {libro.isbn}
          </dd>
        </div>

        <div className="rounded-lg bg-white border border-slate-200 px-3 py-2">
          <dt className="text-slate-500 font-medium">Fecha de préstamo</dt>
          <dd
            data-testid="prestamo-fecha-inicio"
            className="m-0 mt-0.5 font-bold text-slate-800"
          >
            {formatearFecha(fechaPrestamo)}
          </dd>
        </div>

        <div className="rounded-lg bg-white border border-slate-200 px-3 py-2">
          <dt className="text-slate-500 font-medium">Fecha de devolución</dt>
          <dd
            data-testid="prestamo-fecha-devolucion"
            className="m-0 mt-0.5 font-bold text-slate-800"
          >
            {formatearFecha(fechaDevolucion)}
          </dd>
        </div>
      </dl>
    </li>
  );
}
