## Meta
last-updated: 2026-06-21
updated-by: full orientation
coverage: src/ (routes, lib/components, lib/data, lib/services, lib/stores, lib/utils, lib/layouts, hooks.server.ts), package.json, svelte.config.js, vite.config.js, tsconfig.json, app.html

## Entry Points
- src/routes/+page.svelte — homepage; renders hero, services carousel, testimonials, manufacturers. No server load.
- src/routes/+layout.svelte — root layout; wraps all routes with Header/Footer.
- src/routes/+layout.server.ts — root server load; mostly empty, Vercel env var reads are commented out.
- src/routes/+error.svelte — error boundary page; renders Button component.
- src/routes/about/+page.svelte — about page; renders AboutCard, ContactCard, BusinessHoursCard.
- src/routes/about/+page.server.ts — exports ISR `config` only (expiration 7200s), no `load`.
- src/routes/services/+page.svelte — services index page.
- src/routes/services/+page.server.ts — exports ISR `config` (expiration 3600s); accepts `?category` query param.
- src/routes/services/maintenance/+page.svelte — maintenance service detail page, no server file.
- src/routes/services/performance/+page.svelte — performance service detail page, no server file.
- src/routes/services/repair/+page.svelte — repair service detail page, no server file.
- src/routes/services/tires-wheels/+page.svelte — tires/wheels detail page, no server file.
- src/routes/directions/+page.svelte — directions/location page.
- src/routes/directions/+page.server.ts — exports `load: PageServerLoad` returning SEO metadata + companyInfo (incl. coordinates).
- src/routes/components/+page.svelte — internal component showcase/library page.
- src/routes/components/+page.ts — client load, `ssr: true`, `csr: true`.
- src/routes/components/+layout.svelte — layout scoped to /components.
- src/routes/daisyui/+page.svelte — DaisyUI demo page, no server file.
- src/hooks.server.ts — server hook; adds security headers and CORS handling on every request.

No `+server.ts` files exist anywhere — there are no API routes and no POST/PUT/DELETE handlers in this codebase. Every route is GET-only HTML rendering, several with ISR config.

## Primary Data Flows
- Route +page.svelte → $lib/components/* → $lib/data/companyInfo.ts (company/SEO/service data) → rendered HTML (boundary: browser).
- directions/+page.server.ts → $lib/data/companyInfo.ts (coordinates, SEO) → $lib/services/location.ts (distance/directions calc) → page props (boundary: client render).
- about,services/+page.server.ts → ISR `config` only → Vercel ISR cache (boundary: Vercel edge/runtime).
- +layout.svelte → $lib/layouts/Header.svelte (navigation, services mega-menu) → $lib/services/BusinessHoursService.ts (open/closed status) (boundary: none, all in-process).
- Any component reading theme → $lib/stores/theme.ts (writable store) → localStorage (boundary: browser storage).
- Image-bearing components → $lib/utils/clientImageUtils.ts / imageOptimizer.ts → static assets in /static or /images (boundary: file system / CDN at build).

## Key Interfaces and Contracts
- `companyInfo` object — shared — src/lib/data/companyInfo.ts; central company/contact/SEO/structured-data source consumed by routes and components.
- `SEOData` interface — shared — src/lib/data/companyInfo.ts; shape of title/description/keywords/canonicalUrl/ogImage/lastModified used by page server loads.
- `ServiceInfo` interface — shared — src/lib/data/companyInfo.ts; `category: 'maintenance' | 'performance' | 'diagnostic'`.
- `businessHoursService` singleton — internal — src/lib/services/BusinessHoursService.ts; exposes `getBusinessHours()`, `getHoursMessage()`, `getCurrentStatus()`.
- `businessHours.ts` — internal — src/lib/services/businessHours.ts; a second, simpler object-based version of business hours data (overlaps with BusinessHoursService.ts).
- `locationService` singleton — internal — src/lib/services/location.ts; `UserLocation`, `DirectionInfo`, `NearbyArea` types; Haversine distance calc, Google Maps URL generation.
- `themeStore` writable — internal — src/lib/stores/theme.ts; `Theme = 'light' | 'dark' | 'auto'`, persists to localStorage, reads system preference.
- `SchemaService.ts` — internal — src/lib/services/SchemaService.ts; static JSON-LD generators (Organization, Service, FAQ schemas).
- `+page.server.ts` ISR `config` export — external (consumed by Vercel adapter) — about and services routes only.
- `$lib/components/index.ts` barrel — internal — re-exports ~10 most-used components.

## Implicit Contracts
- No env vars are actually read anywhere in active code; `$env/static/private` usage in root +layout.server.ts is commented out — any future use of VERCEL_ENV/VERCEL_URL/VERCEL_COMMIT_REF is currently dead.
- `businessHoursService` and `locationService` are singletons instantiated at module load — any code relying on them assumes a single shared instance per server/client runtime, not per-request.
- Two parallel business-hours implementations exist (BusinessHoursService.ts and businessHours.ts) with overlapping data — which one is authoritative for a given consumer is determined by which file it imports, not enforced by types.
- ISR `config` exports on about/services pages assume deployment via @sveltejs/adapter-vercel specifically; the config has no effect under other adapters.
- Prerender list in svelte.config.js includes `/location`, but no `src/routes/location` directory exists in the routes inventory above — this prerender target is unconfirmed/possibly stale (see Unknowns).
- tsconfig.json excludes `src/routes/location/**` and two daisy-test.svelte files, implying these paths were expected to exist or have existed previously.
- No form submission handlers exist in src/ for any contact forms — if contact forms are present in the UI, their submission target is external and not visible in this codebase.

## Coupling Map
- src/lib/data/companyInfo.ts — imported by: [directions/+page.server.ts, location.ts, multiple components via structured-data generators] — imported by many route/component files — risk: high
- src/lib/services/BusinessHoursService.ts — imported by: [Hero.svelte, AboutCard.svelte, Header.svelte (via layout)] — risk: high
- src/lib/services/businessHours.ts — imported by: unknown overlap with BusinessHoursService.ts consumers — risk: medium (duplication risk)
- src/lib/services/location.ts — imported by: [companyInfo.ts (coordinates), directions/+page.svelte] — risk: medium
- src/lib/layouts/Header.svelte (803 lines) — imported by: [+layout.svelte] — imports: [BusinessHoursService] — risk: high (single point of nav + mega-menu logic)
- src/lib/components/index.ts — imports: [~10 component files] — imported by: route pages — risk: medium (barrel file; changes ripple to many import sites)
- src/lib/stores/theme.ts — imported by: components using theme switching (exact set unconfirmed) — risk: low/medium
- src/lib/utils/clientImageUtils.ts — imported by: [homepage +page.svelte, image-bearing components] — risk: medium

## Unknowns
- Whether `/location` route referenced in svelte.config.js prerender list and tsconfig.json excludes actually exists or was removed — not found in src/routes during this survey.
- Whether `src/lib/services/businessHours.ts` and `BusinessHoursService.ts` are both actively consumed, or one is dead/legacy code.
- Where contact form submissions (if any exist in the UI) are sent — no handler found in src/, so the destination is external and unconfirmed.
- Exact full set of consumers of src/lib/stores/theme.ts was not enumerated exhaustively.
- src/docs/ folder exists but was not examined in this pass — contents unknown.
- Two daisy-test.svelte files are excluded in tsconfig.json (src/routes/daisyui/daisy-test.svelte, src/routes/components/daisy-test.svelte) — their purpose and current state were not inspected.

## Changelog
2026-06-21 — full — Initial orientation of scotia-performance SvelteKit codebase: mapped entry points, data flows, contracts, singletons, and coupling via Explore subagent survey.
