import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideMessages } from './core/i18n';
import { en } from './core/i18n/messages/en';
import { es } from './core/i18n/messages/es';

describe('App', () => {
  beforeEach(() => {
    localStorage.setItem('orqline.lang', 'en');
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideMessages({ es, en })],
    });
  });

  const status = (el: HTMLElement) =>
    el.querySelector('[role=status]')?.textContent.replace(/\s+/g, ' ').trim();

  it('shows the API version once /api/health answers', async () => {
    const fixture = TestBed.createComponent(App);
    // whenStable() would wait for the pending request itself: tick the resource instead.
    TestBed.tick();
    expect(status(fixture.nativeElement as HTMLElement)).toContain('checking');
    TestBed.inject(HttpTestingController).expectOne('/api/health').flush({
      status: 'ok',
      service: 'orqline-api',
      version: '0.0.0',
      serverTime: new Date().toISOString(),
    });
    await fixture.whenStable();
    expect(status(fixture.nativeElement as HTMLElement)).toContain('available · v0.0.0');
  });

  it('says the API is not answering when the body breaks the contract', async () => {
    const fixture = TestBed.createComponent(App);
    TestBed.tick();
    TestBed.inject(HttpTestingController).expectOne('/api/health').flush({ status: 'nope' });
    await fixture.whenStable();
    expect(status(fixture.nativeElement as HTMLElement)).toContain('not answering');
  });
});
