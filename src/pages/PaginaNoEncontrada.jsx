import EnlaceBoton from '../components/atoms/EnlaceBoton';
import { useModoDebug } from '../hooks/useModoDebug';

// ---------------------------------------------------------------------------
// Página: Vista 404 para rutas SPA no registradas.
// ---------------------------------------------------------------------------

export default function PaginaNoEncontrada() {
  const { construirRuta } = useModoDebug();

  return (
    <section
      data-testid="pagina-404"
      className="rounded-2xl border border-[#E6DDD1] bg-white p-8 sm:p-12 text-center shadow-sm"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A4D30] m-0">
        Error 404
      </p>
      <h1 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#2C221E] m-0">
        Página no encontrada
      </h1>
      <p className="mt-3 max-w-md mx-auto text-sm text-[#7A685E] leading-relaxed m-0">
        La dirección solicitada no corresponde a ninguna vista de la Biblioteca
        &ldquo;Lecturas para Todos&rdquo;.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <EnlaceBoton
          to={construirRuta('/')}
          variant="primary"
          data-testid="link-volver-inicio"
          className="rounded-xl px-5 py-2.5 text-sm font-bold"
        >
          Volver al inicio
        </EnlaceBoton>
        <EnlaceBoton
          to={construirRuta('/libros')}
          variant="secondary"
          data-testid="link-404-libros"
          className="rounded-xl px-5 py-2.5 text-sm font-bold"
        >
          Ir al catálogo de libros
        </EnlaceBoton>
      </div>
    </section>
  );
}
