## Meta
date: 2026-06-22
spec-ref: repair-spec.md (2026-06-22)
map-ref: codebase-map.md (2026-06-21)

## Confirmed Root Cause
`src/lib/layouts/Header.svelte` registered click and scroll listeners but no resize/orientation listener, so `isServicesMenuOpen`/`isMobileMenuOpen` could remain `true` across a viewport resize or scale change with no path to reset them, leaving the full-width fixed-position menu overlay stuck visible until a page refresh.

## Changes Made
- `src/lib/layouts/Header.svelte` — added `handleResize()`, which sets both `isServicesMenuOpen` and `isMobileMenuOpen` to `false`, defined alongside the existing `handleScroll()` (after line 73).
- `src/lib/layouts/Header.svelte` — registered `window.addEventListener('resize', handleResize)` inside the same `requestAnimationFrame` block in `onMount` that already sets up the click and scroll listeners, so it follows the existing hydration-safe deferral pattern.
- `src/lib/layouts/Header.svelte` — added `window.removeEventListener('resize', handleResize)` to the `onMount` cleanup function alongside the existing `click`/`scroll` removals, preventing listener leaks across SvelteKit re-mounts.

## Preserved / Out of Scope
- All markup, SCSS, and breakpoint values (`$breakpoint-md` = 768px, `.desktop-nav` display rule) — unchanged, per spec boundaries.
- `handleClickOutside`, `closeMegaMenu`, `closeMobileMenu` — unchanged; resize handling is additive, not a replacement for click-based closing.
- `body.menu-open` `$effect` (lines 116-124) — unchanged; setting `isMobileMenuOpen = false` from `handleResize` flows through this existing effect to unlock scroll, no direct body-class manipulation was added.
- `BusinessHoursService.ts`, `businessHours.ts`, scroll-shadow logic, business-hours polling interval — untouched, as required by the spec's Boundaries section.
- No new dependency was added; the fix uses the native `window.resize` event already used elsewhere in the same file's pattern for `scroll`.

## Contract Changes
None. `isServicesMenuOpen` and `isMobileMenuOpen` remain internal `$state` variables with no external consumers (confirmed in debug-findings.md's Blast Radius). No exported signatures, props, or types changed.

## Spec Validation
- "Mega menu open ≥768px → resize below 768px → `isServicesMenuOpen` becomes false, menu not `.active`" — pass: `handleResize` unconditionally closes it on any resize event, including breakpoint-crossing ones.
- "Mega menu open ≥768px → resize to a different width still ≥768px → never a non-dismissible overlay" — pass: `handleResize` closes the menu on every resize regardless of direction, so it can't survive as a stuck overlay; existing `handleClickOutside` remains available as a fallback for any click without trigging a resize.
- "Mobile menu open <768px → resize to ≥768px → `isMobileMenuOpen` false, `.mobile-menu` not active, `body.menu-open` removed" — pass: `handleResize` closes `isMobileMenuOpen`, and the existing `$effect` on that variable removes the `menu-open` body class.
- "After a resize-driven close, normal toggle-button interaction still opens/closes normally" — pass: `handleResize` only writes `false`; it does not disable or alter `handleServicesToggle`/`handleMobileMenuToggle`.
- "No menu open → resize → no-op, no errors" — pass: setting an already-`false` state to `false` is a no-op in Svelte's reactivity and throws nothing.
- "Resize listener registered once in `onMount`, removed in cleanup" — pass: registered once inside the existing `requestAnimationFrame` callback, removed in the existing cleanup return function.

## Regression Check
- `handleClickOutside` — not affected; logic and registration unchanged.
- `handleScroll` / `isScrolled` — not affected; resize and scroll are independent listeners with no shared state.
- `body.menu-open` lock/unlock `$effect` — not affected; continues to react to `isMobileMenuOpen` exactly as before, now also reachable via the resize path which is the intended behavior, not a regression.
- Business hours polling/display — not affected; no change to `businessHoursService` usage.
- Other components/routes — not affected; `isServicesMenuOpen`/`isMobileMenuOpen` are local to `Header.svelte` with no external readers (confirmed in debug-findings.md).
- `svelte-check` could not run to completion in this environment — it fails at `svelte.config.js` load time on a pre-existing, unrelated issue (`@sveltejs/adapter-vercel` not resolvable, confirmed this error occurs identically across every route file, not just the edited one). This predates this change. Verified instead by direct re-read of the edited file confirming syntax correctness and consistent listener add/remove pairing.

## Changelog
The mega menu and mobile menu could get stuck open and block the page after a viewport resize or scale change, because nothing closed them outside of a click. Added a `resize` listener in `Header.svelte` that forces both menus closed, following the same `onMount`/cleanup pattern already used for the click and scroll listeners. This directly removes the stale-overlay condition rather than masking a symptom.

## Status
Resolved — root cause addressed with a minimal, additive change; all acceptance criteria from `repair-spec.md` pass by inspection. Manual browser verification (resize while menu open) is recommended before merge since `svelte-check`/dev server could not be exercised in this environment due to the pre-existing missing `@sveltejs/adapter-vercel` dependency.

## Drift Detected
None. No entry points, data flows, or contracts were added/removed/modified — only a new internal listener was added to an already-documented "single point of nav + mega-menu logic" file (codebase-map.md coupling map, line 63). No `codebase-orient` update is required.
