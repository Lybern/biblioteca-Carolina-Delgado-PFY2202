import { render, screen } from '@testing-library/react';
import EstadoCarga from './EstadoCarga';

describe('molecules/EstadoCarga', () => {
  test('presenta rol accesible status y mensaje personalizado', () => {
    render(<EstadoCarga mensaje="Cargando catálogo..." />);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Cargando catálogo...');
  });
});
