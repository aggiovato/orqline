// zod/mini is tree-shakable: the web bundle only pays for the validators it uses.
import * as z from 'zod/mini';

/** `GET /api/health`: the API is up, and which build answered. */
export const HealthResponse = z.object({
  status: z.literal('ok'),
  service: z.literal('orqline-api'),
  version: z.string().check(z.minLength(1)),
  serverTime: z.iso.datetime(),
});
export type HealthResponse = z.infer<typeof HealthResponse>;
