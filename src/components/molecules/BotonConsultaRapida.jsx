// ---------------------------------------------------------------------------
// Molécula: Botón reutilizable para guardar o quitar un libro de la lista
// global de "Consulta rápida" (Zustand + localStorage).
// Reutilizado en TarjetaLibro y DetalleLibro evitando duplicación visual.
// ---------------------------------------------------------------------------

export default function BotonConsultaRapida({
  enConsultaRapida = false,
  onClick,
  textoActivo = 'En consulta rápida',
  textoInactivo = 'Guardar consulta',
  className = '',
  ...props
}) {
  return (
    <button
      type="button"
      aria-pressed={enConsultaRapida}
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6B89C] ${
        enConsultaRapida
          ? 'border-[#E6B89C] bg-[#FAF7F2] text-[#2C221E]'
          : 'border-white/30 bg-white/10 text-[#FAF7F2] hover:bg-white/20'
      } ${className}`.trim()}
      {...props}
    >
      {enConsultaRapida ? textoActivo : textoInactivo}
    </button>
  );
}
