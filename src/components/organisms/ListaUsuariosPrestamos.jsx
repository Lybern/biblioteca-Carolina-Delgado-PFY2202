import EstadoVacio from '../molecules/EstadoVacio';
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
      <EstadoVacio
        testId="sin-resultados-usuarios"
        mensaje="No se encontraron usuarios o préstamos que coincidan con la búsqueda."
        textoAccion="Limpiar filtros"
        onAccion={onLimpiarFiltros}
        testIdAccion="btn-limpiar-vacio-usuarios"
      />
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
