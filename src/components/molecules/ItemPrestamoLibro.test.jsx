import { screen } from '@testing-library/react';
import { renderizar } from '../../test/render';
import ItemPrestamoLibro from './ItemPrestamoLibro';

describe('molecules/ItemPrestamoLibro', () => {
  test('muestra título enlazado, autor, ISBN y fechas de préstamo y devolución', () => {
    renderizar(
      <ul>
        <ItemPrestamoLibro
          prestamo={{
            id: 'pres-1',
            fechaPrestamo: '2026-12-02',
            fechaDevolucion: '2026-12-23',
            estado: 'Vigente',
            libro: {
              id: 'dune',
              titulo: 'Dune',
              autor: 'Frank Herbert',
              isbn: '978-84-663-5377-9',
              genero: 'Ciencia Ficción',
            },
          }}
        />
      </ul>
    );

    expect(screen.getByTestId('prestamo-libro-titulo')).toHaveTextContent(
      'Dune'
    );
    expect(screen.getByTestId('prestamo-libro-titulo')).toHaveAttribute(
      'href',
      '/libros/dune'
    );
    expect(screen.getByTestId('prestamo-libro-autor')).toHaveTextContent(
      'Frank Herbert'
    );
    expect(screen.getByTestId('prestamo-libro-isbn')).toHaveTextContent(
      '978-84-663-5377-9'
    );
    expect(screen.getByTestId('prestamo-fecha-inicio')).toHaveTextContent(
      /02.*dic.*2026/i
    );
    expect(screen.getByTestId('prestamo-fecha-devolucion')).toHaveTextContent(
      /23.*dic.*2026/i
    );
  });
});
