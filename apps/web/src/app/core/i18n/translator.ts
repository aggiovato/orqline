import { DOCUMENT, computed, effect, inject, Injectable, signal } from '@angular/core';
import { detectLang, LANG_KEY, LANGS, readSavedLang } from './lang';
import { LOADED_MESSAGES, loadMessages } from './load-messages';
import type { Lang, Messages } from './messages.model';

/**
 * Current language and its messages. Follows the browser until the person picks one. Switching to
 * a language not yet loaded fetches it first, so a screen is never half in one language.
 */
@Injectable({ providedIn: 'root' })
export class Translator {
  private readonly document = inject(DOCUMENT);
  private readonly loaded = signal<Partial<Record<Lang, Messages>>>(inject(LOADED_MESSAGES));
  /** The language last asked for, which a slower load must not override. */
  private wanted: Lang | null = null;

  readonly languages: readonly Lang[] = LANGS;
  readonly lang = signal<Lang>(
    detectLang(
      readSavedLang(this.document.defaultView?.localStorage),
      this.document.defaultView?.navigator.language,
    ),
  );
  readonly t = computed((): Messages => {
    const loaded = this.loaded();
    const messages = loaded[this.lang()] ?? LANGS.map((lang) => loaded[lang]).find(Boolean);
    if (!messages) {
      throw new Error('No messages were loaded before the app started');
    }
    return messages;
  });

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.lang();
    });
  }

  setLang(lang: Lang): void {
    try {
      this.document.defaultView?.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Storage blocked: the choice lasts for this visit only.
    }
    this.wanted = lang;
    if (this.loaded()[lang]) {
      this.lang.set(lang);
      return;
    }
    void loadMessages(lang).then((messages) => {
      this.loaded.update((loaded) => ({ ...loaded, [lang]: messages }));
      if (this.wanted === lang) {
        this.lang.set(lang);
      }
    });
  }
}
