// ---------------------------------------------------------------------------
// Endpoints únicos de REST y GraphQL basados en BASE_URL de Vite.
// Se comparten entre servicios REST, Apollo Client y handlers MSW para evitar
// rutas duplicadas o coincidencias ambiguas.
// ---------------------------------------------------------------------------

const base = import.meta.env.BASE_URL || '/';

export const GRAPHQL_ENDPOINT = `${base}graphql`;
export const REST_LIBROS_ENDPOINT = `${base}api/libros`;
export const REST_RESUMEN_ENDPOINT = `${base}api/resumen`;
