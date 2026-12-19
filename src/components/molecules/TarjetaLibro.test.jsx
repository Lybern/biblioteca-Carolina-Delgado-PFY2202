import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderizar } from '../../test/render';
import TarjetaLibro from './TarjetaLibro';

const LIBRO_BASE = {
  id: 'dune',
  titulo: 'Dune',
  autor: 'Frank Herbert',
  isbn: '978-84-663-5377-9',
  genero: 'Ciencia Ficción',
  anio: 1965,
  editorial: 'Debolsillo',
  copiasTotales: 3,
  copiasDisponibles: 2,
  copiasPrestadas: 1,
  usuariosPrestamoActual: [
    {
      prestamoId: 'pres-002',
      usuarioId: 'usr-camila-rojas',
      nombreUsuario: 'Camila Rojas Fuentes',
      fechaDevolucion: '2026-12-20',
      estado: 'Próximo a vencer',
    },
  ],
};

describe('molecules/TarjetaLibro', () => {
  test('renderiza detalles del libro, copias, prestatarios y alterna consulta rápida', async () => {
    const user = userEvent.setup();
    const onAlternar = jest.fn();

    renderizar(
      <TarjetaLibro
        libro={LIBRO_BASE}
        enConsultaRapida={false}
        onAlternarConsultaRapida={onAlternar}
      />
    );

    expect(screen.getByTestId('libro-titulo')).toHaveTextContent('Dune');
    expect(screen.getByTestId('libro-isbn')).toHaveTextContent(
      '978-84-663-5377-9'
    );
    expect(screen.getByTestId('libro-prestatario')).toHaveTextContent(
      'Camila Rojas Fuentes'
    );

    await user.click(screen.getByTestId('btn-consulta-rapida-dune'));
    expect(onAlternar).toHaveBeenCalledWith(LIBRO_BASE);
  });

  test('muestra aviso cuando no tiene copias prestadas actualmente', () => {
    renderizar(
      <TarjetaLibro
        libro={{ ...LIBRO_BASE, copiasPrestadas: 0, usuariosPrestamoActual: [] }}
        enConsultaRapida={true}
        onAlternarConsultaRapida={() => {}}
      />
    );

    expect(screen.getByTestId('libro-sin-prestamos')).toBeInTheDocument();
    expect(screen.getByTestId('btn-consulta-rapida-dune')).toHaveTextContent(
      'En consulta rápida'
    );
  });
});
