import Boton from '../atoms/Boton';
import TarjetaUsuarioPrestamo from '../molecules/TarjetaUsuarioPrestamo';

// ---------------------------------------------------------------------------
// Organismo: Listado de usuarios y sus libros prestados (GraphQL).
// ---------------------------------------------------------------------------

export default function ListaUsuariosPrestamos({
  usuarios,
  onLimpiarFiltros,
  construirRuta,
}) {
  if (usuarios.length === 0) {
    return (
      <div
        data-testid="sin-resultados-usuarios"
        className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      >
        <p className="text-sm font-semibold text-slate-600 m-0 mb-3">
          No se encontraron usuarios o préstamos que coincidan con la búsqueda.
        </p>
        <Boton
          variant="secondary"
          onClick={onLimpiarFiltros}
          data-testid="btn-limpiar-vacio-usuarios"
        >
          Limpiar filtros
        </Boton>
      </div>
    );
  }

  return (
    <div data-testid="lista-usuarios" className="flex flex-col gap-5">
      {usuarios.map((usuario) => (
        <TarjetaUsuarioPrestamo
          key={usuario.id}
          usuario={usuario}
          construirRuta={construirRuta}
        />
      ))}
    </div>
  );
}
