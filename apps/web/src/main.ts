import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { detectLang, loadMessages, provideMessages, readSavedLang } from './app/core/i18n';

// Load only the opening language's messages before the app exists, so the first paint is complete.
const lang = detectLang(readSavedLang(globalThis.localStorage), globalThis.navigator.language);
loadMessages(lang)
  .then((messages) =>
    bootstrapApplication(App, {
      ...appConfig,
      providers: [...appConfig.providers, provideMessages({ [lang]: messages })],
    }),
  )
  .catch((err: unknown) => {
    console.error(err);
  });
