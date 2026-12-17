import { useSearchParams } from 'react-router';

// ---------------------------------------------------------------------------
// Hook centralizado para modo depuración y controles de simulación de errores.
// Evita duplicar la lectura de `import.meta.env.DEV` y `?debug=true` en
// múltiples páginas y componentes de navegación.
// ---------------------------------------------------------------------------

export function esEntornoDesarrollo() {
  const dev = import.meta.env.DEV;
  return dev === true || dev === 'true';
}

export function useModoDebug(forzarMostrar = false) {
  const [searchParams] = useSearchParams();
  const modoDebug = searchParams.get('debug') === 'true';
  const mostrarControlesPrueba =
    esEntornoDesarrollo() || modoDebug || Boolean(forzarMostrar);

  const construirRuta = (rutaBase) => {
    if (!modoDebug) {
      return rutaBase;
    }
    const separador = rutaBase.includes('?') ? '&' : '?';
    return `${rutaBase}${separador}debug=true`;
  };

  return {
    modoDebug,
    mostrarControlesPrueba,
    construirRuta,
  };
}
