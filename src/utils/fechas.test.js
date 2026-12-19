import { formatearFecha } from './fechas';

describe('utils/fechas', () => {
  test('formatea fechas ISO sin desfase de zona horaria', () => {
    const resultado = formatearFecha('2026-12-05');
    expect(resultado).toMatch(/05/);
    expect(resultado).toMatch(/dic/i);
    expect(resultado).toMatch(/2026/);
  });

  test('devuelve "Sin fecha" para valores vacíos o no textuales', () => {
    expect(formatearFecha('')).toBe('Sin fecha');
    expect(formatearFecha(null)).toBe('Sin fecha');
    expect(formatearFecha(undefined)).toBe('Sin fecha');
  });

  test('devuelve la cadena original cuando no cumple formato ISO o representa una fecha imposible', () => {
    expect(formatearFecha('15/12/2026')).toBe('15/12/2026');
    expect(formatearFecha('2026-02-31')).toBe('2026-02-31');
  });
});
