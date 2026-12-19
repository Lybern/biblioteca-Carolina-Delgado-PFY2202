import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from '../../test/render';
import ListaUsuariosPrestamos from './ListaUsuariosPrestamos';

describe('organisms/ListaUsuariosPrestamos', () => {
  test('muestra estado vacío y permite limpiar filtros', async () => {
    const user = userEvent.setup();
    const onLimpiar = jest.fn();

    renderizar(
      <ListaUsuariosPrestamos
        usuarios={[]}
        onLimpiarFiltros={onLimpiar}
        construirRuta={(r) => r}
      />
    );

    expect(screen.getByTestId('sin-resultados-usuarios')).toBeInTheDocument();
    await user.click(screen.getByTestId('btn-limpiar-vacio-usuarios'));
    expect(onLimpiar).toHaveBeenCalledTimes(1);
  });
});
