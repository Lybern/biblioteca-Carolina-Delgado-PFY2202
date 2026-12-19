import {
  CLAVE_STORAGE_BIBLIOTECA,
  ESTADOS_PRESTAMO,
  MAX_CONSULTA_RAPIDA,
  OPCION_TODOS,
} from '../constants/biblioteca';
import {
  selectCantidadFiltrosLibrosActivos,
  selectCantidadFiltrosUsuariosActivos,
  useBibliotecaStore,
} from './useBibliotecaStore';

describe('store/useBibliotecaStore (Zustand + localStorage)', () => {
  test('actualiza filtros de libros, persiste en localStorage y calcula filtros activos', () => {
    const store = useBibliotecaStore.getState();

    store.setGeneroSeleccionado('Ficción');
    // Invocar de nuevo el mismo género no produce cambios innecesarios
    store.setGeneroSeleccionado('Ficción');
    store.setBusquedaLibros('Borges');
    store.setSoloDisponibles(true);
    store.setOrdenLibros('disponibles');

    const estadoActual = useBibliotecaStore.getState();
    expect(estadoActual.generoSeleccionado).toBe('Ficción');
    expect(estadoActual.busquedaLibros).toBe('Borges');
    expect(estadoActual.soloDisponibles).toBe(true);
    expect(estadoActual.ordenLibros).toBe('disponibles');
    expect(selectCantidadFiltrosLibrosActivos(estadoActual)).toBe(4);

    // Verifica persistencia efectiva en localStorage
    const guardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE_BIBLIOTECA));
    expect(guardado.state.generoSeleccionado).toBe('Ficción');
    expect(guardado.state.busquedaLibros).toBe('Borges');

    useBibliotecaStore.getState().limpiarFiltrosLibros();
    expect(selectCantidadFiltrosLibrosActivos(useBibliotecaStore.getState())).toBe(
      0
    );
  });

  test('actualiza y limpia filtros de usuarios y préstamos', () => {
    const store = useBibliotecaStore.getState();
    store.setBusquedaUsuarios('Camila');
    store.setFiltroEstadoPrestamo(ESTADOS_PRESTAMO.VENCIDO);

    const estado = useBibliotecaStore.getState();
    expect(selectCantidadFiltrosUsuariosActivos(estado)).toBe(2);

    store.limpiarFiltrosUsuarios();
    expect(useBibliotecaStore.getState().busquedaUsuarios).toBe('');
    expect(useBibliotecaStore.getState().filtroEstadoPrestamo).toBe(
      OPCION_TODOS
    );
    expect(
      selectCantidadFiltrosUsuariosActivos(useBibliotecaStore.getState())
    ).toBe(0);
  });

  test('gestiona consulta rápida (agregar, quitar, límite máximo y vaciado)', () => {
    const store = useBibliotecaStore.getState();

    expect(store.alternarConsultaRapida(null)).toBe(false);

    for (let i = 1; i <= MAX_CONSULTA_RAPIDA + 2; i += 1) {
      const agregado = useBibliotecaStore.getState().alternarConsultaRapida({
        id: `libro-${i}`,
        titulo: `Libro ${i}`,
        autor: `Autor ${i}`,
        genero: 'Ficción',
      });
      expect(agregado).toBe(true);
    }

    expect(useBibliotecaStore.getState().librosConsultaRapida).toHaveLength(
      MAX_CONSULTA_RAPIDA
    );

    const quitado = useBibliotecaStore.getState().alternarConsultaRapida({
      id: `libro-${MAX_CONSULTA_RAPIDA + 2}`,
    });
    expect(quitado).toBe(false);
    expect(useBibliotecaStore.getState().librosConsultaRapida).toHaveLength(
      MAX_CONSULTA_RAPIDA - 1
    );

    useBibliotecaStore.getState().limpiarConsultaRapida();
    expect(useBibliotecaStore.getState().librosConsultaRapida).toHaveLength(0);
  });

  test('reiniciarPreferencias restablece todos los filtros y consulta rápida', () => {
    const store = useBibliotecaStore.getState();
    store.setGeneroSeleccionado('Historia');
    store.setBusquedaUsuarios('Mateo');
    store.setGeneroSeleccionado('');
    store.setBusquedaLibros(null);
    store.setOrdenLibros('');
    store.setFiltroEstadoPrestamo('');
    store.alternarConsultaRapida({
      id: 'dune',
      titulo: 'Dune',
      autor: 'Frank Herbert',
      genero: 'Ciencia Ficción',
    });

    useBibliotecaStore.getState().reiniciarPreferencias();
    const final = useBibliotecaStore.getState();
    expect(final.generoSeleccionado).toBe(OPCION_TODOS);
    expect(final.busquedaUsuarios).toBe('');
    expect(final.librosConsultaRapida).toEqual([]);
  });
});
