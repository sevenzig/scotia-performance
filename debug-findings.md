## Meta
date: 2026-06-22
spec-ref: repair-spec.md (2026-06-22)
map-ref: codebase-map.md (2026-06-21)

## Observed Error / Symptom
The services mega menu (and, by the same mechanism, the mobile menu) does not close when the viewport is resized/rescaled while it is open. It remains visible as a blocking full-width overlay over page content and cannot be dismissed by further interaction — only a full page refresh clears it.

## Intended Behavior
Whichever menu is open should close (or at minimum never persist as a non-dismissible overlay) when the viewport size or scale changes, the same way it closes on an outside click or a link click.

## Actual Behavior
`src/lib/layouts/Header.svelte` registers exactly three listeners in `onMount` (src/lib/layouts/Header.svelte:88-113): `document` `click` → `handleClickOutside`, `window` `scroll` → `handleScroll`, and a `setInterval` for business hours. There is no `resize`, `orientationchange`, or `matchMedia` listener anywhere in the file. `isServicesMenuOpen` and `isMobileMenuOpen` are only ever set back to `false` by `closeMegaMenu`, `closeMobileMenu`, or `handleClickOutside` — all three are triggered exclusively by click events. A resize event never reaches any of them.

The mega menu (`#services-mega-menu`, lines 161-234) lives inside `.desktop-nav`, which is `display: none` below the 768px (`$breakpoint-md`) breakpoint and `display: flex` at/above it (lines 406-414). The menu itself is `position: fixed; top:80px; left:0; width:100%; z-index:999` with `.active { opacity:1 !important; visibility:visible !important; display:block !important; }` (lines 478-502). If `isServicesMenuOpen` is `true` when the viewport crosses back above 768px (e.g., the user opens it at desktop width, then narrows and widens the window, or changes OS display scale) with no click in between, the full-viewport-width overlay reappears/persists with no resize-driven path to close it. The same gap applies to `.mobile-menu` (lines 601-619) and the `body.menu-open` scroll lock (lines 116-124) tied to `isMobileMenuOpen`.

## Root Cause
Confidence: high. Both menu-open booleans are mutated only inside click-driven handlers; no code path observes viewport width/scale changes at all, so state set while open at one breakpoint silently survives a resize across that breakpoint, and the corresponding CSS `.active` overlay reflects that stale state.

## Competing Hypotheses
- Considered whether `handleClickOutside`'s `contains()` check was failing to match the toggle button or menu element after a resize (e.g., due to layout reflow detaching matched nodes). Ruled out: `document.getElementById`/`querySelector` re-query the live DOM on every click, and neither element is removed or replaced on resize — only its CSS `display` changes via the parent `.desktop-nav` rule. The handler logic itself is unaffected by resize; it simply never fires unless a click occurs.
- Considered whether the bug was specific to the mega menu's CSS (e.g., `!important` overriding the parent's `display:none` and causing it to render unexpectedly). Ruled out: a `display:none` ancestor suppresses the box tree for all descendants regardless of the descendant's own `display` value — the `!important` only matters when `.desktop-nav` is itself visible (≥768px). This makes the *closing* gap the actual defect, not a separate rendering leak.

## Blast Radius
- `src/lib/layouts/Header.svelte` — sole file requiring changes; owns both menu state variables, the `onMount`/cleanup listener registration, and the markup/CSS for both menus (per codebase-map.md's coupling note: "single point of nav + mega-menu logic", high-coupling).
- `isServicesMenuOpen`, `isMobileMenuOpen` — internal `$state` variables, written from a new resize handler in addition to existing click handlers.
- `onMount`'s cleanup return function (lines 108-112) — must be extended to remove the new listener, or it leaks across SvelteKit layout re-mounts.
- No other file imports or reads these two state variables (confirmed: they are local to this component, not exported); `+layout.svelte` and all route pages are unaffected.
- `BusinessHoursService.ts`, `businessHours.ts`, `location.ts`, `theme.ts` — unrelated, not in blast radius.
