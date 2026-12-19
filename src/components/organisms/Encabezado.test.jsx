import { screen } from '@testing-library/react';
import { useBibliotecaStore } from '../../store/useBibliotecaStore';
import { renderizar } from '../../test/render';
import Encabezado from './Encabezado';

describe('organisms/Encabezado', () => {
  test('refleja en vivo los contadores de consulta rápida y filtros activos desde Zustand', () => {
    useBibliotecaStore.getState().setGeneroSeleccionado('Ficción');
    useBibliotecaStore.getState().alternarConsultaRapida({
      id: 'dune',
      titulo: 'Dune',
      autor: 'Frank Herbert',
      genero: 'Ciencia Ficción',
    });

    renderizar(<Encabezado />);

    expect(screen.getByTestId('marca-biblioteca')).toHaveTextContent(
      'Lecturas para Todos'
    );
    expect(screen.getByTestId('badge-filtros-activos')).toHaveTextContent(
      '1 filtro activo'
    );
    expect(screen.getByTestId('badge-consulta-rapida')).toHaveTextContent(
      'Consulta rápida: 1'
    );
  });
});
