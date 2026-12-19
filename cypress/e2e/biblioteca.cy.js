// ---------------------------------------------------------------------------
// Suite End-to-End (Cypress 16) para Biblioteca "Lecturas para Todos".
// Nueve flujos independientes y atómicos que cubren los flujos principales:
// entrada directa sin login, MSW activo, REST con tope de 10 libros por género,
// GraphQL de usuarios/préstamos y fichas detalladas, persistencia Zustand en
// localStorage, contingencias REST/GraphQL, vista móvil y rutas 404.
// ---------------------------------------------------------------------------

describe('Biblioteca Lecturas para Todos — Pruebas E2E', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
  });

  it('1. accede directo a la portada sin login, valida MSW activo e indicadores REST', () => {
    cy.visit('/');

    cy.contains('h1', 'Lecturas para Todos').should('be.visible');

    // Confirma que el Service Worker de MSW está registrado en el navegador
    cy.window().then((ventana) => {
      return ventana.navigator.serviceWorker
        .getRegistrations()
        .then((registros) => {
          expect(registros.length).to.be.greaterThan(0);
        });
    });

    // Verifica indicadores entregados por GET /api/resumen
    cy.get('[data-testid="kpi-total-libros"]').should('contain', '32');
    cy.get('[data-testid="kpi-copias-prestadas"]').should('contain', '13');

    // Salta desde un género en portada al catálogo pre-filtrado en Zustand
    cy.get('[data-testid="acceso-genero-Ficción"]').click();
    cy.location('pathname').should('eq', '/libros');
    cy.get('[data-testid="libro-card"]').should('have.length', 10);
  });

  it('2. filtra libros por género respetando el máximo de 10, verifica copias y prestatarios', () => {
    cy.visit('/libros');

    // Carga inicial "Todos": 30 libros (máximo 10 por género sobre 32 en colección)
    cy.get('[data-testid="libro-card"]').should('have.length', 30);

    // Filtra por Ficción (12 títulos en origen -> tope exacto de 10 mostrados)
    cy.get('[data-testid="filtro-genero-Ficción"]').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 10);
    cy.get('[data-testid="aviso-limite-genero"]')
      .should('be.visible')
      .and('contain', 'máximo permitido de 10 libros por género');

    // Valida los datos completos de "Cien años de soledad" (0 disponibles, 2 prestadas)
    cy.contains('[data-testid="libro-titulo"]', 'Cien años de soledad')
      .closest('[data-testid="libro-card"]')
      .within(() => {
        cy.get('[data-testid="libro-autor"]').should(
          'contain',
          'Gabriel García Márquez'
        );
        cy.get('[data-testid="libro-isbn"]').should(
          'have.text',
          '978-84-376-0494-7'
        );
        cy.get('[data-testid="copias-disponibles"]').should('have.text', '0');
        cy.get('[data-testid="copias-prestadas"]').should('have.text', '2');
        cy.get('[data-testid="estado-disponibilidad"]').should(
          'have.text',
          'Sin copias'
        );
        cy.get('[data-testid="libro-prestatario"]').should('have.length', 2);
      });

    // Activa "Solo disponibles", ordena y prueba búsqueda sin coincidencias
    cy.get('[data-testid="checkbox-solo-disponibles"]').check();
    cy.get('[data-testid="libro-card"]').should('have.length', 9);
    cy.get('[data-testid="select-orden-libros"]').select('disponibles');
    cy.get('[data-testid="select-orden-libros"]').select('prestadas');
    cy.get('[data-testid="input-busqueda-libros"]').type('LibroInexistente999');
    cy.get('[data-testid="sin-resultados-libros"]').should('be.visible');

    // Limpia filtros y vuelve al listado completo
    cy.get('[data-testid="btn-limpiar-vacio-libros"]').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 30);
  });

  it('3. visualiza usuarios y libros prestados vía GraphQL con detalles y fechas', () => {
    cy.visit('/usuarios');

    cy.contains('h1', 'Usuarios y Libros Prestados').should('be.visible');
    cy.get('[data-testid="usuario-card"]').should('have.length', 7);

    // Verifica los campos requeridos en la ficha de Camila Rojas Fuentes
    cy.contains('[data-testid="usuario-nombre"]', 'Camila Rojas Fuentes')
      .closest('[data-testid="usuario-card"]')
      .within(() => {
        cy.get('[data-testid="item-prestamo-libro"]').should('have.length', 3);
        cy.contains('[data-testid="prestamo-libro-titulo"]', 'Dune').should(
          'be.visible'
        );
        cy.contains(
          '[data-testid="prestamo-libro-isbn"]',
          '978-84-663-5377-9'
        ).should('be.visible');
        cy.get('[data-testid="prestamo-fecha-inicio"]')
          .first()
          .should('contain', '2026');
        cy.get('[data-testid="prestamo-fecha-devolucion"]')
          .first()
          .should('contain', '2026');
      });

    // Filtra por estado Vencido y busca por título/ISBN
    cy.get('[data-testid="select-estado-prestamo"]').select('Vencido');
    cy.get('[data-testid="usuario-card"]').should('have.length', 2);

    cy.get('[data-testid="input-busqueda-usuarios"]').type('Fundación');
    cy.get('[data-testid="usuario-card"]').should('have.length', 1);
    cy.contains('[data-testid="usuario-nombre"]', 'Diego Contreras Muñoz').should(
      'be.visible'
    );

    cy.get('[data-testid="btn-limpiar-filtros-usuarios"]').click();
    cy.get('[data-testid="usuario-card"]').should('have.length', 7);
  });

  it('4. navega de manera cruzada hacia el detalle GraphQL de un libro y hacia el perfil del usuario', () => {
    cy.visit('/libros');
    cy.get('[data-testid="filtro-genero-Ciencia Ficción"]').click();

    cy.contains('[data-testid="libro-titulo"]', 'Dune')
      .closest('[data-testid="libro-card"]')
      .within(() => {
        cy.get('[data-testid="ver-detalle-libro"]').click();
      });

    cy.location('pathname').should('eq', '/libros/dune');
    cy.get('[data-testid="detalle-libro-titulo"]').should('have.text', 'Dune');
    cy.get('[data-testid="detalle-prestatario-card"]').should('have.length', 1);

    // Revela el correo de contacto del prestatario y navega a su ficha GraphQL
    cy.get('[data-testid="btn-toggle-contacto"]').click();
    cy.get('[data-testid="contacto-prestatario"]').should(
      'contain',
      'camila.rojas@lecturasparatodos.cl'
    );

    cy.contains('a', 'Camila Rojas Fuentes').click();
    cy.location('pathname').should('eq', '/usuarios/usr-camila-rojas');
    cy.get('[data-testid="detalle-usuario-nombre"]').should(
      'have.text',
      'Camila Rojas Fuentes'
    );
    cy.get('[data-testid="item-prestamo-libro"]').should('have.length', 3);

    // Filtra préstamos locales dentro del perfil del usuario
    cy.get('[data-testid="filtro-local-estado-Próximo a vencer"]').click();
    cy.get('[data-testid="item-prestamo-libro"]').should('have.length', 1);
  });

  it('5. persiste estado global Zustand (filtros y consulta rápida) en localStorage al recargar', () => {
    cy.visit('/libros');
    cy.get('[data-testid="filtro-genero-Historia"]').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 4);

    // Guarda "Sapiens" en Consulta rápida y verifica actualización en Header y Sidebar
    cy.get('[data-testid="btn-consulta-rapida-sapiens"]').click();
    cy.get('[data-testid="badge-consulta-rapida"]').should(
      'contain',
      'Consulta rápida: 1'
    );
    cy.get('[data-testid="item-consulta-rapida"]').should(
      'contain',
      'Sapiens'
    );

    // Recarga completa de la página: Zustand rehidrata desde localStorage
    cy.reload();
    cy.get('[data-testid="filtro-genero-Historia"]').should(
      'have.attr',
      'aria-pressed',
      'true'
    );
    cy.get('[data-testid="libro-card"]').should('have.length', 4);
    cy.get('[data-testid="item-consulta-rapida"]').should(
      'contain',
      'Sapiens'
    );

    // Quita el libro individualmente desde la barra lateral y luego restablece filtros
    cy.get('[data-testid="btn-quitar-consulta-sapiens"]').click();
    cy.get('[data-testid="badge-consulta-rapida"]').should(
      'contain',
      'Consulta rápida: 0'
    );
    cy.get('[data-testid="btn-reiniciar-preferencias"]').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 30);
  });

  it('6. maneja errores simulados 404 y 500 en REST con recuperación controlada', () => {
    cy.visit('/libros');
    cy.get('[data-testid="libro-card"]').should('have.length', 30);

    // Simulación 404 REST y restablecimiento
    cy.get('[data-testid="btn-simular-404"]').click();
    cy.get('[data-testid="alerta-error"]')
      .should('be.visible')
      .and('contain', 'Recurso no disponible (404)');
    cy.get('[data-testid="btn-restablecer"]').click();
    cy.get('[data-testid="libro-card"]').should('have.length', 30);

    // Simulación 500 REST y reintento conservando disponibilidad del catálogo
    cy.get('[data-testid="btn-simular-500"]').click();
    cy.get('[data-testid="alerta-error"]')
      .should('be.visible')
      .and('contain', 'Incidencia en el servicio (500)');
    cy.get('[data-testid="btn-reintentar"]').click();
    cy.get('[data-testid="alerta-error"]').should('not.exist');
    cy.get('[data-testid="libro-card"]').should('have.length', 30);
  });

  it('7. maneja errores simulados en GraphQL y recupera las vistas de usuarios y detalle', () => {
    cy.visit('/usuarios');
    cy.get('[data-testid="usuario-card"]').should('have.length', 7);

    cy.get('[data-testid="btn-simular-error-gql-usuarios"]').click();
    cy.get('[data-testid="alerta-error"]')
      .should('be.visible')
      .and('contain', 'No fue posible obtener el listado de usuarios');
    cy.get('[data-testid="btn-restaurar-gql-usuarios"]').click();
    cy.get('[data-testid="usuario-card"]').should('have.length', 7);

    // Navega internamente a un libro prestado y prueba error GraphQL en detalle
    cy.contains('[data-testid="prestamo-libro-titulo"]', 'El Hobbit').click();
    cy.location('pathname').should('eq', '/libros/el-hobbit');
    cy.get('[data-testid="detalle-libro-titulo"]').should(
      'have.text',
      'El Hobbit'
    );

    cy.get('[data-testid="btn-simular-error-gql-libro"]').click();
    cy.get('[data-testid="alerta-error"]').should('be.visible');
    cy.get('[data-testid="btn-restaurar-gql-libro"]').click();
    cy.get('[data-testid="detalle-libro-titulo"]').should(
      'have.text',
      'El Hobbit'
    );
  });

  it('8. responde en viewport móvil y muestra página 404 con retorno al inicio', () => {
    cy.viewport(390, 844);

    // Ruta SPA inexistente y retorno al inicio sin recarga completa
    cy.visit('/direccion-invalida');
    cy.get('[data-testid="pagina-404"]')
      .should('be.visible')
      .and('contain', 'Página no encontrada');

    cy.get('[data-testid="link-volver-inicio"]').click();
    cy.location('pathname').should('eq', '/');
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
  });

  it('9. muestra aviso claro ante un identificador de libro inexistente en GraphQL', () => {
    cy.visit('/libros/libro-no-registrado');
    cy.get('[data-testid="libro-no-encontrado"]')
      .should('be.visible')
      .and('contain', 'libro-no-registrado');
  });
});
