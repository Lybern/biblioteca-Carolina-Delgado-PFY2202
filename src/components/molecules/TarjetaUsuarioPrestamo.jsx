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
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col gap-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-extrabold text-slate-900 m-0">
              <Link
                to={construirRuta(`/usuarios/${usuario.id}`)}
                data-testid="usuario-nombre"
                className="text-slate-900 hover:text-indigo-700 hover:underline no-underline"
              >
                {usuario.nombre}
              </Link>
            </h2>
            <Insignia texto={usuario.codigoSocio} tipo="Neutral" />
          </div>
          <p className="text-xs sm:text-sm text-slate-500 m-0 mt-1">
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
            className="rounded-lg border border-slate-300 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-indigo-800 transition-colors no-underline"
          >
            Ver ficha
          </Link>
        </div>
      </div>

      {prestamos.length > 0 ? (
        <ul className="list-none p-0 m-0 flex flex-col gap-3">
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
          className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs sm:text-sm italic text-slate-500 m-0"
        >
          Este usuario no mantiene libros en préstamo actualmente.
        </p>
      )}
    </article>
  );
}
