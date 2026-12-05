import { HealthResponse } from '@orqline/contracts';
import { describe, expect, it } from 'vitest';
import { app } from './app';

const env = { APP_VERSION: '1.2.3' };

describe('API', () => {
  it('answers /api/health with the shared contract', async () => {
    const res = await app.request('/api/health', {}, env);
    expect(res.status).toBe(200);
    const body = HealthResponse.parse(await res.json());
    expect(body.version).toBe('1.2.3');
  });

  it('answers an unknown API route with a JSON 404', async () => {
    const res = await app.request('/api/nope', {}, env);
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: 'not_found' });
  });
});
