import { Link } from 'react-router';
import { useModoDebug } from '../hooks/useModoDebug';

// ---------------------------------------------------------------------------
// Página: Vista 404 para rutas SPA no registradas.
// ---------------------------------------------------------------------------

export default function PaginaNoEncontrada() {
  const { construirRuta } = useModoDebug();

  return (
    <section
      data-testid="pagina-404"
      className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-sm"
    >
      <p className="text-sm font-black uppercase tracking-widest text-indigo-700 m-0">
        Error 404
      </p>
      <h1 className="mt-2 text-2xl sm:text-3xl font-black text-slate-900 m-0">
        Página no encontrada
      </h1>
      <p className="mt-3 max-w-md mx-auto text-sm text-slate-600 leading-relaxed m-0">
        La dirección solicitada no corresponde a ninguna vista de la Biblioteca
        &ldquo;Lecturas para Todos&rdquo;.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to={construirRuta('/')}
          data-testid="link-volver-inicio"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-700 hover:bg-indigo-800 px-5 py-2.5 text-sm font-bold text-white shadow-sm no-underline"
        >
          Volver al inicio
        </Link>
        <Link
          to={construirRuta('/libros')}
          data-testid="link-404-libros"
          className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-slate-100 hover:bg-slate-200 px-5 py-2.5 text-sm font-bold text-slate-800 no-underline"
        >
          Ir al catálogo de libros
        </Link>
      </div>
    </section>
  );
}
