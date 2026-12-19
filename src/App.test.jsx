import { screen } from '@testing-library/react';
import App from './App';
import { renderizar } from './test/render';

// ---------------------------------------------------------------------------
// Pruebas enfocadas en la tabla declarativa de rutas y Layout Route (<Outlet />).
// Los flujos completos multi-pantalla se cubren exclusivamente en Cypress E2E
// para evitar solapamiento entre pruebas unitarias y End-to-End.
// ---------------------------------------------------------------------------

describe('App — Tabla de enrutamiento y Layout Route', () => {
  test('monta la portada dentro de PlantillaPrincipal en la ruta "/"', async () => {
    renderizar(<App />, { initialEntries: ['/'], conApollo: true });

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Biblioteca.*Lecturas para Todos/i,
      })
    ).toBeInTheDocument();
  });

  test('resuelve una ruta no registrada con PaginaNoEncontrada dentro del layout', () => {
    renderizar(<App />, {
      initialEntries: ['/ruta-inexistente'],
      conApollo: true,
    });

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByTestId('pagina-404')).toBeInTheDocument();
  });
});
