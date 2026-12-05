import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { healthResource } from './core/api/health';
import { LANG_NAMES, Translator, type Lang } from './core/i18n';

@Component({
  selector: 'orq-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="grid min-h-dvh place-items-center bg-bg-deep p-6 text-text">
      <section class="w-full max-w-md rounded-lg border border-border bg-bg p-6">
        <h1 class="text-2xl font-bold tracking-tight">{{ t().appName }}</h1>
        <p class="mt-1 text-sm text-text-muted">{{ t().shell.tagline }}</p>

        <p class="mt-6 flex items-center gap-2 font-mono text-sm" role="status">
          <span
            class="size-2 rounded-full"
            [class]="health.hasValue() ? 'bg-done' : health.error() ? 'bg-error' : 'bg-text-faint'"
            aria-hidden="true"
          ></span>
          <span class="text-text-muted">{{ t().api.label }}</span>
          @if (health.hasValue()) {
            <span>{{ t().api.up(health.value().version) }}</span>
          } @else if (health.error()) {
            <span>{{ t().api.down }}</span>
          } @else {
            <span>{{ t().api.checking }}</span>
          }
        </p>

        <label class="mt-6 flex items-center gap-3 text-sm">
          <span class="text-text-muted">{{ t().shell.language }}</span>
          <select
            class="rounded-md border border-border bg-surface px-2 py-1 text-text"
            [value]="translator.lang()"
            (change)="setLang($event)"
          >
            @for (lang of translator.languages; track lang) {
              <option [value]="lang">{{ langNames[lang] }}</option>
            }
          </select>
        </label>
      </section>
    </main>
  `,
})
export class App {
  protected readonly translator = inject(Translator);
  protected readonly t = this.translator.t;
  protected readonly langNames = LANG_NAMES;
  protected readonly health = healthResource();

  protected setLang(event: Event): void {
    this.translator.setLang((event.target as HTMLSelectElement).value as Lang);
  }
}
