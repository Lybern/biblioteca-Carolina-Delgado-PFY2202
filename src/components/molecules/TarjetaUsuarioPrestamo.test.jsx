import { screen } from '@testing-library/react';
import { renderizar } from '../../test/render';
import TarjetaUsuarioPrestamo from './TarjetaUsuarioPrestamo';

describe('molecules/TarjetaUsuarioPrestamo', () => {
  test('muestra los datos del usuario junto con sus libros prestados', () => {
    renderizar(
      <TarjetaUsuarioPrestamo
        usuario={{
          id: 'usr-camila-rojas',
          nombre: 'Camila Rojas Fuentes',
          codigoSocio: 'SOC-1042',
          correo: 'camila@biblioteca.cl',
          telefono: '+56 9 1111 1111',
          prestamos: [
            {
              id: 'pres-1',
              fechaPrestamo: '2026-12-02',
              fechaDevolucion: '2026-12-23',
              estado: 'Vigente',
              libro: {
                id: 'dune',
                titulo: 'Dune',
                autor: 'Frank Herbert',
                isbn: '978-84-663-5377-9',
                genero: 'Ciencia Ficción',
              },
            },
          ],
        }}
      />
    );

    expect(screen.getByTestId('usuario-nombre')).toHaveTextContent(
      'Camila Rojas Fuentes'
    );
    expect(screen.getByTestId('usuario-total-prestamos')).toHaveTextContent(
      '1 libro prestado'
    );
    expect(screen.getAllByTestId('item-prestamo-libro')).toHaveLength(1);
  });

  test('muestra mensaje explícito cuando el usuario no tiene libros en préstamo', () => {
    renderizar(
      <TarjetaUsuarioPrestamo
        usuario={{
          id: 'usr-javiera',
          nombre: 'Javiera Espinoza Soto',
          codigoSocio: 'SOC-1260',
          correo: 'javiera@biblioteca.cl',
          telefono: '+56 9 2222 2222',
          prestamos: [],
        }}
      />
    );

    expect(screen.getByTestId('usuario-sin-prestamos')).toBeInTheDocument();
  });
});
