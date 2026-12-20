import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { REST_LIBROS_ENDPOINT } from '../config/endpoints';
import { server } from '../mocks/server';
import { useBibliotecaStore } from '../store/useBibliotecaStore';
import { renderizar } from '../test/render';
import CatalogoLibros from './CatalogoLibros';

describe('pages/CatalogoLibros (REST)', () => {
  test('filtra por género Ficción mostrando máximo 10 de 12 libros y aplica filtros locales', async () => {
    const user = userEvent.setup();

    renderizar(<CatalogoLibros />, { initialEntries: ['/libros'] });

    // Carga inicial "Todos": 30 libros (10 de Ficción + 20 de otros 5 géneros)
    expect(await screen.findAllByTestId('libro-card')).toHaveLength(30);

    // Filtrado por Ficción vía REST: límite estricto de 10 libros sobre 12 en catálogo
    await user.click(screen.getByTestId('filtro-genero-Ficción'));
    await waitFor(() => {
      expect(screen.getAllByTestId('libro-card')).toHaveLength(10);
    });
    expect(screen.getByTestId('aviso-limite-genero')).toHaveTextContent(
      /12 títulos registrados.*máximo permitido de 10 libros/i
    );

    // Solo disponibles excluye "Cien años de soledad" (0 copias disponibles)
    await user.click(screen.getByTestId('checkbox-solo-disponibles'));
    expect(screen.getAllByTestId('libro-card')).toHaveLength(9);

    // Orden por disponibles y por prestadas
    await user.selectOptions(
      screen.getByTestId('select-orden-libros'),
      'disponibles'
    );
    await user.selectOptions(
      screen.getByTestId('select-orden-libros'),
      'prestadas'
    );

    // Búsqueda sin resultados y limpieza
    await user.type(screen.getByTestId('input-busqueda-libros'), 'InexistenteXYZ');
    expect(screen.getByTestId('sin-resultados-libros')).toBeInTheDocument();

    await user.click(screen.getByTestId('btn-limpiar-vacio-libros'));
    await waitFor(() => {
      expect(screen.getAllByTestId('libro-card')).toHaveLength(30);
    });
  });

  test('simula errores REST 404 y 500 con recuperación diferenciada y guarda consulta rápida', async () => {
    const user = userEvent.setup();

    renderizar(<CatalogoLibros />, { initialEntries: ['/libros'] });
    expect(await screen.findAllByTestId('libro-card')).toHaveLength(30);

    // Guardar en consulta rápida (Zustand)
    await user.click(screen.getByTestId('btn-consulta-rapida-dune'));
    expect(useBibliotecaStore.getState().librosConsultaRapida).toHaveLength(1);

    // Simular 404 -> ofrece Restablecer catálogo
    await user.click(screen.getByTestId('btn-simular-404'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      'Recurso no disponible (404)'
    );
    await user.click(screen.getByTestId('btn-restablecer'));
    await waitFor(() => {
      expect(screen.getAllByTestId('libro-card')).toHaveLength(30);
    });

    // Simular 500 -> conserva último catálogo en memoria y ofrece Reintentar
    await user.click(screen.getByTestId('btn-simular-500'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      'Incidencia en el servicio (500)'
    );
    expect(
      screen.getByText(/último catálogo consultado en memoria/i)
    ).toBeInTheDocument();

    await user.click(screen.getByTestId('btn-reintentar'));
    await waitFor(() => {
      expect(screen.queryByTestId('alerta-error')).not.toBeInTheDocument();
    });
  });

  test('descarta automáticamente un error simulado si otro componente reinicia el género en Zustand', async () => {
    const user = userEvent.setup();

    renderizar(<CatalogoLibros />, { initialEntries: ['/libros'] });
    expect(await screen.findAllByTestId('libro-card')).toHaveLength(30);

    await user.click(screen.getByTestId('filtro-genero-Historia'));
    await waitFor(() => {
      expect(screen.getAllByTestId('libro-card')).toHaveLength(4);
    });

    await user.click(screen.getByTestId('btn-simular-500'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      'Incidencia en el servicio (500)'
    );

    // Simula el clic en "Restablecer sesión" desde BarraLateral
    act(() => {
      useBibliotecaStore.getState().reiniciarPreferencias();
    });

    await waitFor(() => {
      expect(screen.queryByTestId('alerta-error')).not.toBeInTheDocument();
      expect(screen.getAllByTestId('libro-card')).toHaveLength(30);
    });
  });

  test('encuentra libros más allá del tope de 10 al buscar por texto en el backend mock', async () => {
    const user = userEvent.setup();

    renderizar(<CatalogoLibros />, { initialEntries: ['/libros'] });
    expect(await screen.findAllByTestId('libro-card')).toHaveLength(30);

    await user.click(screen.getByTestId('filtro-genero-Ficción'));
    await waitFor(() => {
      expect(screen.getAllByTestId('libro-card')).toHaveLength(10);
    });

    await user.type(screen.getByTestId('input-busqueda-libros'), 'La tregua');
    await waitFor(() => {
      expect(screen.getAllByTestId('libro-card')).toHaveLength(1);
      expect(screen.getByTestId('libro-titulo')).toHaveTextContent('La tregua');
    });
  });

  test('no muestra libros del género anterior cuando falla con 500 el cambio a otro género', async () => {
    const user = userEvent.setup();

    renderizar(<CatalogoLibros />, { initialEntries: ['/libros'] });
    expect(await screen.findAllByTestId('libro-card')).toHaveLength(30);

    server.use(
      http.get(
        REST_LIBROS_ENDPOINT,
        () =>
          HttpResponse.json(
            { mensaje: 'Error interno al cambiar de género (500).' },
            { status: 500 }
          ),
        { once: true }
      )
    );

    await user.click(screen.getByTestId('filtro-genero-Historia'));
    expect(await screen.findByTestId('alerta-error')).toHaveTextContent(
      'Incidencia en el servicio (500)'
    );
    expect(screen.queryByTestId('grilla-libros')).not.toBeInTheDocument();
  });
});
