import { Link } from 'react-router';
import Insignia from '../atoms/Insignia';
import ItemPrestamoLibro from './ItemPrestamoLibro';

// ---------------------------------------------------------------------------
// Molécula: Ficha de usuario y sus libros solicitados en préstamo (GraphQL).
// ---------------------------------------------------------------------------

export default function TarjetaUsuarioPrestamo({
  usuario,
  construirRuta = (ruta) => ruta,
}) {
  const prestamos = usuario.prestamos || [];

  return (
    <article
      data-testid="usuario-card"
      className="rounded-2xl border border-[#E6DDD1] bg-white p-5 sm:p-6 shadow-sm flex flex-col gap-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#F1EAE0]">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-serif text-xl font-semibold text-[#2C221E] m-0">
              <Link
                to={construirRuta(`/usuarios/${usuario.id}`)}
                data-testid="usuario-nombre"
                className="text-[#2C221E] hover:text-[#9A4D30] hover:underline no-underline"
              >
                {usuario.nombre}
              </Link>
            </h2>
            <Insignia texto={usuario.codigoSocio} tipo="Neutral" />
          </div>
          <p className="text-xs sm:text-sm text-[#7A685E] m-0 mt-1">
            {usuario.correo} · {usuario.telefono}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Insignia
            texto={
              prestamos.length === 1
                ? '1 libro prestado'
                : `${prestamos.length} libros prestados`
            }
            tipo={prestamos.length > 0 ? 'Disponible' : 'Neutral'}
            data-testid="usuario-total-prestamos"
          />
          <Link
            to={construirRuta(`/usuarios/${usuario.id}`)}
            data-testid="ver-detalle-usuario"
            className="rounded-full border border-[#DDD1C4] bg-[#FAF7F2] hover:bg-[#F2E6DA] hover:border-[#C7A189] px-3.5 py-1 text-xs font-medium text-[#3B2E28] hover:text-[#7A3B23] transition-colors no-underline"
          >
            Ver ficha
          </Link>
        </div>
      </div>

      {prestamos.length > 0 ? (
        <ul className="list-none p-0 m-0 divide-y divide-[#F1EAE0]">
          {prestamos.map((prestamo) => (
            <ItemPrestamoLibro
              key={prestamo.id}
              prestamo={prestamo}
              construirRuta={construirRuta}
            />
          ))}
        </ul>
      ) : (
        <p
          data-testid="usuario-sin-prestamos"
          className="text-xs sm:text-sm italic text-[#8C7A70] m-0 py-2"
        >
          Este usuario no mantiene libros en préstamo actualmente.
        </p>
      )}
    </article>
  );
}
