# Biblioteca "Lecturas para Todos" — Sistema de Consulta y Préstamos

Aplicación web desarrollada con **React 19**, **Vite** y **Tailwind CSS** para la gestión y consulta del catálogo, la disponibilidad de copias y los préstamos activos de la biblioteca **"Lecturas para Todos"**. Organizada bajo **Atomic Design completo** (átomos, moléculas, organismos, plantillas y páginas), integra enrutamiento declarativo con **React Router v7 (`react-router`)** mediante Layout Route (`<Outlet />`), estado global con **Zustand** persistido en `localStorage`, servicios simulados **REST** y **GraphQL** con **Mock Service Worker (MSW v2)** y **Apollo Client v4**, análisis estático con **ESLint**, pruebas unitarias e integración con **Jest + React Testing Library** y pruebas End-to-End con **Cypress 16** con reporte real de cobertura.

* **Repositorio público:** [https://github.com/Lybern/biblioteca-Carolina-Delgado-PFY2202](https://github.com/Lybern/biblioteca-Carolina-Delgado-PFY2202)

---

## Funcionalidades Principales

La aplicación ofrece consulta directa y estructurada para la biblioteca **"Lecturas para Todos"**:

1. **Acceso directo sin login:** el sistema abre directamente en la portada principal (`/`) sin pantalla de autenticación.
2. **Operación de solo lectura:** el sistema lista, filtra, ordena y relaciona información del catálogo y préstamos; no incluye operaciones de creación, modificación ni eliminación de registros sobre el backend.
3. **Detalles de usuarios y libros prestados (`/usuarios` y `/usuarios/:id` — GraphQL):** visualiza cada socio junto con todos sus libros en préstamo, indicando **nombre del usuario**, **título**, **autor**, **ISBN**, **fecha de préstamo**, **fecha de devolución** y estado del plazo.
4. **Filtrado por género y listado de libros disponibles (`/libros` — REST y `/libros/:id` — GraphQL):** permite filtrar por género literario mostrando un **máximo estricto de 10 libros por cada género** (demostrado explícitamente con 12 títulos semilla en `Ficción` limitados a 10). Para cada libro detalla **título**, **autor**, **ISBN**, **número de copias prestadas y disponibles** e **información de los usuarios que mantienen copias actualmente prestadas**.

---

## Tecnologías Utilizadas

| Categoría | Tecnología | Versión | Propósito |
| :--- | :--- | :--- | :--- |
| **Entorno y Bundler** | Vite | `^8.3.8` | Servidor de desarrollo ESM nativo y build de producción |
| **Librería UI** | React | `^19.3.1` | Componentes declarativos y composables |
| **Enrutamiento** | React Router (`react-router`) | `^7.18.6` | Navegación SPA con Layout Route (`<Outlet />`) y rutas dinámicas |
| **Estado Global** | Zustand (`zustand/middleware`) | `^5.0.0` | Estado compartido entre vistas con persistencia eficiente en `localStorage` |
| **Cliente GraphQL** | Apollo Client (`@apollo/client`) | `^4.3.8` | Consultas relacionales GraphQL con `HttpLink` e `InMemoryCache` |
| **Backend Simulado** | Mock Service Worker (MSW) | `^2.15.0` | Interceptores REST y GraphQL en navegador (`setupWorker`) y Node (`setupServer`) |
| **Framework CSS** | Tailwind CSS | `^3.4.19` | Estilos utilitarios puros y diseño responsivo en 3 cortes |
| **Calidad de Código** | ESLint (Flat Config) | `^10.16.0` | Reglas de Hooks, inmutabilidad y consistencia |
| **Pruebas Unitarias** | Jest + React Testing Library | `^29.7.0` / `^16.3.3` | Pruebas granulares por componente/módulo con cobertura > 98 % |
| **Pruebas E2E** | Cypress + Istanbul/NYC | `^16.5.0` / `^17.1.0` | 9 flujos E2E independientes con cobertura real > 91 % |

---

## Arquitectura del Proyecto (Atomic Design Completo)

```text
biblioteca-Carolina-Delgado-PFY2202/
├── .github/workflows/ci.yml                 # Pipeline CI (Lint, Jest, Build, Cypress + NYC)
├── .vscode/settings.json                    # Auto-corrección ESLint al guardar
├── cypress/
│   ├── e2e/biblioteca.cy.js                 # Suite de 9 pruebas E2E independientes
│   └── support/e2e.js                       # Recolector nativo de cobertura Istanbul
├── public/
│   ├── biblioteca-hero.jpg                  # Fotografía editorial cálida de portada
│   ├── favicon.svg                          # Logotipo SVG propio de la biblioteca
│   └── mockServiceWorker.js                 # Service Worker generado por MSW
├── src/
│   ├── components/
│   │   ├── atoms/                           # Boton, CampoTexto, EnlaceBoton, Insignia, Selector, Spinner (+ tests)
│   │   ├── molecules/                       # AlertaError, BarraFiltrosLibros, BarraFiltrosUsuarios,
│   │   │                                    # BotonConsultaRapida, ControlesErrorGraphql, EstadoCarga, EstadoVacio,
│   │   │                                    # IndicadorCopias, ItemPrestamoLibro, TarjetaEstadistica,
│   │   │                                    # TarjetaLibro, TarjetaUsuarioPrestamo (+ tests)
│   │   ├── organisms/                       # Encabezado, BarraLateral, PiePagina,
│   │   │                                    # GrillaLibros, ListaUsuariosPrestamos (+ tests)
│   │   └── templates/
│   │       └── PlantillaPrincipal.jsx       # Layout responsivo montado con <Outlet /> (+ test)
│   ├── config/endpoints.js                  # Endpoints únicos REST y GraphQL según BASE_URL
│   ├── constants/biblioteca.js              # Fuente única de géneros, estados, límite 10 y estilos
│   ├── graphql/                             # Apollo Client v4, queries y pruebas GraphQL
│   ├── hooks/                               # useConsultaRest.js, useModoDebug.js y useSimulacionErrorGraphql.js (+ tests)
│   ├── mocks/                               # Backend mock modular con MSW v2
│   │   ├── data/                            # librosSemilla (32), usuariosSemilla (7), prestamosSemilla (13)
│   │   ├── handlers/                        # restHandlers.js, graphqlHandlers.js, index.js
│   │   ├── utils/                           # latencia.js, consultasBiblioteca.js (+ test)
│   │   ├── browser.js                       # setupWorker (navegador)
│   │   ├── server.js                        # setupServer (Jest/Node)
│   │   └── reset.js                         # Reinicio limpio de estado mock entre pruebas
│   ├── pages/                               # Inicio, CatalogoLibros, DetalleLibro,
│   │                                        # UsuariosPrestamos, DetalleUsuario, PaginaNoEncontrada (+ tests)
│   ├── services/bibliotecaService.js        # Cliente REST con AbortController y normalización 503 (+ test)
│   ├── store/useBibliotecaStore.js          # Estado global Zustand + persist (localStorage) (+ test)
│   ├── test/                                # env.js, setup.js (onUnhandledRequest: 'error'), render.jsx
│   ├── utils/                               # texto.js (null-safe) y fechas.js (ISO UTC sin desfase) (+ tests)
│   ├── App.jsx                              # Tabla declarativa de rutas con Layout Route (+ test)
│   ├── index.css                            # Directivas Tailwind y estilos base mínimos
│   └── main.jsx                             # Arranque previo de MSW, ApolloProvider y BrowserRouter
├── .nycrc.json                              # Configuración y umbral >= 50 % de cobertura E2E
├── babel.config.cjs                         # Transformación JSX/ESM e import.meta para Jest
├── cypress.config.js                        # Configuración Cypress 16 + tarea Istanbul
├── eslint.config.js                         # Configuración plana ESLint
├── jest.config.cjs                          # Configuración Jest + jest-fixed-jsdom + umbrales 90 %
├── tailwind.config.js                       # Configuración Tailwind CSS
└── vite.config.mjs                          # Vite + instrumentación condicional Istanbul para E2E
```

---

## Backend Mock (REST y GraphQL) y Consistencia de Datos

Tanto la API REST como la API GraphQL leen desde la **misma fuente de datos semilla** (`src/mocks/data/`). Los campos `copiasPrestadas`, `copiasDisponibles` y `usuariosPrestamoActual` se derivan dinámicamente desde `prestamosSemilla.js`, asegurando **consistencia matemática exacta** entre ambas capas:

### 1. API REST Mock (sin rutas duplicadas en MSW)
* **`GET /api/resumen`**: devuelve indicadores globales (`totalLibros`, `totalCopias`, `copiasDisponibles`, `copiasPrestadas`, `totalUsuarios`, `usuariosConPrestamosActivos`, `conteoPorGenero`, `maxLibrosPorGenero`).
* **`GET /api/libros?genero=<genero>&busqueda=<texto>`**: filtra primero por género y búsqueda opcional y luego aplica estrictamente el límite **`MAX_LIBROS_POR_GENERO = 10`** (incluyendo metadatos `totalEnGenero`, `limitePorGenero`, `limiteAplicado`, `busquedaAplicada`), con detalles completos, conteo de copias y prestatarios actuales.
* **Simulación de fallos:** `?error=404` y `?error=500` devuelven respuestas HTTP con `{ "mensaje": "..." }`. El servicio `bibliotecaService.js` cancela peticiones superpuestas con `AbortController` y normaliza errores de red (`TypeError`) a estado `503`.

### 2. API GraphQL Mock (`/graphql` con Apollo Client v4)
* **`query ObtenerUsuariosConPrestamos($simularError: Boolean)`**: retorna el padrón completo de usuarios junto a sus préstamos anidados (`fechaPrestamo`, `fechaDevolucion`, `estado` y `libro { id, titulo, autor, isbn, genero }`).
* **`query ObtenerDetalleLibro($id: ID!, $simularError: Boolean)`**: retorna la ficha completa del libro, su disponibilidad de copias y los usuarios que mantienen copias prestadas.
* **`query ObtenerDetalleUsuario($id: ID!, $simularError: Boolean)`**: retorna la ficha del socio y sus préstamos activos.
* **Manejo de errores:** `$simularError: true` devuelve HTTP `200 OK` con el arreglo estándar `errors` de GraphQL.

---

## Estado Global con Zustand y Persistencia en `localStorage`

El store `src/store/useBibliotecaStore.js` utiliza el middleware `persist` de Zustand bajo la clave **`lecturas-para-todos-estado`** en `localStorage`:

* **Qué se persiste en `localStorage`:** preferencias de visualización y consulta de la sesión local del bibliotecario (`generoSeleccionado`, `busquedaLibros`, `soloDisponibles`, `ordenLibros`, `busquedaUsuarios`, `filtroEstadoPrestamo` y `librosConsultaRapida`, con un tope de 6 libros).
* **Qué proviene del backend mock:** el catálogo de 32 libros, el padrón de 7 usuarios y los 13 préstamos activos se sirven siempre desde MSW en solo lectura.
* **Reinicio controlado:** la barra lateral ofrece el botón **Restablecer sesión** (`reiniciarPreferencias`), que limpia los filtros y la consulta rápida de forma inmediata.

---

## Diseño Responsivo (3 Cortes con Tailwind CSS)

* **Móvil (`< 640px`):** diseño apilado en 1 columna (`grid-cols-1`), barra de navegación superior adaptable y tarjetas editoriales ajustadas a pantallas pequeñas (verificado en Cypress a `390 × 844`).
* **Tablet (`640px – 1024px`):** navegación superior horizontal, grilla de géneros y catálogo en 2 columnas (`sm:grid-cols-2` / `md:grid-cols-2`).
* **Escritorio (`> 1024px`):** contenedor editorial centrado (`max-w-6xl`), navegación superior con estantería rápida desplegable y catálogo en 3 columnas (`xl:grid-cols-3`).

---

## Pruebas Automatizadas y Cobertura Alcanzada

### 1. Pruebas Unitarias e Integración (`npm run test:coverage`)
* **Herramientas:** Jest + React Testing Library + `jest-fixed-jsdom` + MSW `setupServer({ onUnhandledRequest: 'error' })`.
* **Organización:** 1 archivo de prueba dedicado por componente, hook, store, utilidad, servicio y página (**40 suites, 85 pruebas aprobadas**).
* **Umbral global configurado:** 90 % en sentencias, funciones y líneas (`80 %` en ramas) en `jest.config.cjs`.

| Métrica Unitaria | Cobertura Alcanzada | Umbral Configurado |
| :--- | ---: | ---: |
| Sentencias (`Stmts`) | **98,56 %** | >= 90 % |
| Funciones (`Funcs`) | **98,72 %** | >= 90 % |
| Líneas (`Lines`) | **98,49 %** | >= 90 % |
| Ramas (`Branch`) | **91,78 %** | >= 80 % |

### 2. Pruebas End-to-End (`npm run cy:coverage`)
* **Herramientas:** Cypress 16 + `start-server-and-test` + instrumentación condicional Istanbul en fase `pre` (`istanbul-lib-instrument` + `nyc`).
* **Suite (`cypress/e2e/biblioteca.cy.js`):** **9 pruebas E2E independientes** que verifican portada sin login y MSW activo, límite de 10 libros en `Ficción`, copias y prestatarios, usuarios y préstamos GraphQL, navegación cruzada a fichas detalladas, persistencia Zustand en `localStorage` tras `cy.reload()` (incluyendo quitar ítems individuales y restablecer sesión), errores REST (`404`/`500`) y GraphQL, vista móvil (`390 × 844`), rutas `404` e IDs inexistentes.
* **Umbral global configurado:** 50 % mínimo verificado automáticamente por `.nycrc.json`.

| Métrica E2E (Cypress + NYC) | Cobertura Alcanzada | Umbral Configurado |
| :--- | ---: | ---: |
| Sentencias (`Stmts`) | **91,14 %** | >= 50 % |
| Funciones (`Funcs`) | **92,35 %** | >= 50 % |
| Líneas (`Lines`) | **91,22 %** | >= 50 % |
| Ramas (`Branch`) | **76,81 %** | >= 50 % |

---

## Instalación y Ejecución desde Cero

### Requisitos previos
* Node.js 20+ (probado en Node.js `v24.21.0` y npm `11.19.0`).

### Comandos paso a paso

```bash
# 1. Clonar el repositorio público
git clone https://github.com/Lybern/biblioteca-Carolina-Delgado-PFY2202.git

# 2. Ingresar al directorio del proyecto
cd biblioteca-Carolina-Delgado-PFY2202

# 3. Instalar dependencias
npm install

# 4. Levantar servidor de desarrollo (http://localhost:5173)
npm run dev

# 5. Ejecutar análisis estático (ESLint)
npm run lint

# 6. Ejecutar pruebas unitarias e integración (Jest + RTL + MSW)
npm test

# 7. Generar reporte de cobertura unitaria (terminal + coverage/index.html)
npm run test:coverage

# 8. Ejecutar pruebas E2E con Cypress y generar reporte de cobertura real (coverage-e2e/index.html)
#    (Si es la primera vez en un equipo nuevo sin caché de Cypress, ejecutar antes: npx cypress install)
npm run cy:coverage

# 9. Ejecutar pruebas E2E estándar levantando Vite automáticamente
npm run cy:run:servidor

# 10. Abrir interfaz interactiva de Cypress (con npm run dev activo en otra terminal)
npm run cy:open

# 11. Compilar aplicación para producción (/dist)
npm run build
```

### Cómo probar los estados de error simulados
* En modo desarrollo (`npm run dev`), los botones **Simular 404**, **Simular 500** (en `/libros`) y **Simular error GraphQL** (en `/usuarios`, `/libros/:id` y `/usuarios/:id`) aparecen automáticamente gestionados por `useModoDebug`.
* En compilación de producción (`npm run preview`), permanecen ocultos por defecto y pueden activarse agregando **`?debug=true`** a la URL (por ejemplo: `/libros?debug=true` o `/usuarios?debug=true`).
