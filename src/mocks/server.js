import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Servidor de MSW en Node.js para pruebas unitarias e integración con Jest.
export const server = setupServer(...handlers);
