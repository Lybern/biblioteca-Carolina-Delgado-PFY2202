import { ApolloProvider } from '@apollo/client/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App';
import { apolloClient } from './graphql/client';
import './index.css';

// ---------------------------------------------------------------------------
// Punto de entrada de la aplicación.
// Arranca Mock Service Worker (MSW) antes del primer renderizado para que
// ninguna petición REST o GraphQL escape de la simulación, y monta los
// proveedores globales ApolloProvider y BrowserRouter (react-router v7).
// ---------------------------------------------------------------------------

async function iniciarAplicacion() {
  const mocksHabilitados =
    import.meta.env.DEV || import.meta.env.VITE_MSW_ENABLED !== 'false';

  if (mocksHabilitados) {
    const { worker } = await import('./mocks/browser');

    await worker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: {
        url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
        options: { scope: import.meta.env.BASE_URL },
      },
    });
  }

  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ApolloProvider client={apolloClient}>
        <BrowserRouter basename={basename}>
          <App />
        </BrowserRouter>
      </ApolloProvider>
    </StrictMode>
  );
}

iniciarAplicacion().catch((error) => {
  console.error('No se pudo iniciar la aplicación:', error);

  const rootElement = document.getElementById('root');
  if (rootElement) {
    rootElement.textContent =
      'No se pudo iniciar la aplicación. Revisa la consola del navegador.';
  }
});
