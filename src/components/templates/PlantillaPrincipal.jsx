import { Outlet } from 'react-router';
import BarraLateral from '../organisms/BarraLateral';
import Encabezado from '../organisms/Encabezado';
import PiePagina from '../organisms/PiePagina';

// ---------------------------------------------------------------------------
// Plantilla (Template — Atomic Design): Layout editorial cálido y responsivo
// montado como Layout Route con <Outlet />. Ubica la navegación en cabecera
// horizontal para aprovechar todo el ancho de lectura en catálogo y fichas.
// ---------------------------------------------------------------------------

export default function PlantillaPrincipal() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2C221E]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#2C221E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF7F2]"
      >
        Saltar al contenido principal
      </a>

      <Encabezado />
      <BarraLateral />

      <main
        id="contenido-principal"
        className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-7 sm:py-10 flex-1 min-w-0"
      >
        <Outlet />
      </main>

      <PiePagina />
    </div>
  );
}
