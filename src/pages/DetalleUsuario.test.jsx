import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, Route, Routes } from 'react-router';
import { renderizar } from '../test/render';
import DetalleUsuario from './DetalleUsuario';

describe('pages/DetalleUsuario (GraphQL)', () => {
  test('filtra préstamos locales por estado y reinicia el filtro al cambiar de usuario', async () => {
    const user = userEvent.setup();

    renderizar(
      <>
        <Link to="/usuarios/usr-mateo-valenzuela" data-testid="ir-a-mateo">
          Ir a Mateo
        </Link>
        <Routes>
          <Route path="/usuarios/:id" element={<DetalleUsuario />} />
        </Routes>
      </>,
      { initialEntries: ['/usuarios/usr-camila-rojas'], conApollo: true }
    );

    expect(
      await screen.findByTestId('detalle-usuario-nombre')
    ).toHaveTextContent('Camila Rojas Fuentes');
    expect(screen.getAllByTestId('item-prestamo-libro')).toHaveLength(3);

    // Aplica filtro local "Próximo a vencer" (solo 1 préstamo de Camila)
    await user.click(screen.getByTestId('filtro-local-estado-Próximo a vencer'));
    expect(screen.getAllByTestId('item-prestamo-libro')).toHaveLength(1);

    // Cambia a otro usuario: el filtro local debe volver a "Todos" (2 préstamos de Mateo)
    await user.click(screen.getByTestId('ir-a-mateo'));
    await waitFor(() => {
      expect(screen.getByTestId('detalle-usuario-nombre')).toHaveTextContent(
        'Mateo Valenzuela Díaz'
      );
    });
    expect(screen.getAllByTestId('item-prestamo-libro')).toHaveLength(2);
  });

  test('muestra usuario sin préstamos y recupera tras simular error GraphQL', async () => {
    const user = userEvent.setup();

    renderizar(
      <Routes>
        <Route path="/usuarios/:id" element={<DetalleUsuario />} />
      </Routes>,
      { initialEntries: ['/usuarios/usr-javiera-espinoza'], conApollo: true }
    );

    expect(
      await screen.findByTestId('detalle-usuario-sin-prestamos')
    ).toBeInTheDocument();

    await user.click(screen.getByTestId('btn-actualizar-detalle-usuario'));
    expect(
      await screen.findByTestId('detalle-usuario-nombre')
    ).toHaveTextContent('Javiera Espinoza Soto');

    await user.click(screen.getByTestId('btn-simular-error-gql-usuario'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      /No fue posible consultar los préstamos del usuario/i
    );

    await user.click(screen.getByTestId('btn-reintentar'));
    await waitFor(() => {
      expect(screen.getByTestId('detalle-usuario-nombre')).toHaveTextContent(
        'Javiera Espinoza Soto'
      );
    });
  });

  test('muestra aviso claro cuando el usuario no existe', async () => {
    renderizar(
      <Routes>
        <Route path="/usuarios/:id" element={<DetalleUsuario />} />
      </Routes>,
      { initialEntries: ['/usuarios/socio-fantasma'], conApollo: true }
    );

    expect(
      await screen.findByTestId('usuario-no-encontrado')
    ).toHaveTextContent('socio-fantasma');
  });
});
