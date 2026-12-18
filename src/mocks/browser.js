import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Worker de MSW para interceptar peticiones REST y GraphQL en el navegador.
export const worker = setupWorker(...handlers);
