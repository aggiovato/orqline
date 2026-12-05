import { TestBed } from '@angular/core/testing';
import { detectLang } from './lang';
import { provideMessages } from './load-messages';
import { en } from './messages/en';
import { es } from './messages/es';
import { Translator } from './translator';

describe('detectLang', () => {
  it('prefers the saved choice', () => {
    expect(detectLang('en', 'es-ES')).toBe('en');
  });
  it('maps any Spanish browser to es', () => {
    expect(detectLang(null, 'es-MX')).toBe('es');
  });
  it('falls back to English', () => {
    expect(detectLang(null, 'fr-FR')).toBe('en');
  });
});

describe('Translator', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideMessages({ es, en })] });
  });

  it('switches language, updates <html lang> and remembers the choice', () => {
    const translator = TestBed.inject(Translator);
    translator.setLang('es');
    TestBed.tick();
    expect(translator.t().shell.language).toBe('Idioma');
    expect(document.documentElement.lang).toBe('es');
    translator.setLang('en');
    TestBed.tick();
    expect(translator.t().shell.language).toBe('Language');
    expect(localStorage.getItem('orqline.lang')).toBe('en');
  });
});
