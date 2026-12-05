import { InjectionToken, type Provider } from '@angular/core';
import type { Lang, Messages } from './messages.model';

/** One language's messages, each its own chunk: the app starts with only the one it opens in. */
export function loadMessages(lang: Lang): Promise<Messages> {
  return lang === 'es'
    ? import('./messages/es').then((module) => module.es)
    : import('./messages/en').then((module) => module.en);
}

/** The languages whose messages are already at hand: the start-up one (or, in tests, both). */
export const LOADED_MESSAGES = new InjectionToken<Partial<Record<Lang, Messages>>>(
  'LOADED_MESSAGES',
);

export const provideMessages = (loaded: Partial<Record<Lang, Messages>>): Provider => ({
  provide: LOADED_MESSAGES,
  useValue: loaded,
});
