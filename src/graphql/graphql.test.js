import { crearClienteApollo } from './client';
import {
  OBTENER_DETALLE_LIBRO,
  OBTENER_DETALLE_USUARIO,
  OBTENER_USUARIOS_CON_PRESTAMOS,
} from './operaciones';
import { obtenerLibros } from '../services/bibliotecaService';

describe('graphql/Apollo Client + MSW', () => {
  test('consulta usuarios con libros prestados y mantiene consistencia exacta con REST', async () => {
    const cliente = crearClienteApollo();
    const { data } = await cliente.query({
      query: OBTENER_USUARIOS_CON_PRESTAMOS,
    });

    expect(data.usuarios).toHaveLength(7);
    const camila = data.usuarios.find((u) => u.id === 'usr-camila-rojas');
    expect(camila.prestamos).toHaveLength(3);
    expect(camila.prestamos[0].libro).toMatchObject({
      titulo: expect.any(String),
      autor: expect.any(String),
      isbn: expect.any(String),
    });

    // Verifica consistencia matemática entre REST (copiasPrestadas) y GraphQL (préstamos)
    const restFiccion = await obtenerLibros({ genero: 'Ficción' });
    const cienAnos = restFiccion.libros.find(
      (l) => l.id === 'cien-anos-de-soledad'
    );
    const prestamosCienAnosEnGraphql = data.usuarios.flatMap((u) =>
      u.prestamos.filter((p) => p.libro.id === 'cien-anos-de-soledad')
    );

    expect(cienAnos.copiasPrestadas).toBe(prestamosCienAnosEnGraphql.length);
    expect(cienAnos.copiasDisponibles).toBe(0);
  });

  test('consulta el detalle de un libro y retorna null ante ID inexistente', async () => {
    const cliente = crearClienteApollo();

    const { data: valido } = await cliente.query({
      query: OBTENER_DETALLE_LIBRO,
      variables: { id: 'cien-anos-de-soledad' },
    });
    expect(valido.libro.titulo).toBe('Cien años de soledad');
    expect(valido.libro.usuariosPrestamoActual).toHaveLength(2);

    const { data: inexistente } = await cliente.query({
      query: OBTENER_DETALLE_LIBRO,
      variables: { id: 'libro-que-no-existe' },
    });
    expect(inexistente.libro).toBeNull();
  });

  test('consulta el detalle de un usuario y reporta errores simulados de GraphQL', async () => {
    const cliente = crearClienteApollo();

    const { data } = await cliente.query({
      query: OBTENER_DETALLE_USUARIO,
      variables: { id: 'usr-mateo-valenzuela' },
    });
    expect(data.usuario.nombre).toBe('Mateo Valenzuela Díaz');
    expect(data.usuario.prestamos).toHaveLength(2);

    await expect(
      cliente.query({
        query: OBTENER_DETALLE_LIBRO,
        variables: { id: 'dune', simularError: true },
      })
    ).rejects.toThrow(/No fue posible obtener el detalle del libro/i);
  });
});
