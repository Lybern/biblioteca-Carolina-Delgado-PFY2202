import { useSearchParams } from 'react-router';
import { useModoDebug } from './useModoDebug';

// ---------------------------------------------------------------------------
// Hook centralizado para la simulación y recuperación de errores GraphQL.
// Evita duplicar el manejo de `?error=graphql` y `?debug=true` en las vistas
// que consumen Apollo Client (UsuariosPrestamos, DetalleLibro y DetalleUsuario).
// ---------------------------------------------------------------------------

export function useSimulacionErrorGraphql() {
  const [searchParams, setSearchParams] = useSearchParams();
  const simularError = searchParams.get('error') === 'graphql';
  const { modoDebug, mostrarControlesPrueba, construirRuta } =
    useModoDebug(simularError);

  const activarSimulacionError = () => {
    setSearchParams(
      modoDebug ? { debug: 'true', error: 'graphql' } : { error: 'graphql' }
    );
  };

  const limpiarSimulacionError = () => {
    setSearchParams(modoDebug ? { debug: 'true' } : {});
  };

  const crearManejadorReintento = (refetch) => () => {
    if (simularError) {
      limpiarSimulacionError();
    } else if (typeof refetch === 'function') {
      refetch();
    }
  };

  return {
    simularError,
    modoDebug,
    mostrarControlesPrueba,
    construirRuta,
    activarSimulacionError,
    limpiarSimulacionError,
    crearManejadorReintento,
  };
}
