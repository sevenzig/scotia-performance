## Meta
created: 2026-06-22
requirement: When the viewport is resized or rescaled while the services mega menu (and/or mobile menu) is open, the open menu state must close instead of remaining stuck open as a blocking overlay that persists until a full page refresh.
source-map: codebase-map.md — 2026-06-21

## Inputs
- Viewport width — number (px) — any value reachable via browser resize, devtools device toolbar, OS zoom/scale change, or orientation change — currently produces no event handling at all; the component has zero `resize`/`orientationchange`/`matchMedia` listeners.
- `isServicesMenuOpen` — boolean (`$state` in src/lib/layouts/Header.svelte:8) — true/false — drives `.active` class on `#services-mega-menu`; missing/initial value defaults to `false`, not relevant to this bug.
- `isMobileMenuOpen` — boolean (`$state` in src/lib/layouts/Header.svelte:7) — true/false — drives `.active` class on `.mobile-menu` and the `body.menu-open` overflow lock; same default-false behavior.
- Click events on `document` — Event — handled only by `handleClickOutside` (src/lib/layouts/Header.svelte:49-66) — a resize is not a click and never reaches this handler, so it cannot close either menu.

## Outputs
- `#services-mega-menu` DOM element visibility — CSS state (`opacity`/`visibility`/`display` via `.active` class, src/lib/layouts/Header.svelte:478-502) — normal condition: visible only while `isServicesMenuOpen === true` and the viewport is at/above `$breakpoint-md` (768px), since the menu lives inside `.desktop-nav` which is `display: none` below that width (src/lib/layouts/Header.svelte:406-414) — error condition (current bug): `isServicesMenuOpen` can remain `true` indefinitely across a resize, so if the viewport re-crosses back above 768px without an intervening click, the full-width `position: fixed` overlay (z-index 999, `top:80px`, `width:100%`, `max-height: calc(100vh - 160px)` or `80vh`) reappears/persists and intercepts pointer events over that region with no in-page action able to dismiss it except a click that satisfies `handleClickOutside`'s contains() check or a link click inside it.
- `.mobile-menu` DOM element visibility — CSS state (`.active` class, src/lib/layouts/Header.svelte:601-619) and `body.menu-open` overflow lock (src/lib/layouts/Header.svelte:116-124, 129-136) — normal condition: visible/locked only while `isMobileMenuOpen === true` — error condition: same resize gap — `isMobileMenuOpen` has no resize-driven reset, so body scroll can remain locked and the slide-in panel can remain `active` after a resize crosses back into a width where it would otherwise still render.
- `isServicesMenuOpen` / `isMobileMenuOpen` state values themselves — boolean — normal condition: reset to `false` by `closeMegaMenu`/`closeMobileMenu`/`handleClickOutside` — error condition: no path resets them on resize/orientation/scale change; this is the defect.

## Invariants
- `handleClickOutside` must continue to close `isServicesMenuOpen` when a genuine outside click occurs (existing contract, src/lib/layouts/Header.svelte:49-66) — must not be removed or altered in a way that breaks click-based closing.
- Clicking a link inside the mega menu or mobile menu must continue to close that menu via `closeMegaMenu`/`closeMobileMenu` (existing contract, used on every `<a>` in both menus).
- `body.menu-open` must continue to lock scroll only while `isMobileMenuOpen` is true, and unlock it the moment that becomes false (src/lib/layouts/Header.svelte:116-124) — any new resize-close logic must still go through setting `isMobileMenuOpen`/`isServicesMenuOpen` to `false` rather than manipulating `body` classes directly, to keep this `$effect` as the single source of truth.
- `businessHoursService` polling (`setInterval(updateBusinessHours, 60000)`, src/lib/layouts/Header.svelte:105) and the scroll listener (`handleScroll`) are unrelated singleton/state machinery and must not be touched.
- The mobile vs. desktop nav split at `$breakpoint-md` (768px, src/scss/core/_variables.scss:76) is existing, intentional layout behavior — the fix must not change which nav renders at which width, only ensure stale open-menu state cannot survive a width/scale change.

## Boundaries
- Do not modify `BusinessHoursService.ts` or `businessHours.ts` (src/lib/services/) — unrelated to menu open/close state, flagged in codebase-map.md as a separate duplication risk.
- Do not modify the mega-menu/mobile-menu markup, link lists, or SCSS layout/grid rules — this is a state-management bug, not a visual/layout bug.
- Do not change the `$breakpoint-md` value or the `display: none` / `@include mix.md` rules in `.desktop-nav` (src/lib/layouts/Header.svelte:406-414) — the breakpoint itself is not the defect.
- Do not touch `+layout.svelte`, other route files, or any component outside `src/lib/layouts/Header.svelte` — the mega menu and mobile menu are both owned entirely by this one file per codebase-map.md's coupling note (line 63: "single point of nav + mega-menu logic").
- Do not introduce a new dependency for resize detection (e.g. a resize-observer library) — native `window.resize`/`matchMedia`/`ResizeObserver` are sufficient and the codebase has no existing pattern of pulling in libs for this kind of thing.

## Acceptance Criteria
- Given the services mega menu is open (`isServicesMenuOpen === true`) at a viewport width ≥768px, when the viewport is resized/rescaled to any width below 768px, then `isServicesMenuOpen` becomes `false` and `#services-mega-menu` is not `.active`.
- Given the services mega menu is open at a viewport width ≥768px, when the viewport is resized/rescaled to a different width that remains ≥768px, then the menu either remains correctly positioned and functional, or closes — but in no case does it become a non-dismissible overlay (i.e., a subsequent click anywhere must always be able to close it via existing `handleClickOutside` logic).
- Given the mobile menu is open (`isMobileMenuOpen === true`) below 768px, when the viewport is resized/rescaled to ≥768px (where `.mobile-menu` markup is unaffected by the desktop-nav display rule and could remain visually active), then `isMobileMenuOpen` becomes `false`, `.mobile-menu` is not `.active`, and `body.menu-open` is removed.
- Given either menu was closed by a resize/scale change, when the user resumes normal interaction (clicking the toggle button), then the menu opens and closes normally with no leftover state from the resize event.
- Given no menu is open, when the viewport is resized/rescaled, then no state changes occur and no errors are thrown (resize handling must be a no-op when both menus are already closed).
- Given the page has just mounted and no resize has occurred yet, when `onMount` runs, then the new resize/orientation listener is registered exactly once and is removed in the `onMount` cleanup function alongside the existing `click` and `scroll` listener removal (src/lib/layouts/Header.svelte:108-112).

## Risks
- `src/lib/layouts/Header.svelte` is flagged high-coupling and is the single point of nav + mega-menu logic (codebase-map.md line 63) — any change here risks affecting the mobile toggle, scroll-shadow behavior, or business-hours display since they share the same component and `mounted` state.
- The existing `onMount`/cleanup pattern already manages two listeners (`click`, `scroll`) plus an interval; adding a third listener without using the same cleanup return path would leak listeners across client-side navigations (SvelteKit re-mounts layout components on certain navigations).
- `isServicesMenuOpen` and `isMobileMenuOpen` are independent state variables with no shared "any menu open" concept — a resize handler touching both must not assume they're mutually exclusive (both could theoretically be true if toggled in sequence without closing, though current UI doesn't allow both open simultaneously by design).
- `requestAnimationFrame` is used in `onMount` to defer the initial click/scroll listener setup to avoid hydration conflicts (src/lib/layouts/Header.svelte:92) — a resize listener added outside that deferred block could fire during hydration and cause a mismatch; placement relative to that `requestAnimationFrame` callback matters.

## Changelog
2026-06-22 — Initial spec from codebase-map.md orientation; root cause located (no resize/orientation listener exists in Header.svelte to close open menus on viewport size change) but not yet fixed. Supersedes the unrelated SEO/business-hours-consolidation spec previously in this file.
