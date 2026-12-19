import { render, screen } from '@testing-library/react';
import Insignia from './Insignia';

describe('atoms/Insignia', () => {
  test('aplica estilos compartidos según el tipo de género o estado', () => {
    render(<Insignia texto="Ficción" tipo="Ficción" />);
    const badge = screen.getByText('Ficción');
    expect(badge.className).toContain('bg-indigo-100');
  });

  test('usa estilo Neutral cuando el tipo no existe en el mapa', () => {
    render(<Insignia texto="Personalizado" tipo="Inexistente" />);
    expect(screen.getByText('Personalizado').className).toContain(
      'bg-slate-100'
    );
  });
});
