import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router';
import { renderizar } from '../../test/render';
import PlantillaPrincipal from './PlantillaPrincipal';

describe('templates/PlantillaPrincipal', () => {
  test('renderiza header, navegación, footer y el contenido hijo en Outlet', () => {
    renderizar(
      <Routes>
        <Route element={<PlantillaPrincipal />}>
          <Route path="/" element={<h1 data-testid="vista-hija">Vista Hija</h1>} />
        </Route>
      </Routes>
    );

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toContainElement(
      screen.getByTestId('vista-hija')
    );
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
