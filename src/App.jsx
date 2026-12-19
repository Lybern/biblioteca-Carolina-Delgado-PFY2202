import { Route, Routes } from 'react-router';
import PlantillaPrincipal from './components/templates/PlantillaPrincipal';
import CatalogoLibros from './pages/CatalogoLibros';
import DetalleLibro from './pages/DetalleLibro';
import DetalleUsuario from './pages/DetalleUsuario';
import Inicio from './pages/Inicio';
import PaginaNoEncontrada from './pages/PaginaNoEncontrada';
import UsuariosPrestamos from './pages/UsuariosPrestamos';

// ---------------------------------------------------------------------------
// Definición declarativa de rutas con react-router v7.
// Emplea una Layout Route (PlantillaPrincipal con <Outlet />) para separar
// limpiamente la estructura visual compartida de la tabla de rutas SPA.
// Entrada directa sin pantalla de login conforme al alcance del caso.
// ---------------------------------------------------------------------------

export default function App() {
  return (
    <Routes>
      <Route element={<PlantillaPrincipal />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/libros" element={<CatalogoLibros />} />
        <Route path="/libros/:id" element={<DetalleLibro />} />
        <Route path="/usuarios" element={<UsuariosPrestamos />} />
        <Route path="/usuarios/:id" element={<DetalleUsuario />} />
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Route>
    </Routes>
  );
}
