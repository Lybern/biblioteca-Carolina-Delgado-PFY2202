import { screen } from '@testing-library/react';
import { renderizar } from '../../test/render';
import EnlaceBoton from './EnlaceBoton';

describe('atoms/EnlaceBoton', () => {
  test('renderiza un enlace SPA con la ruta destino y la variante solicitada', () => {
    renderizar(
      <EnlaceBoton to="/libros" variant="accent">
        Explorar catálogo
      </EnlaceBoton>
    );

    const enlace = screen.getByRole('link', { name: 'Explorar catálogo' });
    expect(enlace).toHaveAttribute('href', '/libros');
    expect(enlace.className).toContain('bg-amber-400');
  });

  test('usa primary como variante de respaldo ante variante desconocida', () => {
    renderizar(
      <EnlaceBoton to="/usuarios" variant="inexistente">
        Ver socios
      </EnlaceBoton>
    );

    const enlace = screen.getByRole('link', { name: 'Ver socios' });
    expect(enlace.className).toContain('bg-indigo-700');
  });
});
