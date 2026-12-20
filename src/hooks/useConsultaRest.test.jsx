import { act, renderHook, waitFor } from '@testing-library/react';
import { useConsultaRest } from './useConsultaRest';

describe('hooks/useConsultaRest', () => {
  test('resuelve datos exitosos y permite recargar', async () => {
    const ejecutar = jest
      .fn()
      .mockResolvedValueOnce({ total: 1 })
      .mockResolvedValueOnce({ total: 2 });

    const { result } = renderHook(() =>
      useConsultaRest(ejecutar, { clave: 'prueba', datosIniciales: null })
    );

    expect(result.current.cargando).toBe(true);

    await waitFor(() => {
      expect(result.current.cargando).toBe(false);
    });
    expect(result.current.datos).toEqual({ total: 1 });
    expect(result.current.error).toBe('');

    act(() => {
      result.current.recargar();
    });

    await waitFor(() => {
      expect(result.current.datos).toEqual({ total: 2 });
    });
    expect(ejecutar).toHaveBeenCalledTimes(2);
  });

  test('captura errores HTTP con estado por defecto 500 e ignora AbortError', async () => {
    const errorAbort = new Error('Cancelada');
    errorAbort.name = 'AbortError';

    const ejecutarAbort = jest.fn().mockRejectedValue(errorAbort);
    const { result: resAbort } = renderHook(() =>
      useConsultaRest(ejecutarAbort)
    );
    expect(resAbort.current.error).toBe('');

    const ejecutarError = jest.fn().mockRejectedValue(new Error('Fallo general'));
    const { result: resError } = renderHook(() =>
      useConsultaRest(ejecutarError, { clave: 'fallo' })
    );

    await waitFor(() => {
      expect(resError.current.cargando).toBe(false);
    });
    expect(resError.current.error).toBe('Fallo general');
    expect(resError.current.codigoError).toBe(500);
  });
});
