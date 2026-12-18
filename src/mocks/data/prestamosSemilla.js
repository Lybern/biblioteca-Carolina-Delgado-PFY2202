import { ESTADOS_PRESTAMO } from '../../constants/biblioteca';

// ---------------------------------------------------------------------------
// Registro relacional semilla de préstamos activos.
// Cada préstamo enlaza un usuarioId con un libroId junto a sus fechas de
// préstamo y devolución. Es la única fuente de verdad desde la que se calculan
// copiasPrestadas, copiasDisponibles y los prestatarios de cada libro.
//
// Nota: "cien-anos-de-soledad" tiene copiasTotales = 2 y 2 préstamos activos,
// quedando intencionalmente con 0 copias disponibles para probar el estado
// "Sin copias" y el filtro de disponibilidad.
// ---------------------------------------------------------------------------

export const PRESTAMOS_SEMILLA = Object.freeze([
  {
    id: 'pres-001',
    usuarioId: 'usr-camila-rojas',
    libroId: 'cien-anos-de-soledad',
    fechaPrestamo: '2026-12-02',
    fechaDevolucion: '2026-12-23',
    estado: ESTADOS_PRESTAMO.VIGENTE,
  },
  {
    id: 'pres-002',
    usuarioId: 'usr-camila-rojas',
    libroId: 'dune',
    fechaPrestamo: '2026-12-06',
    fechaDevolucion: '2026-12-20',
    estado: ESTADOS_PRESTAMO.PROXIMO_VENCIMIENTO,
  },
  {
    id: 'pres-003',
    usuarioId: 'usr-camila-rojas',
    libroId: 'el-infinito-en-un-junco',
    fechaPrestamo: '2026-12-10',
    fechaDevolucion: '2026-12-28',
    estado: ESTADOS_PRESTAMO.VIGENTE,
  },
  {
    id: 'pres-004',
    usuarioId: 'usr-mateo-valenzuela',
    libroId: 'cien-anos-de-soledad',
    fechaPrestamo: '2026-11-28',
    fechaDevolucion: '2026-12-15',
    estado: ESTADOS_PRESTAMO.VENCIDO,
  },
  {
    id: 'pres-005',
    usuarioId: 'usr-mateo-valenzuela',
    libroId: 'sapiens',
    fechaPrestamo: '2026-12-05',
    fechaDevolucion: '2026-12-26',
    estado: ESTADOS_PRESTAMO.VIGENTE,
  },
  {
    id: 'pres-006',
    usuarioId: 'usr-valentina-morales',
    libroId: 'la-casa-de-los-espiritus',
    fechaPrestamo: '2026-12-08',
    fechaDevolucion: '2026-12-29',
    estado: ESTADOS_PRESTAMO.VIGENTE,
  },
  {
    id: 'pres-007',
    usuarioId: 'usr-valentina-morales',
    libroId: 'el-hobbit',
    fechaPrestamo: '2026-12-04',
    fechaDevolucion: '2026-12-21',
    estado: ESTADOS_PRESTAMO.PROXIMO_VENCIMIENTO,
  },
  {
    id: 'pres-008',
    usuarioId: 'usr-diego-contreras',
    libroId: 'el-nombre-de-la-rosa',
    fechaPrestamo: '2026-12-09',
    fechaDevolucion: '2026-12-30',
    estado: ESTADOS_PRESTAMO.VIGENTE,
  },
  {
    id: 'pres-009',
    usuarioId: 'usr-diego-contreras',
    libroId: 'fundacion',
    fechaPrestamo: '2026-12-01',
    fechaDevolucion: '2026-12-16',
    estado: ESTADOS_PRESTAMO.VENCIDO,
  },
  {
    id: 'pres-010',
    usuarioId: 'usr-fernanda-castillo',
    libroId: 'historia-minima-de-chile',
    fechaPrestamo: '2026-12-11',
    fechaDevolucion: '2026-12-31',
    estado: ESTADOS_PRESTAMO.VIGENTE,
  },
  {
    id: 'pres-011',
    usuarioId: 'usr-fernanda-castillo',
    libroId: 'la-sombra-del-viento',
    fechaPrestamo: '2026-12-07',
    fechaDevolucion: '2026-12-21',
    estado: ESTADOS_PRESTAMO.PROXIMO_VENCIMIENTO,
  },
  {
    id: 'pres-012',
    usuarioId: 'usr-sebastian-herrera',
    libroId: 'el-nombre-del-viento',
    fechaPrestamo: '2026-12-12',
    fechaDevolucion: '2027-01-02',
    estado: ESTADOS_PRESTAMO.VIGENTE,
  },
  {
    id: 'pres-013',
    usuarioId: 'usr-sebastian-herrera',
    libroId: 'una-habitacion-propia',
    fechaPrestamo: '2026-12-13',
    fechaDevolucion: '2027-01-03',
    estado: ESTADOS_PRESTAMO.VIGENTE,
  },
]);
