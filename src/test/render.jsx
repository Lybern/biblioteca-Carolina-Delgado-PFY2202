import { ApolloProvider } from '@apollo/client/react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { crearClienteApollo } from '../graphql/client';

/**
 * Renderiza un componente encapsulado en MemoryRouter (y ApolloProvider opcional
 * con instancia aislada de caché) preservando el contexto ante `rerender`.
 */
export function renderizar(
  ui,
  { initialEntries = ['/'], conApollo = false } = {}
) {
  const cliente = conApollo ? crearClienteApollo() : null;

  function Wrapper({ children }) {
    const contenido = conApollo ? (
      <ApolloProvider client={cliente}>{children}</ApolloProvider>
    ) : (
      children
    );
    return (
      <MemoryRouter initialEntries={initialEntries}>{contenido}</MemoryRouter>
    );
  }

  return render(ui, { wrapper: Wrapper });
}
