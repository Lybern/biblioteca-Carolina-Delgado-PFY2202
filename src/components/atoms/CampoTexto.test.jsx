import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CampoTexto from './CampoTexto';

describe('atoms/CampoTexto', () => {
  test('vincula label con input y propaga onChange', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <CampoTexto
        id="buscar"
        label="Buscar libro"
        value=""
        onChange={onChange}
        placeholder="Título o ISBN"
      />
    );

    const input = screen.getByLabelText('Buscar libro');
    await user.type(input, 'Dune');
    expect(onChange).toHaveBeenCalled();
  });

  test('aplica sr-only cuando ocultarLabel es true', () => {
    render(
      <CampoTexto
        id="oculto"
        label="Filtro rápido"
        value=""
        onChange={() => {}}
        ocultarLabel={true}
      />
    );

    expect(screen.getByText('Filtro rápido').className).toContain('sr-only');
  });
});
