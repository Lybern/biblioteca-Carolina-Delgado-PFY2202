import Boton from '../atoms/Boton';

// ---------------------------------------------------------------------------
// Molécula: Controles reutilizables de simulación y restauración de errores
// GraphQL en modo desarrollo o ?debug=true (UsuariosPrestamos, DetalleLibro
// y DetalleUsuario).
// ---------------------------------------------------------------------------

export default function ControlesErrorGraphql({
  mostrar = false,
  simularError = false,
  onSimular,
  onRestaurar,
  testIdSimular,
  testIdRestaurar,
}) {
  if (!mostrar) {
    return null;
  }

  if (simularError) {
    return (
      <Boton
        variant="simulationActive"
        onClick={onRestaurar}
        data-testid={testIdRestaurar}
      >
        Restaurar consulta
      </Boton>
    );
  }

  return (
    <Boton
      variant="simulation"
      onClick={onSimular}
      data-testid={testIdSimular}
    >
      Simular error GraphQL
    </Boton>
  );
}
