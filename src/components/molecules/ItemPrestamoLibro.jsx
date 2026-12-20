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
      className="py-4 first:pt-0 last:pb-0 flex flex-col gap-2.5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            to={rutaLibro}
            data-testid="prestamo-libro-titulo"
            className="font-serif text-base sm:text-lg font-semibold text-[#2C221E] hover:text-[#9A4D30] hover:underline no-underline"
          >
            {libro.titulo}
          </Link>
          <p
            data-testid="prestamo-libro-autor"
            className="text-xs sm:text-sm text-[#7A685E] m-0 mt-0.5"
          >
            {libro.autor}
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

      <dl className="flex flex-wrap gap-x-6 gap-y-1.5 m-0 text-sm text-[#4A3B34]">
        <div className="flex items-baseline gap-1.5">
          <dt className="font-medium text-[#5C4B42]">ISBN:</dt>
          <dd
            data-testid="prestamo-libro-isbn"
            className="m-0 font-mono font-semibold text-[#1F1714]"
          >
            {libro.isbn}
          </dd>
        </div>

        <div className="flex items-baseline gap-1.5">
          <dt className="font-medium text-[#5C4B42]">Préstamo:</dt>
          <dd
            data-testid="prestamo-fecha-inicio"
            className="m-0 font-semibold text-[#1F1714]"
          >
            {formatearFecha(fechaPrestamo)}
          </dd>
        </div>

        <div className="flex items-baseline gap-1.5">
          <dt className="font-medium text-[#5C4B42]">Devolución:</dt>
          <dd
            data-testid="prestamo-fecha-devolucion"
            className="m-0 font-semibold text-[#1F1714]"
          >
            {formatearFecha(fechaDevolucion)}
          </dd>
        </div>
      </dl>
    </li>
  );
}
