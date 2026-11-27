import { defineMiddleware } from 'astro:middleware';

/**
 * Keep the *.vercel.app copy of the site out of search results: only live-aqi.com
 * should be indexed (src/worker.ts does the same for *.workers.dev on Cloudflare).
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!context.url.hostname.endsWith('.vercel.app')) return response;
  const res = new Response(response.body, response);
  res.headers.set('x-robots-tag', 'noindex, nofollow');
  return res;
});
