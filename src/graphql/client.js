import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { GRAPHQL_ENDPOINT } from '../config/endpoints';

// ---------------------------------------------------------------------------
// Configuración centralizada de Apollo Client v4.
// addTypename: false evita advertencias frente a respuestas simuladas por MSW
// que no inyectan el campo interno __typename de servidores GraphQL reales.
// ---------------------------------------------------------------------------

export function crearClienteApollo() {
  return new ApolloClient({
    link: new HttpLink({ uri: GRAPHQL_ENDPOINT }),
    cache: new InMemoryCache({
      addTypename: false,
    }),
  });
}

export const apolloClient = crearClienteApollo();
