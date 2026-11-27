/**
 * Vercel Functions runtime hooks. `@platform` resolves here or to ./cloudflare.ts
 * (see astro.config.mjs); keep the two modules' exports in step.
 */
import { geolocation, waitUntil as vercelWaitUntil } from '@vercel/functions';
import { toCoordinates, type Coordinates } from './shared';

/** Keep `p` running after the response is sent. */
export function waitUntil(p: Promise<unknown>): void {
  vercelWaitUntil(p);
}

/**
 * No KV store on Vercel: data caches fall back to per-instance memory, and Web Push
 * alerts report themselves as unavailable (subscriptions have nowhere to live).
 */
export function kvNamespace(): KVNamespace | undefined {
  return undefined;
}

/** Approximate visitor location from Vercel's `x-vercel-ip-*` headers. */
export function requestCoordinates(request: Request): Coordinates | null {
  const geo = geolocation(request);
  return toCoordinates(geo.latitude, geo.longitude);
}
