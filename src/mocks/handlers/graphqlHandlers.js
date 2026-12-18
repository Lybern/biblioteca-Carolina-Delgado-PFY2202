import { delay, graphql, HttpResponse } from 'msw';
import { GRAPHQL_ENDPOINT } from '../../config/endpoints';
import {
  obtenerDetalleLibroPorId,
  obtenerDetalleUsuarioPorId,
  obtenerUsuariosConPrestamos,
} from '../utils/consultasBiblioteca';
import { calcularRetraso } from '../utils/latencia';

// ---------------------------------------------------------------------------
// Manejadores GraphQL simulados con MSW.
// Atienden consultas relacionales anidadas de usuarios con sus libros prestados
// y fichas detalladas de libros y socios usando la misma fuente semilla que REST.
// ---------------------------------------------------------------------------

const apiGraphql = graphql.link(GRAPHQL_ENDPOINT);

function respuestaErrorGraphql(mensaje) {
  return HttpResponse.json({
    errors: [
      {
        message: mensaje,
        extensions: { code: 'ERROR_SIMULADO' },
      },
    ],
  });
}

export const graphqlHandlers = [
  apiGraphql.query('ObtenerUsuariosConPrestamos', async ({ variables }) => {
    const { simularError = false } = variables || {};

    await delay(
      simularError ? 150 : calcularRetraso('gql-usuarios-prestamos', 160, 40)
    );

    if (simularError) {
      return respuestaErrorGraphql(
        'No fue posible obtener el listado de usuarios y préstamos desde el servicio GraphQL.'
      );
    }

    return HttpResponse.json({
      data: {
        usuarios: obtenerUsuariosConPrestamos(),
      },
    });
  }),

  apiGraphql.query('ObtenerDetalleLibro', async ({ variables }) => {
    const { id, simularError = false } = variables || {};

    await delay(
      simularError ? 150 : calcularRetraso(`gql-libro-${id}`, 160, 40)
    );

    if (simularError) {
      return respuestaErrorGraphql(
        'No fue posible obtener el detalle del libro y sus copias prestadas desde GraphQL.'
      );
    }

    return HttpResponse.json({
      data: {
        libro: obtenerDetalleLibroPorId(id),
      },
    });
  }),

  apiGraphql.query('ObtenerDetalleUsuario', async ({ variables }) => {
    const { id, simularError = false } = variables || {};

    await delay(
      simularError ? 150 : calcularRetraso(`gql-usuario-${id}`, 160, 40)
    );

    if (simularError) {
      return respuestaErrorGraphql(
        'No fue posible consultar los préstamos del usuario seleccionado desde GraphQL.'
      );
    }

    return HttpResponse.json({
      data: {
        usuario: obtenerDetalleUsuarioPorId(id),
      },
    });
  }),
];
