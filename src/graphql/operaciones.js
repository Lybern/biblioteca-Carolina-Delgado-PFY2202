import { gql } from '@apollo/client';

// ---------------------------------------------------------------------------
// Operaciones GraphQL de solo lectura para "Lecturas para Todos".
// ---------------------------------------------------------------------------

export const OBTENER_USUARIOS_CON_PRESTAMOS = gql`
  query ObtenerUsuariosConPrestamos($simularError: Boolean = false) {
    usuarios(simularError: $simularError) {
      id
      nombre
      codigoSocio
      correo
      telefono
      fechaRegistro
      totalPrestamosActivos
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          id
          titulo
          autor
          isbn
          genero
        }
      }
    }
  }
`;

export const OBTENER_DETALLE_LIBRO = gql`
  query ObtenerDetalleLibro($id: ID!, $simularError: Boolean = false) {
    libro(id: $id, simularError: $simularError) {
      id
      titulo
      autor
      isbn
      genero
      anio
      editorial
      sinopsis
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      disponible
      usuariosPrestamoActual {
        prestamoId
        usuarioId
        nombreUsuario
        codigoSocio
        correo
        fechaPrestamo
        fechaDevolucion
        estado
      }
    }
  }
`;

export const OBTENER_DETALLE_USUARIO = gql`
  query ObtenerDetalleUsuario($id: ID!, $simularError: Boolean = false) {
    usuario(id: $id, simularError: $simularError) {
      id
      nombre
      codigoSocio
      correo
      telefono
      fechaRegistro
      totalPrestamosActivos
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          id
          titulo
          autor
          isbn
          genero
        }
      }
    }
  }
`;
