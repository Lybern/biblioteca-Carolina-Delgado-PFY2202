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
      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
        enConsultaRapida
          ? 'border-amber-300 bg-amber-400 text-indigo-950'
          : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
      } ${className}`.trim()}
      {...props}
    >
      {enConsultaRapida ? textoActivo : textoInactivo}
    </button>
  );
}
