/**
 * Cloudflare Workers runtime hooks. `@platform` resolves here or to ./vercel.ts
 * (see astro.config.mjs); keep the two modules' exports in step.
 */
import { env, waitUntil as workersWaitUntil } from 'cloudflare:workers';
import { toCoordinates, type Coordinates } from './shared';

/** Keep `p` running after the response is sent. Throws outside a request context. */
export function waitUntil(p: Promise<unknown>): void {
  workersWaitUntil(p);
}

/** Shared KV store (snapshots + Web Push subscriptions), when the binding exists. */
export function kvNamespace(): KVNamespace | undefined {
  return (env as unknown as { LIVE_AQI_KV?: KVNamespace }).LIVE_AQI_KV;
}

/** Approximate visitor location from Cloudflare's network data. */
export function requestCoordinates(request: Request): Coordinates | null {
  const cf = (request as Request & { cf?: { latitude?: string; longitude?: string } }).cf;
  return toCoordinates(cf?.latitude, cf?.longitude);
}
