import { coincideAlgunCampo, normalizarTexto } from './texto';

describe('utils/texto', () => {
  test('normaliza acentos, mayúsculas y espacios', () => {
    expect(normalizarTexto('  Ficción Crónica  ')).toBe('ficcion cronica');
    expect(normalizarTexto('Gabriel García Márquez')).toBe(
      'gabriel garcia marquez'
    );
  });

  test('protege contra null, undefined y valores numéricos sin lanzar error', () => {
    expect(normalizarTexto(null)).toBe('');
    expect(normalizarTexto(undefined)).toBe('');
    expect(normalizarTexto(97884)).toBe('97884');
  });

  test('coincideAlgunCampo tolera campos nulos y término vacío', () => {
    expect(coincideAlgunCampo([null, undefined, 'Dune'], '')).toBe(true);
    expect(
      coincideAlgunCampo([null, 'Cien años de soledad', undefined], 'anos')
    ).toBe(true);
    expect(coincideAlgunCampo([null, 'Dune'], 'cortazar')).toBe(false);
  });
});
