import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from '../test/render';
import UsuariosPrestamos from './UsuariosPrestamos';

describe('pages/UsuariosPrestamos (GraphQL)', () => {
  test('lista usuarios y libros prestados, filtra por texto y estado, y limpia filtros', async () => {
    const user = userEvent.setup();

    renderizar(<UsuariosPrestamos />, {
      initialEntries: ['/usuarios'],
      conApollo: true,
    });

    expect(await screen.findAllByTestId('usuario-card')).toHaveLength(7);

    // Filtra por ISBN de un libro prestado ("Dune" -> Camila Rojas)
    await user.type(
      screen.getByTestId('input-busqueda-usuarios'),
      '978-84-663-5377-9'
    );
    expect(screen.getAllByTestId('usuario-card')).toHaveLength(1);
    expect(screen.getByTestId('usuario-nombre')).toHaveTextContent(
      'Camila Rojas Fuentes'
    );

    // Filtra por estado Vencido (sin coincidencia con Dune)
    await user.selectOptions(
      screen.getByTestId('select-estado-prestamo'),
      'Vencido'
    );
    expect(screen.getByTestId('sin-resultados-usuarios')).toBeInTheDocument();

    // Limpia filtros y recupera los 7 usuarios
    await user.click(screen.getByTestId('btn-limpiar-vacio-usuarios'));
    expect(screen.getAllByTestId('usuario-card')).toHaveLength(7);

    // Filtra solo por estado Vencido -> Mateo y Diego (2 usuarios)
    await user.selectOptions(
      screen.getByTestId('select-estado-prestamo'),
      'Vencido'
    );
    expect(screen.getAllByTestId('usuario-card')).toHaveLength(2);
  });

  test('maneja error simulado de GraphQL y se recupera al restaurar', async () => {
    const user = userEvent.setup();

    renderizar(<UsuariosPrestamos />, {
      initialEntries: ['/usuarios'],
      conApollo: true,
    });
    expect(await screen.findAllByTestId('usuario-card')).toHaveLength(7);

    await user.click(screen.getByTestId('btn-simular-error-gql-usuarios'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      /No fue posible obtener el listado de usuarios/i
    );

    await user.click(screen.getByTestId('btn-restaurar-gql-usuarios'));
    await waitFor(() => {
      expect(screen.getAllByTestId('usuario-card')).toHaveLength(7);
    });
  });
});
