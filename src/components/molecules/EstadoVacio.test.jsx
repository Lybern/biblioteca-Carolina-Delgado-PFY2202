import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from '../../test/render';
import EstadoVacio from './EstadoVacio';

describe('molecules/EstadoVacio', () => {
  test('renderiza estado vacío neutral con botón de acción', async () => {
    const user = userEvent.setup();
    const onAccion = jest.fn();

    renderizar(
      <EstadoVacio
        testId="vacio-neutral"
        mensaje="Sin coincidencias."
        textoAccion="Limpiar filtros"
        onAccion={onAccion}
        testIdAccion="btn-vacio"
      />
    );

    expect(screen.getByTestId('vacio-neutral')).toHaveTextContent(
      'Sin coincidencias.'
    );
    await user.click(screen.getByTestId('btn-vacio'));
    expect(onAccion).toHaveBeenCalledTimes(1);
  });

  test('renderiza estado de alerta accesible con título y enlace de retorno', () => {
    renderizar(
      <EstadoVacio
        tono="alerta"
        testId="vacio-alerta"
        titulo="Recurso no registrado"
        mensaje="No existe el identificador."
        rutaAccion="/libros"
        textoRutaAccion="Ir al catálogo"
      />
    );

    const alerta = screen.getByRole('alert');
    expect(alerta).toHaveTextContent('Recurso no registrado');
    expect(screen.getByRole('link', { name: 'Ir al catálogo' })).toHaveAttribute(
      'href',
      '/libros'
    );
  });
});
