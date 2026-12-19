import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from '../test/render';
import { useSimulacionErrorGraphql } from './useSimulacionErrorGraphql';

function PruebaHookGraphql({ onRefetch }) {
  const {
    simularError,
    modoDebug,
    mostrarControlesPrueba,
    activarSimulacionError,
    limpiarSimulacionError,
    crearManejadorReintento,
  } = useSimulacionErrorGraphql();

  return (
    <div>
      <span data-testid="simular-error">{String(simularError)}</span>
      <span data-testid="modo-debug">{String(modoDebug)}</span>
      <span data-testid="mostrar-controles">
        {String(mostrarControlesPrueba)}
      </span>
      <button
        type="button"
        onClick={activarSimulacionError}
        data-testid="btn-activar"
      >
        Activar
      </button>
      <button
        type="button"
        onClick={limpiarSimulacionError}
        data-testid="btn-limpiar"
      >
        Limpiar
      </button>
      <button
        type="button"
        onClick={crearManejadorReintento(onRefetch)}
        data-testid="btn-reintentar"
      >
        Reintentar
      </button>
    </div>
  );
}

describe('hooks/useSimulacionErrorGraphql', () => {
  test('activa y desactiva la simulación conservando ?debug=true cuando está presente', async () => {
    const user = userEvent.setup();
    const refetch = jest.fn();

    renderizar(<PruebaHookGraphql onRefetch={refetch} />, {
      initialEntries: ['/usuarios?debug=true'],
    });

    expect(screen.getByTestId('simular-error')).toHaveTextContent('false');
    expect(screen.getByTestId('modo-debug')).toHaveTextContent('true');

    // Sin simulación activa, reintentar invoca refetch()
    await user.click(screen.getByTestId('btn-reintentar'));
    expect(refetch).toHaveBeenCalledTimes(1);

    // Activa ?error=graphql manteniendo ?debug=true
    await user.click(screen.getByTestId('btn-activar'));
    expect(screen.getByTestId('simular-error')).toHaveTextContent('true');
    expect(screen.getByTestId('modo-debug')).toHaveTextContent('true');

    // Con simulación activa, reintentar limpia la simulación sin llamar refetch()
    await user.click(screen.getByTestId('btn-reintentar'));
    expect(screen.getByTestId('simular-error')).toHaveTextContent('false');
    expect(screen.getByTestId('modo-debug')).toHaveTextContent('true');
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  test('funciona sin ?debug=true y limpia los parámetros al restaurar', async () => {
    const user = userEvent.setup();

    renderizar(<PruebaHookGraphql />, { initialEntries: ['/libros/dune'] });

    await user.click(screen.getByTestId('btn-activar'));
    expect(screen.getByTestId('simular-error')).toHaveTextContent('true');

    await user.click(screen.getByTestId('btn-limpiar'));
    expect(screen.getByTestId('simular-error')).toHaveTextContent('false');
  });
});
