import { delay, http, HttpResponse } from 'msw';
import {
  REST_LIBROS_ENDPOINT,
  REST_RESUMEN_ENDPOINT,
} from '../../config/endpoints';
import { OPCION_TODOS } from '../../constants/biblioteca';
import {
  consultarLibrosPorGenero,
  obtenerResumenBiblioteca,
} from '../utils/consultasBiblioteca';
import { calcularRetraso } from '../utils/latencia';

// ---------------------------------------------------------------------------
// Manejadores REST simulados con MSW.
// Cada endpoint se registra una sola vez usando las constantes de endpoints.js,
// evitando rutas duplicadas o coincidencias ambiguas con comodines.
// ---------------------------------------------------------------------------

function evaluarErrorSimulado(url, recurso) {
  const codigo = url.searchParams.get('error');

  if (codigo === '404') {
    return HttpResponse.json(
      {
        mensaje: `No se encontró el recurso solicitado (${recurso}) en el servidor de la biblioteca (404).`,
      },
      { status: 404 }
    );
  }

  if (codigo === '500') {
    return HttpResponse.json(
      {
        mensaje: `El servidor de la biblioteca experimentó un error interno al consultar ${recurso} (500).`,
      },
      { status: 500 }
    );
  }

  return null;
}

export const restHandlers = [
  http.get(REST_RESUMEN_ENDPOINT, async ({ request }) => {
    const url = new URL(request.url);
    const respuestaError = evaluarErrorSimulado(url, 'el resumen general');

    await delay(
      respuestaError ? 150 : calcularRetraso('rest-resumen', 140, 40)
    );

    if (respuestaError) {
      return respuestaError;
    }

    return HttpResponse.json(obtenerResumenBiblioteca(), { status: 200 });
  }),

  http.get(REST_LIBROS_ENDPOINT, async ({ request }) => {
    const url = new URL(request.url);
    const respuestaError = evaluarErrorSimulado(url, 'el catálogo de libros');

    await delay(respuestaError ? 150 : calcularRetraso('rest-libros', 160, 40));

    if (respuestaError) {
      return respuestaError;
    }

    const genero = url.searchParams.get('genero') || OPCION_TODOS;
    const busqueda = url.searchParams.get('busqueda') || '';
    const resultado = consultarLibrosPorGenero(genero, busqueda);

    return HttpResponse.json(resultado, { status: 200 });
  }),
];
