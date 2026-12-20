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
  // Géneros literarios
  Ficción: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  'Ciencia Ficción': 'bg-cyan-100 text-cyan-800 border-cyan-200',
  Fantasía: 'bg-violet-100 text-violet-800 border-violet-200',
  Historia: 'bg-amber-100 text-amber-900 border-amber-200',
  Misterio: 'bg-rose-100 text-rose-800 border-rose-200',
  Ensayo: 'bg-emerald-100 text-emerald-800 border-emerald-200',

  // Estados de préstamo
  [ESTADOS_PRESTAMO.VIGENTE]:
    'bg-emerald-100 text-emerald-800 border-emerald-200',
  [ESTADOS_PRESTAMO.PROXIMO_VENCIMIENTO]:
    'bg-amber-100 text-amber-900 border-amber-200',
  [ESTADOS_PRESTAMO.VENCIDO]: 'bg-rose-100 text-rose-800 border-rose-200',

  // Disponibilidad de copias
  Disponible: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Sin copias': 'bg-rose-100 text-rose-800 border-rose-200',
  Neutral: 'bg-slate-100 text-slate-700 border-slate-200',
});

export const COLORES_PORTADA_GENERO = Object.freeze({
  Ficción: 'from-indigo-900 via-indigo-800 to-slate-900',
  'Ciencia Ficción': 'from-cyan-900 via-sky-900 to-slate-900',
  Fantasía: 'from-violet-900 via-purple-900 to-slate-900',
  Historia: 'from-amber-900 via-stone-800 to-slate-900',
  Misterio: 'from-rose-950 via-slate-900 to-slate-950',
  Ensayo: 'from-emerald-900 via-teal-900 to-slate-900',
});

export const CLASES_BASE_BOTON =
  'inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2';

export const VARIANTES_BOTON = Object.freeze({
  primary:
    'bg-indigo-700 hover:bg-indigo-800 text-white border border-indigo-700 shadow-sm',
  secondary:
    'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300',
  surface:
    'bg-white hover:bg-slate-100 text-slate-800 border border-slate-300',
  ghost:
    'bg-transparent hover:bg-slate-100 text-slate-700 border border-transparent',
  accent:
    'bg-amber-400 hover:bg-amber-300 text-indigo-950 border border-amber-400 font-extrabold shadow-sm',
  heroOutline:
    'bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold',
  warningOutline:
    'bg-white hover:bg-amber-100 text-amber-950 border border-amber-300',
  simulation:
    'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300',
  simulationActive:
    'bg-rose-600 hover:bg-rose-700 text-white border border-rose-600 shadow-sm',
});
