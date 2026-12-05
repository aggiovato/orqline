import { describe, expect, it } from 'vitest';
import { HealthResponse } from './health';

describe('HealthResponse', () => {
  it('accepts a well-formed answer', () => {
    const body = {
      status: 'ok',
      service: 'orqline-api',
      version: '0.0.0',
      serverTime: new Date().toISOString(),
    };
    expect(HealthResponse.parse(body)).toEqual(body);
  });

  it('rejects a time that is not ISO 8601', () => {
    const body = {
      status: 'ok',
      service: 'orqline-api',
      version: '0.0.0',
      serverTime: 'yesterday',
    };
    expect(HealthResponse.safeParse(body).success).toBe(false);
  });
});
