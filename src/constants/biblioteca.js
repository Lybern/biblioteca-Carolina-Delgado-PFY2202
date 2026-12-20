// ---------------------------------------------------------------------------
// Constantes compartidas del dominio Biblioteca "Lecturas para Todos".
// Fuente única de verdad para géneros literarios, límite máximo por género,
// estados de préstamo, estilos Tailwind de insignias y opciones de orden.
// Evita duplicaciones entre componentes UI, estado global y backend mock.
// ---------------------------------------------------------------------------

export const MAX_LIBROS_POR_GENERO = 10;
export const OPCION_TODOS = 'Todos';
export const MAX_CONSULTA_RAPIDA = 6;
export const CLAVE_STORAGE_BIBLIOTECA = 'lecturas-para-todos-estado';

export const GENEROS_LITERARIOS = Object.freeze([
  'Ficción',
  'Ciencia Ficción',
  'Fantasía',
  'Historia',
  'Misterio',
  'Ensayo',
]);

export const ESTADOS_PRESTAMO = Object.freeze({
  VIGENTE: 'Vigente',
  PROXIMO_VENCIMIENTO: 'Próximo a vencer',
  VENCIDO: 'Vencido',
});

export const LISTA_ESTADOS_PRESTAMO = Object.freeze(
  Object.values(ESTADOS_PRESTAMO)
);

export const OPCIONES_ORDEN_LIBROS = Object.freeze([
  { valor: 'titulo', etiqueta: 'Título (A–Z)' },
  { valor: 'disponibles', etiqueta: 'Más copias disponibles' },
  { valor: 'prestadas', etiqueta: 'Más copias prestadas' },
]);

export const ESTILOS_INSIGNIA = Object.freeze({
  // Géneros literarios (paleta cálida de librería editorial con alto contraste)
  Ficción: 'bg-[#F4E4D7] text-[#662D18] border-[#DFBDA7]',
  'Ciencia Ficción': 'bg-[#E1ECEC] text-[#1D4349] border-[#BBD3D5]',
  Fantasía: 'bg-[#F2DFE2] text-[#68232F] border-[#DDB8BF]',
  Historia: 'bg-[#F4E7CF] text-[#694414] border-[#E0C89B]',
  Misterio: 'bg-[#EAE4DD] text-[#3B312B] border-[#D0C4B8]',
  Ensayo: 'bg-[#E3ECE0] text-[#284429] border-[#C1D4B8]',

  // Estados de préstamo
  [ESTADOS_PRESTAMO.VIGENTE]:
    'bg-[#E1EDE2] text-[#1E462A] border-[#BBD6BE]',
  [ESTADOS_PRESTAMO.PROXIMO_VENCIMIENTO]:
    'bg-[#F8E8CB] text-[#70440D] border-[#E3C48E]',
  [ESTADOS_PRESTAMO.VENCIDO]: 'bg-[#F6DDDD] text-[#782422] border-[#E1B1AE]',

  // Disponibilidad de copias
  Disponible: 'bg-[#E1EDE2] text-[#1E462A] border-[#BBD6BE]',
  'Sin copias': 'bg-[#F6DDDD] text-[#782422] border-[#E1B1AE]',
  Neutral: 'bg-[#ECE6DE] text-[#43362F] border-[#D5C9BC]',
});

export const COLORES_PORTADA_GENERO = Object.freeze({
  Ficción: 'from-[#6B3A26] via-[#532C1D] to-[#361C13]',
  'Ciencia Ficción': 'from-[#2A4A52] via-[#1F383F] to-[#16262B]',
  Fantasía: 'from-[#662D3B] via-[#4D202C] to-[#32151D]',
  Historia: 'from-[#6D512A] via-[#533D1F] to-[#362713]',
  Misterio: 'from-[#443C38] via-[#312B28] to-[#211D1B]',
  Ensayo: 'from-[#3B523B] via-[#2C3F2D] to-[#1D2B1E]',
});

export const DESCRIPCION_GENERO = Object.freeze({
  Ficción: 'Narrativa latinoamericana y novelas fundamentales',
  'Ciencia Ficción': 'Mundos posibles, distopías y futuros especulativos',
  Fantasía: 'Relatos míticos, reinos y aventuras atemporales',
  Historia: 'Procesos históricos, memoria y crónicas sociales',
  Misterio: 'Enigmas clásicos, suspenso y novela policial',
  Ensayo: 'Pensamiento crítico, literatura y reflexión cultural',
});

export const CLASES_BASE_BOTON =
  'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A4D30] focus-visible:ring-offset-2';

export const VARIANTES_BOTON = Object.freeze({
  primary:
    'bg-[#2C221E] hover:bg-[#43332C] text-[#FAF7F2] border border-[#2C221E]',
  secondary:
    'bg-[#F3ECE3] hover:bg-[#E8DDD0] text-[#3A2D27] border border-[#DDD1C4]',
  surface:
    'bg-white hover:bg-[#F7F2EA] text-[#3A2D27] border border-[#DDD1C4]',
  ghost:
    'bg-transparent hover:bg-[#F3ECE3] text-[#5C4B42] border border-transparent',
  accent:
    'bg-[#9A4D30] hover:bg-[#823E24] text-[#FAF7F2] border border-[#9A4D30] font-semibold',
  heroOutline:
    'bg-white/15 hover:bg-white/25 text-white border border-white/40 backdrop-blur-sm',
  warningOutline:
    'bg-white hover:bg-[#F9EEDB] text-[#7D561E] border border-[#E5D3AF]',
  simulation:
    'bg-[#F9F2E7] hover:bg-[#F2E4CE] text-[#7D561E] border border-[#E2CDA7]',
  simulationActive:
    'bg-[#8E2F2C] hover:bg-[#732320] text-white border border-[#8E2F2C]',
});
