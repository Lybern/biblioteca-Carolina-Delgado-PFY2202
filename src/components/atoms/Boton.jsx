// ---------------------------------------------------------------------------
// Átomo: Botón reutilizable con variantes visuales Tailwind y foco accesible.
// ---------------------------------------------------------------------------

const VARIANTES = {
  primary:
    'bg-indigo-700 hover:bg-indigo-800 text-white border border-indigo-700 shadow-sm',
  secondary:
    'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300',
  ghost:
    'bg-transparent hover:bg-slate-100 text-slate-700 border border-transparent',
  simulation:
    'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300',
  simulationActive:
    'bg-rose-600 hover:bg-rose-700 text-white border border-rose-600 shadow-sm',
};

export default function Boton({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  ...props
}) {
  const estilosVariante = VARIANTES[variant] || VARIANTES.primary;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${estilosVariante} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
