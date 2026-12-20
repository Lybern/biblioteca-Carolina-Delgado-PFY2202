import { CLASES_BASE_BOTON, VARIANTES_BOTON } from '../../constants/biblioteca';

// ---------------------------------------------------------------------------
// Átomo: Botón reutilizable con variantes visuales Tailwind y foco accesible.
// Comparte sus variantes visuales con EnlaceBoton desde constants/biblioteca.js.
// ---------------------------------------------------------------------------

export default function Boton({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  className = '',
  ...props
}) {
  const estilosVariante = VARIANTES_BOTON[variant] || VARIANTES_BOTON.primary;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${CLASES_BASE_BOTON} disabled:opacity-50 disabled:cursor-not-allowed ${estilosVariante} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
