// ---------------------------------------------------------------------------
// Organismo: Pie de página institucional.
// ---------------------------------------------------------------------------

export default function PiePagina() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white py-5 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className="m-0 font-semibold text-slate-700">
          Biblioteca &ldquo;Lecturas para Todos&rdquo; — Panel de Consulta
        </p>
        <p className="m-0">
          Desarrollo Frontend II (PFY2202) · React, Tailwind CSS, Zustand, MSW,
          REST y GraphQL
        </p>
      </div>
    </footer>
  );
}
