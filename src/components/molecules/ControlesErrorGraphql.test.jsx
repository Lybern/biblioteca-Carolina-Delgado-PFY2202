import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ControlesErrorGraphql from './ControlesErrorGraphql';

describe('molecules/ControlesErrorGraphql', () => {
  test('no renderiza controles cuando mostrar es false', () => {
    const { container } = render(<ControlesErrorGraphql mostrar={false} />);
    expect(container).toBeEmptyDOMElement();
  });

  test('alterna entre simular error GraphQL y restaurar consulta', async () => {
    const user = userEvent.setup();
    const onSimular = jest.fn();
    const onRestaurar = jest.fn();

    const { rerender } = render(
      <ControlesErrorGraphql
        mostrar={true}
        simularError={false}
        onSimular={onSimular}
        onRestaurar={onRestaurar}
        testIdSimular="btn-simular"
        testIdRestaurar="btn-restaurar"
      />
    );

    await user.click(screen.getByTestId('btn-simular'));
    expect(onSimular).toHaveBeenCalledTimes(1);

    rerender(
      <ControlesErrorGraphql
        mostrar={true}
        simularError={true}
        onSimular={onSimular}
        onRestaurar={onRestaurar}
        testIdSimular="btn-simular"
        testIdRestaurar="btn-restaurar"
      />
    );

    await user.click(screen.getByTestId('btn-restaurar'));
    expect(onRestaurar).toHaveBeenCalledTimes(1);
  });
});
