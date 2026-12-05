export type Lang = 'es' | 'en';

/** Every user-facing string. Both languages implement the whole interface. */
export interface Messages {
  readonly appName: string;
  readonly shell: {
    readonly tagline: string;
    readonly language: string;
  };
  readonly api: {
    readonly label: string;
    readonly checking: string;
    readonly up: (version: string) => string;
    readonly down: string;
  };
}
