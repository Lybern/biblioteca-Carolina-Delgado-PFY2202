import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Boton from './Boton';

describe('atoms/Boton', () => {
  test('ejecuta onClick y usa type="button" por defecto', async () => {
    const user = userEvent.setup();
    const manejarClick = jest.fn();

    render(<Boton onClick={manejarClick}>Consultar</Boton>);
    const boton = screen.getByRole('button', { name: 'Consultar' });

    expect(boton).toHaveAttribute('type', 'button');
    await user.click(boton);
    expect(manejarClick).toHaveBeenCalledTimes(1);
  });

  test('respeta el estado disabled y soporta variante desconocida con respaldo primary', () => {
    render(
      <Boton variant="desconocida" disabled>
        Bloqueado
      </Boton>
    );

    const boton = screen.getByRole('button', { name: 'Bloqueado' });
    expect(boton).toBeDisabled();
    expect(boton.className).toContain('bg-indigo-700');
  });
});
