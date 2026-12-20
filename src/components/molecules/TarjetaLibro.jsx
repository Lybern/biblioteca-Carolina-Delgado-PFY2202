import { Link } from 'react-router';
import { COLORES_PORTADA_GENERO } from '../../constants/biblioteca';
import { formatearFecha } from '../../utils/fechas';
import EnlaceBoton from '../atoms/EnlaceBoton';
import Insignia from '../atoms/Insignia';
import BotonConsultaRapida from './BotonConsultaRapida';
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
      className="flex flex-col overflow-hidden rounded-2xl border border-[#E6DDD1] bg-white shadow-sm transition-all hover:shadow-md hover:border-[#D4C4B2]"
    >
      <div
        className={`relative bg-gradient-to-br ${gradiente} px-5 py-5 text-[#FAF7F2] flex flex-col gap-3 border-l-[6px] border-black/25`}
      >
        <div className="flex items-center justify-between gap-2">
          <Insignia
            texto={libro.genero}
            tipo={libro.genero}
            data-testid="libro-genero"
          />

          {onAlternarConsultaRapida && (
            <BotonConsultaRapida
              enConsultaRapida={enConsultaRapida}
              onClick={() => onAlternarConsultaRapida(libro)}
              data-testid={`btn-consulta-rapida-${libro.id}`}
            />
          )}
        </div>

        <div className="pt-1">
          <h2
            data-testid="libro-titulo"
            className="font-serif text-xl font-semibold leading-snug text-[#FAF7F2] m-0"
          >
            {libro.titulo}
          </h2>

          <p
            data-testid="libro-autor"
            className="text-xs sm:text-sm text-[#E8DDD0] m-0 mt-1"
          >
            {libro.autor} · {libro.anio}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <dl className="flex flex-col gap-1.5 text-sm text-[#4A3B34] m-0">
          <div className="flex items-baseline justify-between gap-2">
            <dt className="font-medium text-[#5C4B42]">ISBN</dt>
            <dd
              data-testid="libro-isbn"
              className="m-0 font-mono font-semibold text-[#1F1714]"
            >
              {libro.isbn}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="font-medium text-[#5C4B42]">Editorial</dt>
            <dd className="m-0 font-semibold text-[#1F1714]">
              {libro.editorial}
            </dd>
          </div>
        </dl>

        <IndicadorCopias
          copiasTotales={libro.copiasTotales}
          copiasDisponibles={libro.copiasDisponibles}
          copiasPrestadas={libro.copiasPrestadas}
        />

        <div>
          <h3 className="text-sm font-semibold text-[#4A3B34] m-0 mb-2">
            Préstamos activos ({prestatarios.length})
          </h3>

          {prestatarios.length > 0 ? (
            <ul className="list-none p-0 m-0 divide-y divide-[#EFE7DC]">
              {prestatarios.map((prestatario) => (
                <li
                  key={prestatario.prestamoId}
                  data-testid="libro-prestatario"
                  className="py-2.5 first:pt-0 last:pb-0 flex flex-col gap-1 text-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={construirRuta(`/usuarios/${prestatario.usuarioId}`)}
                      className="font-semibold text-[#1F1714] hover:text-[#7C361D] hover:underline no-underline truncate"
                    >
                      {prestatario.nombreUsuario}
                    </Link>
                    <Insignia
                      texto={prestatario.estado}
                      tipo={prestatario.estado}
                    />
                  </div>
                  <span className="text-xs sm:text-sm text-[#57473E]">
                    Devolución: {formatearFecha(prestatario.fechaDevolucion)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p
              data-testid="libro-sin-prestamos"
              className="text-sm italic text-[#6E5C52] m-0"
            >
              Todos los ejemplares disponibles en sala.
            </p>
          )}
        </div>

        <div className="mt-auto pt-2">
          <EnlaceBoton
            to={construirRuta(`/libros/${libro.id}`)}
            variant="primary"
            data-testid="ver-detalle-libro"
            className="w-full py-2.5 text-sm font-semibold"
          >
            Ver ficha del libro
          </EnlaceBoton>
        </div>
      </div>
    </article>
  );
}
