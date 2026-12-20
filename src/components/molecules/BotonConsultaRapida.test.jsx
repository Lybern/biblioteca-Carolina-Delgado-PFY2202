import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BotonConsultaRapida from './BotonConsultaRapida';

describe('molecules/BotonConsultaRapida', () => {
  test('renderiza estado inactivo por defecto y dispara onClick', async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();

    render(<BotonConsultaRapida onClick={onClick} />);
    const boton = screen.getByRole('button', { name: 'Guardar consulta' });

    expect(boton).toHaveAttribute('aria-pressed', 'false');
    await user.click(boton);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('renderiza estado activo con textos personalizados', () => {
    render(
      <BotonConsultaRapida
        enConsultaRapida={true}
        textoActivo="Guardado en consulta rápida"
        onClick={() => {}}
      />
    );

    const boton = screen.getByRole('button', {
      name: 'Guardado en consulta rápida',
    });
    expect(boton).toHaveAttribute('aria-pressed', 'true');
    expect(boton.className).toContain('bg-amber-400');
  });
});
