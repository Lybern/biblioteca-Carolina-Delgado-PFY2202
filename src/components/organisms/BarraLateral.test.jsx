import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useBibliotecaStore } from '../../store/useBibliotecaStore';
import { renderizar } from '../../test/render';
import BarraLateral from './BarraLateral';

describe('organisms/BarraLateral', () => {
  test('permite quitar un libro individual, vaciar la consulta rápida y restablecer sesión', async () => {
    const user = userEvent.setup();
    useBibliotecaStore.getState().setGeneroSeleccionado('Historia');
    useBibliotecaStore.getState().alternarConsultaRapida({
      id: 'sapiens',
      titulo: 'Sapiens: De animales a dioses',
      autor: 'Yuval Noah Harari',
      genero: 'Historia',
    });
    useBibliotecaStore.getState().alternarConsultaRapida({
      id: 'dune',
      titulo: 'Dune',
      autor: 'Frank Herbert',
      genero: 'Ciencia Ficción',
    });

    renderizar(<BarraLateral />, { initialEntries: ['/libros'] });

    expect(screen.getByTestId('nav-inicio')).toBeInTheDocument();
    expect(screen.getByTestId('nav-libros')).toBeInTheDocument();
    expect(screen.getByTestId('nav-usuarios')).toBeInTheDocument();
    expect(screen.getAllByTestId('item-consulta-rapida')).toHaveLength(2);

    // Quita un libro individual mediante el botón ×
    await user.click(screen.getByTestId('btn-quitar-consulta-dune'));
    expect(screen.getAllByTestId('item-consulta-rapida')).toHaveLength(1);
    expect(screen.getByTestId('item-consulta-rapida')).toHaveTextContent(
      'Sapiens: De animales a dioses'
    );

    await user.click(screen.getByTestId('btn-limpiar-consulta-rapida'));
    expect(screen.queryByTestId('item-consulta-rapida')).not.toBeInTheDocument();

    await user.click(screen.getByTestId('btn-reiniciar-preferencias'));
    expect(useBibliotecaStore.getState().generoSeleccionado).toBe('Todos');
  });
});
