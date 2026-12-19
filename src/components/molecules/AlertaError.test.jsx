import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from '../../test/render';
import AlertaError from './AlertaError';

describe('molecules/AlertaError', () => {
  test('diferencia error 404 con acción de restablecer y enlace de retorno', async () => {
    const user = userEvent.setup();
    const onRestablecer = jest.fn();

    renderizar(
      <AlertaError
        codigo={404}
        mensaje="Recurso inexistente"
        onRestablecer={onRestablecer}
        rutaVolver="/libros"
        textoVolver="Volver"
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Recurso no disponible (404)'
    );
    await user.click(screen.getByTestId('btn-restablecer'));
    expect(onRestablecer).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('link-alerta-volver')).toHaveAttribute(
      'href',
      '/libros'
    );
  });

  test('muestra reintento para errores 500 y sin código (GraphQL)', async () => {
    const user = userEvent.setup();
    const onReintentar = jest.fn();

    const { rerender } = renderizar(
      <AlertaError
        codigo={500}
        mensaje="Fallo interno"
        onReintentar={onReintentar}
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Incidencia en el servicio (500)'
    );
    await user.click(screen.getByTestId('btn-reintentar'));
    expect(onReintentar).toHaveBeenCalledTimes(1);

    rerender(
      <AlertaError mensaje="Error GraphQL" onReintentar={onReintentar} />
    );
    expect(screen.getByRole('alert')).toHaveTextContent(
      'No se pudo completar la consulta'
    );
  });
});
