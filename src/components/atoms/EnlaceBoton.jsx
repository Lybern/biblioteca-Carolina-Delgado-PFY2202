import { Link } from 'react-router';
import { CLASES_BASE_BOTON, VARIANTES_BOTON } from '../../constants/biblioteca';

// ---------------------------------------------------------------------------
// Átomo: Enlace SPA (<Link> de react-router v7) con las mismas variantes
// visuales de Boton para evitar duplicación de clases Tailwind en navegación.
// ---------------------------------------------------------------------------

export default function EnlaceBoton({
  to,
  children,
  variant = 'primary',
  className = '',
  ...props
}) {
  const estilosVariante = VARIANTES_BOTON[variant] || VARIANTES_BOTON.primary;

  return (
    <Link
      to={to}
      className={`${CLASES_BASE_BOTON} no-underline ${estilosVariante} ${className}`.trim()}
      {...props}
    >
      {children}
    </Link>
  );
}
