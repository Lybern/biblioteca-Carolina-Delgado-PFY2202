import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from '../../test/render';
import GrillaLibros from './GrillaLibros';

describe('organisms/GrillaLibros', () => {
  test('muestra el aviso del límite de 10 libros por género y estado vacío con limpieza', async () => {
    const user = userEvent.setup();
    const onLimpiar = jest.fn();

    renderizar(
      <GrillaLibros
        libros={[]}
        limiteAplicado={true}
        limitePorGenero={10}
        totalEnGenero={12}
        generoAplicado="Ficción"
        idsConsultaRapida={new Set()}
        onAlternarConsultaRapida={() => {}}
        onLimpiarFiltros={onLimpiar}
        construirRuta={(r) => r}
      />
    );

    expect(screen.getByTestId('aviso-limite-genero')).toHaveTextContent(
      /máximo permitido de 10 libros por género/i
    );
    await user.click(screen.getByTestId('btn-limpiar-vacio-libros'));
    expect(onLimpiar).toHaveBeenCalledTimes(1);
  });
});
