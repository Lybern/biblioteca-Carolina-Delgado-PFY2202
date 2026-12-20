import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BarraFiltrosLibros from './BarraFiltrosLibros';

describe('molecules/BarraFiltrosLibros', () => {
  test('emite eventos de búsqueda, género, orden, solo disponibles y limpiar filtros', async () => {
    const user = userEvent.setup();
    const handlers = {
      onCambioBusqueda: jest.fn(),
      onSeleccionarGenero: jest.fn(),
      onCambioOrden: jest.fn(),
      onCambioSoloDisponibles: jest.fn(),
      onLimpiarFiltros: jest.fn(),
    };

    render(
      <BarraFiltrosLibros
        busqueda=""
        generos={['Ficción', 'Historia']}
        generoSeleccionado="Todos"
        ordenLibros="titulo"
        soloDisponibles={false}
        cantidadFiltrosActivos={2}
        totalResultados={10}
        {...handlers}
      />
    );

    await user.type(screen.getByTestId('input-busqueda-libros'), 'D');
    expect(handlers.onCambioBusqueda).toHaveBeenCalledWith('D');

    await user.click(screen.getByTestId('filtro-genero-Ficción'));
    expect(handlers.onSeleccionarGenero).toHaveBeenCalledWith('Ficción');

    await user.selectOptions(
      screen.getByTestId('select-orden-libros'),
      'disponibles'
    );
    expect(handlers.onCambioOrden).toHaveBeenCalledWith('disponibles');

    await user.click(screen.getByTestId('checkbox-solo-disponibles'));
    expect(handlers.onCambioSoloDisponibles).toHaveBeenCalledWith(true);

    await user.click(screen.getByTestId('btn-limpiar-filtros-libros'));
    expect(handlers.onLimpiarFiltros).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('contador-resultados-libros')).toHaveTextContent(
      '10 libros listados'
    );
    expect(document.querySelector('search')).toHaveAttribute(
      'aria-label',
      'Filtrar catálogo de libros'
    );
  });
});
