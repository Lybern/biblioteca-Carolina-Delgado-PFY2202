import { screen } from '@testing-library/react';
import { renderizar } from '../test/render';
import { esEntornoDesarrollo, useModoDebug } from './useModoDebug';

function PruebaHook({ forzarMostrar = false }) {
  const { modoDebug, mostrarControlesPrueba, construirRuta } =
    useModoDebug(forzarMostrar);

  return (
    <div>
      <span data-testid="modo-debug">{String(modoDebug)}</span>
      <span data-testid="mostrar-controles">
        {String(mostrarControlesPrueba)}
      </span>
      <span data-testid="ruta-simple">{construirRuta('/libros')}</span>
      <span data-testid="ruta-query">
        {construirRuta('/libros?genero=Ficcion')}
      </span>
    </div>
  );
}

describe('hooks/useModoDebug', () => {
  const devOriginal = process.env.DEV;

  afterEach(() => {
    process.env.DEV = devOriginal;
  });

  test('habilita controles en entorno de desarrollo y conserva rutas limpias sin ?debug=true', () => {
    process.env.DEV = 'true';
    expect(esEntornoDesarrollo()).toBe(true);

    renderizar(<PruebaHook />, { initialEntries: ['/libros'] });

    expect(screen.getByTestId('modo-debug')).toHaveTextContent('false');
    expect(screen.getByTestId('mostrar-controles')).toHaveTextContent('true');
    expect(screen.getByTestId('ruta-simple')).toHaveTextContent('/libros');
    expect(screen.getByTestId('ruta-query')).toHaveTextContent(
      '/libros?genero=Ficcion'
    );
  });

  test('oculta controles en producción salvo que ?debug=true o forzarMostrar esté activo', () => {
    process.env.DEV = 'false';
    expect(esEntornoDesarrollo()).toBe(false);

    renderizar(<PruebaHook />, { initialEntries: ['/libros'] });
    expect(screen.getByTestId('mostrar-controles')).toHaveTextContent('false');
  });

  test('propaga debug=true al construir rutas simples y con query previa', () => {
    process.env.DEV = 'false';

    renderizar(<PruebaHook />, { initialEntries: ['/libros?debug=true'] });

    expect(screen.getByTestId('modo-debug')).toHaveTextContent('true');
    expect(screen.getByTestId('mostrar-controles')).toHaveTextContent('true');
    expect(screen.getByTestId('ruta-simple')).toHaveTextContent(
      '/libros?debug=true'
    );
    expect(screen.getByTestId('ruta-query')).toHaveTextContent(
      '/libros?genero=Ficcion&debug=true'
    );
  });

  test('permite forzar controles visibles ante un error simulado por URL', () => {
    process.env.DEV = 'false';
    renderizar(<PruebaHook forzarMostrar={true} />, {
      initialEntries: ['/libros/dune?error=graphql'],
    });

    expect(screen.getByTestId('mostrar-controles')).toHaveTextContent('true');
  });
});
