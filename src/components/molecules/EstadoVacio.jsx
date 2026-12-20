import Boton from '../atoms/Boton';
import EnlaceBoton from '../atoms/EnlaceBoton';

// ---------------------------------------------------------------------------
// Molécula: Estado vacío o recurso no encontrado reutilizable.
// Soporta tono "neutral" (sin coincidencias en filtros) y tono "alerta"
// (identificador inexistente en vistas de detalle GraphQL).
// ---------------------------------------------------------------------------

export default function EstadoVacio({
  titulo = '',
  mensaje,
  tono = 'neutral',
  textoAccion = '',
  onAccion = null,
  testIdAccion,
  rutaAccion = '',
  textoRutaAccion = '',
  testId,
}) {
  const esAlerta = tono === 'alerta';

  return (
    <div
      role={esAlerta ? 'alert' : undefined}
      data-testid={testId}
      className={
        esAlerta
          ? 'rounded-2xl border border-amber-300 bg-amber-50 p-6 text-sm text-amber-950 shadow-sm'
          : 'rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm'
      }
    >
      {titulo && (
        <h2 className="text-base font-extrabold m-0 mb-1">{titulo}</h2>
      )}

      <p
        className={
          esAlerta
            ? 'm-0 mb-4 text-amber-900'
            : 'text-sm font-semibold text-slate-600 m-0 mb-3'
        }
      >
        {mensaje}
      </p>

      {onAccion && textoAccion && (
        <Boton
          variant="secondary"
          onClick={onAccion}
          data-testid={testIdAccion}
        >
          {textoAccion}
        </Boton>
      )}

      {rutaAccion && textoRutaAccion && (
        <EnlaceBoton
          to={rutaAccion}
          variant={esAlerta ? 'warningOutline' : 'secondary'}
        >
          {textoRutaAccion}
        </EnlaceBoton>
      )}
    </div>
  );
}
