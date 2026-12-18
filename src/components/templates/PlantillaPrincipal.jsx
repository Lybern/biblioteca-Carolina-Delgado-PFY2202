import { Outlet } from 'react-router';
import BarraLateral from '../organisms/BarraLateral';
import Encabezado from '../organisms/Encabezado';
import PiePagina from '../organisms/PiePagina';

// ---------------------------------------------------------------------------
// Plantilla (Template — Atomic Design): Layout principal responsivo en 3 cortes
// (móvil, tablet y escritorio) montado como Layout Route con <Outlet />.
// Separa la estructura visual compartida de la tabla de rutas en App.jsx.
// ---------------------------------------------------------------------------

export default function PlantillaPrincipal() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-indigo-700 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Saltar al contenido principal
      </a>

      <Encabezado />

      <div className="max-w-7xl mx-auto w-full px-4 py-6 sm:py-8 flex flex-col lg:flex-row gap-6 items-start flex-1">
        <BarraLateral />

        <main id="contenido-principal" className="flex-1 w-full min-w-0">
          <Outlet />
        </main>
      </div>

      <PiePagina />
    </div>
  );
}
