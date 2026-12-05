import type { Messages } from '../messages.model';

export const en: Messages = {
  appName: 'Orqline',
  shell: {
    tagline: 'The board arrives in phase 1.',
    language: 'Language',
  },
  api: {
    label: 'API',
    checking: 'checking…',
    up: (version) => `available · v${version}`,
    down: 'not answering',
  },
};
