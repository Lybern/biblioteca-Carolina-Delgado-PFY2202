import { screen } from '@testing-library/react';
import { renderizar } from '../test/render';
import PaginaNoEncontrada from './PaginaNoEncontrada';

describe('pages/PaginaNoEncontrada', () => {
  test('muestra aviso 404 y enlaces hacia inicio y catálogo', () => {
    renderizar(<PaginaNoEncontrada />, { initialEntries: ['/desconocida'] });

    expect(screen.getByTestId('pagina-404')).toBeInTheDocument();
    expect(screen.getByTestId('link-volver-inicio')).toHaveAttribute(
      'href',
      '/'
    );
    expect(screen.getByTestId('link-404-libros')).toHaveAttribute(
      'href',
      '/libros'
    );
  });
});
