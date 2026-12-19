// ---------------------------------------------------------------------------
// Configuración de Jest para pruebas unitarias e integración.
// Emplea jest-fixed-jsdom para compatibilidad con globales Web de MSW v2 y
// Apollo Client v4, con umbrales globales de calidad (90 % en sentencias,
// funciones y líneas, y 80 % en ramas) para prevenir regresiones de cobertura.
// ---------------------------------------------------------------------------
module.exports = {
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: {
    customExportConditions: [''],
    url: 'http://localhost:5173/',
  },
  setupFiles: ['<rootDir>/src/test/env.js'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.js'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  transform: {
    '^.+\\.m?[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(msw|@mswjs|until-async|rettime|@open-draft|outvariant|headers-polyfill|strict-event-emitter|is-node-process|@apollo/client|@wry|ts-invariant|zen-observable-ts|optimism|react-router|cookie|graphql|rxjs|zustand)/)',
  ],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/src/test/__mocks__/archivoMock.js',
    '\\.(png|jpe?g|gif|svg|webp|avif)$':
      '<rootDir>/src/test/__mocks__/archivoMock.js',
  },
  clearMocks: true,
  restoreMocks: true,
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/**',
    '!src/test/**',
    '!src/**/*.test.{js,jsx}',
  ],
  coverageReporters: ['text', 'lcov', 'html'],
  coverageThreshold: {
    global: {
      statements: 90,
      functions: 90,
      lines: 90,
      branches: 80,
    },
  },
};
