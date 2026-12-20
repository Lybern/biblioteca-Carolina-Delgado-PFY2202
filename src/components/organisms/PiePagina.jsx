// ---------------------------------------------------------------------------
// Organismo: Pie de página institucional.
// ---------------------------------------------------------------------------

export default function PiePagina() {
  return (
    <footer className="mt-auto border-t border-[#E6DDD1] bg-[#F4EFE6] py-6 text-xs text-[#7A685E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className="m-0 font-serif text-sm font-semibold text-[#3B2E28]">
          Biblioteca &ldquo;Lecturas para Todos&rdquo;
        </p>
        <p className="m-0">
          © 2026 Lecturas para Todos · Catálogo, Disponibilidad y Préstamos
        </p>
      </div>
    </footer>
  );
}
