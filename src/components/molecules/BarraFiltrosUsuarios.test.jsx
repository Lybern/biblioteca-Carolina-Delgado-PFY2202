import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BarraFiltrosUsuarios from './BarraFiltrosUsuarios';

describe('molecules/BarraFiltrosUsuarios', () => {
  test('emite búsqueda, filtro de estado y limpieza de filtros', async () => {
    const user = userEvent.setup();
    const onCambioBusqueda = jest.fn();
    const onCambioEstado = jest.fn();
    const onLimpiarFiltros = jest.fn();

    render(
      <BarraFiltrosUsuarios
        busqueda=""
        onCambioBusqueda={onCambioBusqueda}
        estadoSeleccionado="Todos"
        onCambioEstado={onCambioEstado}
        cantidadFiltrosActivos={1}
        onLimpiarFiltros={onLimpiarFiltros}
        totalUsuarios={1}
        totalPrestamosVisibles={1}
      />
    );

    await user.type(screen.getByTestId('input-busqueda-usuarios'), 'C');
    expect(onCambioBusqueda).toHaveBeenCalledWith('C');

    await user.selectOptions(
      screen.getByTestId('select-estado-prestamo'),
      'Vigente'
    );
    expect(onCambioEstado).toHaveBeenCalledWith('Vigente');

    await user.click(screen.getByTestId('btn-limpiar-filtros-usuarios'));
    expect(onLimpiarFiltros).toHaveBeenCalledTimes(1);

    expect(
      screen.getByTestId('contador-resultados-usuarios')
    ).toHaveTextContent('1 usuario visible · 1 préstamo activo');
    expect(document.querySelector('search')).toHaveAttribute(
      'aria-label',
      'Filtrar usuarios y préstamos'
    );
  });
});
