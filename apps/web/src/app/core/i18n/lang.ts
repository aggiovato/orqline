import type { Lang } from './messages.model';

/** Where the person's choice of language is kept on this device. */
export const LANG_KEY = 'orqline.lang';

/** Every language, in the order the settings offer them. */
export const LANGS: readonly Lang[] = ['es', 'en'];

/** Each language's own name: known without loading its messages. */
export const LANG_NAMES: Readonly<Record<Lang, string>> = { es: 'Español', en: 'English' };

/** The chosen language on this device, else the browser's (Spanish for any Spanish, English otherwise). */
export function detectLang(saved: string | null, browser: string | undefined): Lang {
  if (saved === 'es' || saved === 'en') {
    return saved;
  }
  return (browser ?? 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
}

/** Reads the saved choice; storage may be blocked (private mode). */
export function readSavedLang(storage: Storage | undefined): string | null {
  try {
    return storage?.getItem(LANG_KEY) ?? null;
  } catch {
    return null;
  }
}
