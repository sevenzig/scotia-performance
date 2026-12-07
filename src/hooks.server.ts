import type { Handle } from '@sveltejs/kit';

/** External port probes that are not app routes (e.g. Jupyter Lab discovery). */
const SILENT_404_PATHS = new Set(['/json/version']);

export const handle: Handle = async ({ event, resolve }) => {
  // Answer before Kit resolve() so the terminal stays free of SvelteKitError stacks
  if (SILENT_404_PATHS.has(event.url.pathname)) {
    return new Response(null, { status: 404 });
  }

  const path = event.url.pathname.replace(/\/$/, '') || '/';
  if (path === '/auto-repair-east-glenville-ny') {
    return new Response(null, {
      status: 301,
      headers: { location: '/auto-repair-glenville-ny' }
    });
  }

  const response = await resolve(event, {
    transformPageChunk: ({ html }) => html
  });

  // Add security headers
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  
  // Add CORS headers if needed
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (event.url.pathname.startsWith('/images/')) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }

  return response;
}; 