import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Selector from './Selector';

describe('atoms/Selector', () => {
  test('renderiza opciones accesibles y notifica cambios de selección', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <Selector
        id="orden"
        label="Ordenar por"
        value="titulo"
        onChange={onChange}
        opciones={[
          { valor: 'titulo', etiqueta: 'Título' },
          { valor: 'disponibles', etiqueta: 'Disponibles' },
        ]}
      />
    );

    const select = screen.getByLabelText('Ordenar por');
    await user.selectOptions(select, 'disponibles');
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
