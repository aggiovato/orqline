import { httpResource } from '@angular/common/http';
import { HealthResponse } from '@orqline/contracts';

/** The API's health, validated against the shared contract. */
export const healthResource = () =>
  httpResource(() => '/api/health', { parse: (body) => HealthResponse.parse(body) });
