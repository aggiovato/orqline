import { Hono } from 'hono';
import type { HealthResponse } from '@orqline/contracts';

export type Bindings = { APP_VERSION: string };

export const app = new Hono<{ Bindings: Bindings }>().basePath('/api');

app.get('/health', (c) =>
  c.json<HealthResponse>({
    status: 'ok',
    service: 'orqline-api',
    version: c.env.APP_VERSION,
    serverTime: new Date().toISOString(),
  }),
);

// An unknown API route is a JSON 404, never the SPA's index.html.
app.notFound((c) => c.json({ error: 'not_found' }, 404));
