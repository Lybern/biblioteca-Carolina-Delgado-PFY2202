import { render, screen } from '@testing-library/react';
import IndicadorCopias from './IndicadorCopias';

describe('molecules/IndicadorCopias', () => {
  test('muestra conteos exactos y estado Disponible cuando hay copias libres', () => {
    render(
      <IndicadorCopias
        copiasTotales={4}
        copiasDisponibles={3}
        copiasPrestadas={1}
      />
    );

    expect(screen.getByTestId('estado-disponibilidad')).toHaveTextContent(
      'Disponible'
    );
    expect(screen.getByTestId('copias-disponibles')).toHaveTextContent('3');
    expect(screen.getByTestId('copias-prestadas')).toHaveTextContent('1');
    expect(screen.getByTestId('copias-totales')).toHaveTextContent('4');
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '3'
    );
  });

  test('muestra estado Sin copias cuando copiasDisponibles es 0', () => {
    render(
      <IndicadorCopias
        copiasTotales={2}
        copiasDisponibles={0}
        copiasPrestadas={2}
      />
    );

    expect(screen.getByTestId('estado-disponibilidad')).toHaveTextContent(
      'Sin copias'
    );
  });
});
