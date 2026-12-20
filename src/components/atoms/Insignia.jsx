import { ESTILOS_INSIGNIA } from '../../constants/biblioteca';

// ---------------------------------------------------------------------------
// Átomo: Insignia semántica para géneros literarios, disponibilidad y estados.
// Consume los estilos desde la constante única ESTILOS_INSIGNIA.
// ---------------------------------------------------------------------------

export default function Insignia({
  texto,
  tipo = 'Neutral',
  className = '',
  ...props
}) {
  const estilos = ESTILOS_INSIGNIA[tipo] || ESTILOS_INSIGNIA.Neutral;

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-3 py-0.5 text-xs sm:text-sm font-semibold leading-5 ${estilos} ${className}`.trim()}
      {...props}
    >
      {texto}
    </span>
  );
}
