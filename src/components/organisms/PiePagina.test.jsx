import { render, screen } from '@testing-library/react';
import PiePagina from './PiePagina';

describe('organisms/PiePagina', () => {
  test('renderiza el pie institucional dentro del landmark footer', () => {
    render(<PiePagina />);
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveTextContent(/Lecturas para Todos/i);
  });
});
