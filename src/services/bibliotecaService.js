import {
  REST_LIBROS_ENDPOINT,
  REST_RESUMEN_ENDPOINT,
} from '../config/endpoints';
import { OPCION_TODOS } from '../constants/biblioteca';

// ---------------------------------------------------------------------------
// Capa de consumo REST para "Lecturas para Todos" (operaciones solo lectura).
// Utiliza URLSearchParams para construir parámetros seguros, soporta cancelación
// mediante AbortSignal, propaga mensajes JSON del servidor y normaliza fallos
// de conectividad (TypeError) en HTTP 503 preservando la causa original.
// ---------------------------------------------------------------------------

async function ejecutarGetJson(url, signal, contextoError) {
  try {
    const respuesta = await fetch(url, { signal });

    if (!respuesta.ok) {
      const cuerpoError = await respuesta.json().catch(() => null);
      const mensajeServidor =
        cuerpoError?.mensaje ||
        cuerpoError?.message ||
        `No fue posible consultar ${contextoError} (código ${respuesta.status}).`;

      const errorHttp = new Error(mensajeServidor);
      errorHttp.status = respuesta.status;
      throw errorHttp;
    }

    return await respuesta.json();
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw err;
    }
    if (err instanceof TypeError) {
      const errorRed = new Error(
        `No fue posible conectar con el servicio de ${contextoError}. Verifica tu conexión e intenta nuevamente.`,
        { cause: err }
      );
      errorRed.status = 503;
      throw errorRed;
    }
    throw err;
  }
}

/**
 * Consulta los indicadores globales de la biblioteca (GET /api/resumen).
 */
export async function obtenerResumenBiblioteca({
  tipoError = '',
  signal,
} = {}) {
  const params = new URLSearchParams();
  if (tipoError) {
    params.set('error', tipoError);
  }

  const query = params.toString();
  const url = query
    ? `${REST_RESUMEN_ENDPOINT}?${query}`
    : REST_RESUMEN_ENDPOINT;

  return ejecutarGetJson(url, signal, 'el resumen de la biblioteca');
}

/**
 * Consulta el listado de libros filtrado por género literario (y búsqueda
 * opcional previa al límite de 10 por género) vía REST (GET /api/libros).
 */
export async function obtenerLibros({
  genero = OPCION_TODOS,
  busqueda = '',
  tipoError = '',
  signal,
} = {}) {
  const params = new URLSearchParams();
  if (genero && genero !== OPCION_TODOS) {
    params.set('genero', genero);
  }
  const busquedaLimpia = typeof busqueda === 'string' ? busqueda.trim() : '';
  if (busquedaLimpia) {
    params.set('busqueda', busquedaLimpia);
  }
  if (tipoError) {
    params.set('error', tipoError);
  }

  const query = params.toString();
  const url = query ? `${REST_LIBROS_ENDPOINT}?${query}` : REST_LIBROS_ENDPOINT;

  return ejecutarGetJson(url, signal, 'el catálogo de libros');
}
