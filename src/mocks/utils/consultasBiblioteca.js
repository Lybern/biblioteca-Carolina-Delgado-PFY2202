import {
  GENEROS_LITERARIOS,
  MAX_LIBROS_POR_GENERO,
  OPCION_TODOS,
} from '../../constants/biblioteca';
import { coincideAlgunCampo, normalizarTexto } from '../../utils/texto';
import { LIBROS_SEMILLA } from '../data/librosSemilla';
import { PRESTAMOS_SEMILLA } from '../data/prestamosSemilla';
import { USUARIOS_SEMILLA } from '../data/usuariosSemilla';

// ---------------------------------------------------------------------------
// Motor de consultas puras sobre los datos semilla de la biblioteca.
// Tanto los endpoints REST como las queries GraphQL consumen estas mismas
// funciones para garantizar 100 % de consistencia en copias y préstamos.
// ---------------------------------------------------------------------------

const usuariosPorId = new Map(USUARIOS_SEMILLA.map((u) => [u.id, u]));
const librosPorId = new Map(LIBROS_SEMILLA.map((l) => [l.id, l]));

/**
 * Enriquecimiento de un libro con conteo exacto de copias prestadas/disponibles
 * y listado de usuarios que mantienen copias actualmente prestadas.
 */
export function enriquecerLibro(libro) {
  const prestamosDelLibro = PRESTAMOS_SEMILLA.filter(
    (prestamo) => prestamo.libroId === libro.id
  );

  const usuariosPrestamoActual = prestamosDelLibro
    .map((prestamo) => {
      const usuario = usuariosPorId.get(prestamo.usuarioId);
      if (!usuario) {
        return null;
      }
      return {
        prestamoId: prestamo.id,
        usuarioId: usuario.id,
        nombreUsuario: usuario.nombre,
        codigoSocio: usuario.codigoSocio,
        correo: usuario.correo,
        fechaPrestamo: prestamo.fechaPrestamo,
        fechaDevolucion: prestamo.fechaDevolucion,
        estado: prestamo.estado,
      };
    })
    .filter(Boolean);

  const copiasPrestadas = usuariosPrestamoActual.length;
  const copiasDisponibles = Math.max(0, libro.copiasTotales - copiasPrestadas);

  return {
    ...libro,
    copiasPrestadas,
    copiasDisponibles,
    disponible: copiasDisponibles > 0,
    usuariosPrestamoActual,
  };
}

/**
 * Filtra el catálogo por género literario (y búsqueda opcional previa al tope)
 * aplicando siempre el tope estricto de MAX_LIBROS_POR_GENERO (10) por género.
 */
export function consultarLibrosPorGenero(
  generoSolicitado = OPCION_TODOS,
  busqueda = ''
) {
  const generoLimpio = (generoSolicitado || OPCION_TODOS).trim();
  const busquedaLimpia = typeof busqueda === 'string' ? busqueda.trim() : '';
  const terminoNormalizado = normalizarTexto(busquedaLimpia);

  const filtrarPorTermino = (lista) => {
    if (!terminoNormalizado) {
      return lista;
    }
    return lista.filter((libro) =>
      coincideAlgunCampo(
        [libro.titulo, libro.autor, libro.isbn, libro.genero, libro.editorial],
        terminoNormalizado
      )
    );
  };

  const esTodos =
    !generoLimpio ||
    normalizarTexto(generoLimpio) === normalizarTexto(OPCION_TODOS);

  if (!esTodos) {
    const generoOficial =
      GENEROS_LITERARIOS.find(
        (g) => normalizarTexto(g) === normalizarTexto(generoLimpio)
      ) || generoLimpio;

    const librosDelGenero = filtrarPorTermino(
      LIBROS_SEMILLA.filter(
        (libro) =>
          normalizarTexto(libro.genero) === normalizarTexto(generoOficial)
      )
    );

    const librosLimitados = librosDelGenero
      .slice(0, MAX_LIBROS_POR_GENERO)
      .map(enriquecerLibro);

    return {
      libros: librosLimitados,
      totalMostrados: librosLimitados.length,
      totalEnGenero: librosDelGenero.length,
      limitePorGenero: MAX_LIBROS_POR_GENERO,
      limiteAplicado: librosDelGenero.length > MAX_LIBROS_POR_GENERO,
      generoAplicado: generoOficial,
      busquedaAplicada: busquedaLimpia,
      generosDisponibles: [...GENEROS_LITERARIOS],
    };
  }

  // En vista "Todos", aplica la búsqueda y respeta un máximo de 10 libros por género
  const librosAgrupados = [];
  let totalCoincidentes = 0;
  let limiteAplicado = false;

  for (const genero of GENEROS_LITERARIOS) {
    const delGenero = filtrarPorTermino(
      LIBROS_SEMILLA.filter((libro) => libro.genero === genero)
    );
    totalCoincidentes += delGenero.length;
    if (delGenero.length > MAX_LIBROS_POR_GENERO) {
      limiteAplicado = true;
    }
    librosAgrupados.push(
      ...delGenero.slice(0, MAX_LIBROS_POR_GENERO).map(enriquecerLibro)
    );
  }

  return {
    libros: librosAgrupados,
    totalMostrados: librosAgrupados.length,
    totalEnGenero: totalCoincidentes,
    limitePorGenero: MAX_LIBROS_POR_GENERO,
    limiteAplicado,
    generoAplicado: OPCION_TODOS,
    busquedaAplicada: busquedaLimpia,
    generosDisponibles: [...GENEROS_LITERARIOS],
  };
}

/**
 * Obtiene la ficha completa de un libro por su ID (consumido por GraphQL).
 */
export function obtenerDetalleLibroPorId(id) {
  const idNormalizado = normalizarTexto(id);
  const libro = LIBROS_SEMILLA.find(
    (item) => normalizarTexto(item.id) === idNormalizado
  );
  return libro ? enriquecerLibro(libro) : null;
}

/**
 * Enriquecimiento de un usuario junto con sus libros solicitados en préstamo.
 */
export function enriquecerUsuario(usuario) {
  const prestamos = PRESTAMOS_SEMILLA.filter(
    (prestamo) => prestamo.usuarioId === usuario.id
  )
    .map((prestamo) => {
      const libro = librosPorId.get(prestamo.libroId);
      if (!libro) {
        return null;
      }
      return {
        id: prestamo.id,
        fechaPrestamo: prestamo.fechaPrestamo,
        fechaDevolucion: prestamo.fechaDevolucion,
        estado: prestamo.estado,
        libro: {
          id: libro.id,
          titulo: libro.titulo,
          autor: libro.autor,
          isbn: libro.isbn,
          genero: libro.genero,
        },
      };
    })
    .filter(Boolean);

  return {
    ...usuario,
    totalPrestamosActivos: prestamos.length,
    prestamos,
  };
}

/**
 * Obtiene el padrón completo de usuarios con sus préstamos (consumido por GraphQL).
 */
export function obtenerUsuariosConPrestamos() {
  return USUARIOS_SEMILLA.map(enriquecerUsuario);
}

/**
 * Obtiene el detalle de un usuario por su ID (consumido por GraphQL).
 */
export function obtenerDetalleUsuarioPorId(id) {
  const idNormalizado = normalizarTexto(id);
  const usuario = USUARIOS_SEMILLA.find(
    (item) => normalizarTexto(item.id) === idNormalizado
  );
  return usuario ? enriquecerUsuario(usuario) : null;
}

/**
 * Genera indicadores globales de la biblioteca consistentes con el catálogo
 * completo y el registro de préstamos activos (consumido por REST).
 */
export function obtenerResumenBiblioteca() {
  const librosEnriquecidos = LIBROS_SEMILLA.map(enriquecerLibro);
  const totalCopias = librosEnriquecidos.reduce(
    (acc, l) => acc + l.copiasTotales,
    0
  );
  const copiasPrestadas = librosEnriquecidos.reduce(
    (acc, l) => acc + l.copiasPrestadas,
    0
  );
  const copiasDisponibles = librosEnriquecidos.reduce(
    (acc, l) => acc + l.copiasDisponibles,
    0
  );

  const usuariosConPrestamos = obtenerUsuariosConPrestamos();
  const usuariosConPrestamosActivos = usuariosConPrestamos.filter(
    (u) => u.totalPrestamosActivos > 0
  ).length;

  const conteoPorGenero = GENEROS_LITERARIOS.map((genero) => {
    const librosDelGenero = librosEnriquecidos.filter(
      (l) => l.genero === genero
    );
    return {
      genero,
      totalLibros: librosDelGenero.length,
      mostrablesPorLimite: Math.min(
        librosDelGenero.length,
        MAX_LIBROS_POR_GENERO
      ),
      copiasDisponibles: librosDelGenero.reduce(
        (acc, l) => acc + l.copiasDisponibles,
        0
      ),
      copiasPrestadas: librosDelGenero.reduce(
        (acc, l) => acc + l.copiasPrestadas,
        0
      ),
    };
  });

  return {
    totalLibros: LIBROS_SEMILLA.length,
    totalCopias,
    copiasDisponibles,
    copiasPrestadas,
    totalUsuarios: USUARIOS_SEMILLA.length,
    usuariosConPrestamosActivos,
    totalPrestamosActivos: PRESTAMOS_SEMILLA.length,
    maxLibrosPorGenero: MAX_LIBROS_POR_GENERO,
    generosDisponibles: [...GENEROS_LITERARIOS],
    conteoPorGenero,
  };
}
