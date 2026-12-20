import {
  consultarLibrosPorGenero,
  obtenerDetalleLibroPorId,
  obtenerDetalleUsuarioPorId,
  obtenerResumenBiblioteca,
  obtenerUsuariosConPrestamos,
} from './consultasBiblioteca';

describe('mocks/utils/consultasBiblioteca', () => {
  test('limita estrictamente a un máximo de 10 libros por cada género en Todos y en Ficción', () => {
    const ficcion = consultarLibrosPorGenero('Ficción');
    expect(ficcion.totalEnGenero).toBe(12);
    expect(ficcion.libros).toHaveLength(10);
    expect(ficcion.limiteAplicado).toBe(true);

    const todos = consultarLibrosPorGenero('Todos');
    const conteoPorGenero = todos.libros.reduce((acc, libro) => {
      acc[libro.genero] = (acc[libro.genero] || 0) + 1;
      return acc;
    }, {});

    for (const cantidad of Object.values(conteoPorGenero)) {
      expect(cantidad).toBeLessThanOrEqual(10);
    }
    expect(todos.limiteAplicado).toBe(true);
  });

  test('mantiene consistencia exacta entre resumen global, libros y préstamos de usuarios', () => {
    const resumen = obtenerResumenBiblioteca();
    const usuarios = obtenerUsuariosConPrestamos();
    const totalPrestamosDesdeUsuarios = usuarios.reduce(
      (acc, u) => acc + u.totalPrestamosActivos,
      0
    );

    expect(resumen.copiasPrestadas).toBe(totalPrestamosDesdeUsuarios);
    expect(resumen.totalPrestamosActivos).toBe(totalPrestamosDesdeUsuarios);
    expect(resumen.copiasDisponibles + resumen.copiasPrestadas).toBe(
      resumen.totalCopias
    );
  });

  test('aplica búsqueda por texto antes del tope de 10 libros por género', () => {
    const resultado = consultarLibrosPorGenero('Ficción', 'La tregua');
    expect(resultado.libros).toHaveLength(1);
    expect(resultado.libros[0].titulo).toBe('La tregua');
    expect(resultado.limiteAplicado).toBe(false);
  });

  test('retorna null para identificadores inexistentes de libros o usuarios', () => {
    expect(obtenerDetalleLibroPorId('no-existe')).toBeNull();
    expect(obtenerDetalleUsuarioPorId('no-existe')).toBeNull();
  });
});
