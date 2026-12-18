import { graphqlHandlers } from './graphqlHandlers';
import { restHandlers } from './restHandlers';

// ---------------------------------------------------------------------------
// Composición unificada de interceptores REST y GraphQL para browser y server.
// ---------------------------------------------------------------------------
export const handlers = [...restHandlers, ...graphqlHandlers];
