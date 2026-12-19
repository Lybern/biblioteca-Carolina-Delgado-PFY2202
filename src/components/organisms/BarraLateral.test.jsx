import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useBibliotecaStore } from '../../store/useBibliotecaStore';
import { renderizar } from '../../test/render';
import BarraLateral from './BarraLateral';

describe('organisms/BarraLateral', () => {
  test('despliega consulta rápida desde Zustand y permite vaciar o restablecer sesión', async () => {
    const user = userEvent.setup();
    useBibliotecaStore.getState().setGeneroSeleccionado('Historia');
    useBibliotecaStore.getState().alternarConsultaRapida({
      id: 'sapiens',
      titulo: 'Sapiens: De animales a dioses',
      autor: 'Yuval Noah Harari',
      genero: 'Historia',
    });

    renderizar(<BarraLateral />, { initialEntries: ['/libros'] });

    expect(screen.getByTestId('nav-inicio')).toBeInTheDocument();
    expect(screen.getByTestId('nav-libros')).toBeInTheDocument();
    expect(screen.getByTestId('nav-usuarios')).toBeInTheDocument();
    expect(screen.getByTestId('item-consulta-rapida')).toHaveTextContent(
      'Sapiens: De animales a dioses'
    );

    await user.click(screen.getByTestId('btn-limpiar-consulta-rapida'));
    expect(screen.queryByTestId('item-consulta-rapida')).not.toBeInTheDocument();

    await user.click(screen.getByTestId('btn-reiniciar-preferencias'));
    expect(useBibliotecaStore.getState().generoSeleccionado).toBe('Todos');
  });
});
