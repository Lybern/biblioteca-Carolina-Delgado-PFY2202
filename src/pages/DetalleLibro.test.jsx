import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, Route, Routes } from 'react-router';
import { renderizar } from '../test/render';
import DetalleLibro from './DetalleLibro';

describe('pages/DetalleLibro (GraphQL)', () => {
  test('despliega ficha GraphQL y reinicia el estado local al cambiar el ID del libro', async () => {
    const user = userEvent.setup();

    renderizar(
      <>
        <Link to="/libros/dune" data-testid="ir-a-dune">
          Ir a Dune
        </Link>
        <Routes>
          <Route path="/libros/:id" element={<DetalleLibro />} />
        </Routes>
      </>,
      { initialEntries: ['/libros/cien-anos-de-soledad'], conApollo: true }
    );

    expect(
      await screen.findByTestId('detalle-libro-titulo')
    ).toHaveTextContent('Cien años de soledad');
    expect(screen.getAllByTestId('detalle-prestatario-card')).toHaveLength(2);

    // Activa estado local (mostrar correos de contacto) y guarda en consulta rápida
    await user.click(screen.getByTestId('btn-toggle-contacto'));
    expect(screen.getAllByTestId('contacto-prestatario')).toHaveLength(2);
    await user.click(screen.getByTestId('btn-detalle-consulta-rapida'));

    // Cambia a otro libro: el estado local `mostrarContacto` debe reiniciarse a false
    await user.click(screen.getByTestId('ir-a-dune'));
    await waitFor(() => {
      expect(screen.getByTestId('detalle-libro-titulo')).toHaveTextContent(
        'Dune'
      );
    });
    expect(
      screen.queryByTestId('contacto-prestatario')
    ).not.toBeInTheDocument();
  });

  test('muestra aviso claro cuando el identificador del libro no existe', async () => {
    renderizar(
      <Routes>
        <Route path="/libros/:id" element={<DetalleLibro />} />
      </Routes>,
      { initialEntries: ['/libros/id-inexistente'], conApollo: true }
    );

    expect(
      await screen.findByTestId('libro-no-encontrado')
    ).toHaveTextContent('id-inexistente');
  });

  test('maneja libro sin prestatarios, actualización manual y error GraphQL recuperable', async () => {
    const user = userEvent.setup();

    renderizar(
      <Routes>
        <Route path="/libros/:id" element={<DetalleLibro />} />
      </Routes>,
      { initialEntries: ['/libros/pedro-paramo'], conApollo: true }
    );

    expect(
      await screen.findByTestId('detalle-sin-prestatarios')
    ).toBeInTheDocument();

    await user.click(screen.getByTestId('btn-actualizar-detalle-libro'));
    expect(
      await screen.findByTestId('detalle-libro-titulo')
    ).toHaveTextContent('Pedro Páramo');

    await user.click(screen.getByTestId('btn-simular-error-gql-libro'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      /No fue posible obtener el detalle del libro/i
    );

    await user.click(screen.getByTestId('btn-reintentar'));
    await waitFor(() => {
      expect(screen.getByTestId('detalle-libro-titulo')).toHaveTextContent(
        'Pedro Páramo'
      );
    });
  });
});
