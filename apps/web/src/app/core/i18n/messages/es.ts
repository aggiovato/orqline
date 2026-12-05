import type { Messages } from '../messages.model';

export const es: Messages = {
  appName: 'Orqline',
  shell: {
    tagline: 'El tablero llega en la fase 1.',
    language: 'Idioma',
  },
  api: {
    label: 'API',
    checking: 'comprobando…',
    up: (version) => `disponible · v${version}`,
    down: 'sin respuesta',
  },
};
