// ---------------------------------------------------------------------------
// Recolección automática de cobertura Istanbul en Cypress 16.
// Al finalizar cada prueba E2E envía una copia serializable de
// `window.__coverage__` a la tarea Node que genera `.nyc_output/out.json`.
// ---------------------------------------------------------------------------

afterEach(() => {
  cy.window({ log: false }).then((ventana) => {
    if (ventana.__coverage__) {
      const copia = JSON.parse(JSON.stringify(ventana.__coverage__));
      cy.task('guardarCobertura', copia, { log: false });
    }
  });
});
