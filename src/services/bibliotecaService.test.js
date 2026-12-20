import { http, HttpResponse } from 'msw';
import {
  REST_LIBROS_ENDPOINT,
  REST_RESUMEN_ENDPOINT,
} from '../config/endpoints';
import { server } from '../mocks/server';
import { obtenerLibros, obtenerResumenBiblioteca } from './bibliotecaService';

describe('services/bibliotecaService (REST)', () => {
  test('obtiene el resumen general de la biblioteca vía GET /api/resumen', async () => {
    const resumen = await obtenerResumenBiblioteca();

    expect(resumen.totalLibros).toBe(32);
    expect(resumen.maxLibrosPorGenero).toBe(10);
    expect(resumen.copiasDisponibles + resumen.copiasPrestadas).toBe(
      resumen.totalCopias
    );
  });

  test('obtiene el catálogo de libros aplicando el máximo de 10 libros en Ficción', async () => {
    const respuesta = await obtenerLibros({ genero: 'Ficción' });

    expect(respuesta.generoAplicado).toBe('Ficción');
    expect(respuesta.totalEnGenero).toBe(12);
    expect(respuesta.libros).toHaveLength(10);
    expect(respuesta.limiteAplicado).toBe(true);
  });

  test('envía parámetro busqueda vía REST para localizar títulos más allá del tope de 10', async () => {
    const respuesta = await obtenerLibros({
      genero: 'Ficción',
      busqueda: 'La tregua',
    });

    expect(respuesta.libros).toHaveLength(1);
    expect(respuesta.libros[0].titulo).toBe('La tregua');
  });

  test('propaga el mensaje JSON y el código HTTP en errores 404 y 500', async () => {
    await expect(obtenerLibros({ tipoError: '404' })).rejects.toMatchObject({
      status: 404,
      message: expect.stringContaining('404'),
    });

    await expect(
      obtenerResumenBiblioteca({ tipoError: '500' })
    ).rejects.toMatchObject({
      status: 500,
      message: expect.stringContaining('500'),
    });
  });

  test('usa mensaje de respaldo cuando una respuesta de error no devuelve JSON', async () => {
    server.use(
      http.get(REST_LIBROS_ENDPOINT, () => new HttpResponse('Fallo plano', { status: 502 }))
    );

    await expect(obtenerLibros()).rejects.toMatchObject({
      status: 502,
      message: expect.stringContaining('502'),
    });
  });

  test('normaliza errores de red TypeError a estado HTTP 503 preservando cause', async () => {
    server.use(http.get(REST_RESUMEN_ENDPOINT, () => HttpResponse.error()));

    try {
      await obtenerResumenBiblioteca();
      throw new Error('Debió fallar con error de red 503');
    } catch (err) {
      expect(err.status).toBe(503);
      expect(err.message).toMatch(/No fue posible conectar/i);
      expect(err.cause).toBeInstanceOf(TypeError);
    }
  });

  test('propaga AbortError cuando la solicitud es cancelada con AbortController', async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(
      obtenerLibros({ signal: controller.signal })
    ).rejects.toMatchObject({
      name: 'AbortError',
    });
  });
});
