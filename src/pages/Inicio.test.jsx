import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { Route, Routes } from 'react-router';
import { REST_RESUMEN_ENDPOINT } from '../config/endpoints';
import { server } from '../mocks/server';
import { useBibliotecaStore } from '../store/useBibliotecaStore';
import { renderizar } from '../test/render';
import Inicio from './Inicio';

describe('pages/Inicio', () => {
  test('carga KPIs desde REST y permite saltar al catálogo pre-filtrando un género en Zustand', async () => {
    const user = userEvent.setup();

    renderizar(
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/libros" element={<div data-testid="destino-libros">Catálogo</div>} />
      </Routes>
    );

    expect(await screen.findByTestId('kpi-total-libros')).toHaveTextContent('32');
    expect(screen.getByTestId('kpi-copias-prestadas')).toHaveTextContent('13');

    await user.click(screen.getByTestId('acceso-genero-Ficción'));
    expect(useBibliotecaStore.getState().generoSeleccionado).toBe('Ficción');
    expect(screen.getByTestId('destino-libros')).toBeInTheDocument();
  });

  test('muestra alerta de error REST y recupera los datos al reintentar', async () => {
    const user = userEvent.setup();
    server.use(
      http.get(
        REST_RESUMEN_ENDPOINT,
        () =>
          HttpResponse.json(
            { mensaje: 'Error temporal del resumen' },
            { status: 500 }
          ),
        { once: true }
      )
    );

    renderizar(<Inicio />);

    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      'Error temporal del resumen'
    );

    await user.click(screen.getByTestId('btn-reintentar'));
    await waitFor(() => {
      expect(screen.getByTestId('kpi-total-libros')).toHaveTextContent('32');
    });
  });
});
