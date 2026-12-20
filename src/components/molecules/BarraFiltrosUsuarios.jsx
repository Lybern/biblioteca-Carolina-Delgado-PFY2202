import {
  LISTA_ESTADOS_PRESTAMO,
  OPCION_TODOS,
} from '../../constants/biblioteca';
import Boton from '../atoms/Boton';
import CampoTexto from '../atoms/CampoTexto';
import Selector from '../atoms/Selector';

// ---------------------------------------------------------------------------
// Molécula: Barra de filtros para la vista de usuarios y préstamos envuelta
// en el landmark nativo <search>.
// ---------------------------------------------------------------------------

const OPCIONES_ESTADO = [
  { valor: OPCION_TODOS, etiqueta: 'Todos los estados' },
  ...LISTA_ESTADOS_PRESTAMO.map((estado) => ({
    valor: estado,
    etiqueta: estado,
  })),
];

export default function BarraFiltrosUsuarios({
  busqueda,
  onCambioBusqueda,
  estadoSeleccionado,
  onCambioEstado,
  cantidadFiltrosActivos,
  onLimpiarFiltros,
  totalUsuarios,
  totalPrestamosVisibles,
}) {
  return (
    <search
      aria-label="Filtrar usuarios y préstamos"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <CampoTexto
          id="busqueda-usuarios"
          label="Buscar por nombre de usuario, título, autor o ISBN"
          type="search"
          value={busqueda}
          onChange={(e) => onCambioBusqueda(e.target.value)}
          placeholder="Ej: Camila Rojas, Dune, 978-84..."
          data-testid="input-busqueda-usuarios"
          className="md:col-span-8"
        />

        <Selector
          id="estado-prestamo"
          label="Estado de préstamo"
          value={estadoSeleccionado}
          onChange={(e) => onCambioEstado(e.target.value)}
          opciones={OPCIONES_ESTADO}
          data-testid="select-estado-prestamo"
          className="md:col-span-4"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
        <p
          data-testid="contador-resultados-usuarios"
          className="text-xs sm:text-sm font-semibold text-slate-600 m-0"
        >
          {totalUsuarios}{' '}
          {totalUsuarios === 1 ? 'usuario visible' : 'usuarios visibles'} ·{' '}
          {totalPrestamosVisibles}{' '}
          {totalPrestamosVisibles === 1 ? 'préstamo activo' : 'préstamos activos'}
        </p>

        {cantidadFiltrosActivos > 0 && (
          <Boton
            variant="secondary"
            onClick={onLimpiarFiltros}
            data-testid="btn-limpiar-filtros-usuarios"
          >
            Limpiar filtros ({cantidadFiltrosActivos})
          </Boton>
        )}
      </div>
    </search>
  );
}
