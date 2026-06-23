# Scotia Performance — Design System

Tailwind-first. Design tokens are the single source of truth in `src/app.css`; the
SCSS layer and Svelte primitives consume them. Prefer Tailwind utilities in markup
and tokens (`var(--*)`) in scoped styles. Avoid hardcoded hex/px values.

## Tokens (single source of truth)

Defined once in `src/app.css`:

- **`@theme { … }`** — canonical tokens. Tailwind v4 generates both utilities and
  CSS variables from these:
  - `--color-scotia-blue` → `bg-scotia-blue`, `text-scotia-blue`, `border-scotia-blue`, …
  - `--font-*`, `--text-*`, `--radius-*`, `--shadow-*` → matching utilities + vars.
- **`:root { … }` compat bridge** — maps legacy names (`--scotia-blue`, `--spacing-4`,
  `--border-radius-lg`, `--z-index-header`, `--transition-normal`, …) onto the
  canonical tokens so existing styles keep working. Add new values to `@theme`, not here.
- **Section rhythm**: `--section-heading-gap` / `--section-heading-gap-mobile`.

`src/scss/core/_variables.scss` is a **compile-time mirror** of these values for SCSS
that needs them at build time (e.g. `color.adjust()`, breakpoints in mixins). Keep it
in sync with `app.css`; it intentionally emits no `:root` block.

## SCSS layer (`src/scss/`)

Entry: `src/app.scss` → `@use './scss/main'`. `main.scss` wires everything up.

- `core/_reset.scss` — **the only place** for the reset + `html`/`body`/`main` base
  rules (box-sizing, overflow, sizing, base typography). Do **not** redefine these in
  `app.scss`, `main.scss`, or `+layout.svelte`.
- `core/_variables.scss` — SCSS token mirror (see above).
- `core/_mixins.scss` — breakpoints (`sm`/`md`/`lg`/…), flex/heading/card/button helpers.
- `components/_structure.scss` — layout + grid, and the single `.container`
  (max-width 1200, responsive padding). Components use this class; don't redefine it.
- `components/_ui-elements.scss` — base typography (`h1`–`h6`), `.btn*` / `.cta-button`,
  forms. This is the single source for shared button styles.
- `pages/*` — page-scoped (BEM-namespaced) styles.

## Primitives (`src/lib/components/`)

- **`SectionHeading.svelte`** — standardized section title + optional subtitle and the
  spacing around it. Props: `title`, `subtitle?`, `id?`, `align="center" | "left"`.
  Owns the gap to the content below via `--section-heading-gap`.
- **`Card.svelte`** — standard white surface (radius, border, shadow, hover lift).
  Props: `featured?` (navy border + gradient), `interactive?` (hover lift, default on),
  `class?` (merge extra utilities, e.g. `p-8 rounded-[0.75rem]`).

## Conventions

- Component-specific styling lives in the component's own scoped `<style>` block —
  not in `app.scss`.
- Don't re-implement the reset, `.container`, section titles, or card surfaces;
  use the single source / primitive above.
- New shared surfaces or controls → extend the primitive or `_ui-elements.scss`,
  not a one-off copy.

## Known follow-ups

- `PerformanceServices` cards keep a bespoke shimmer/stat treatment (not yet on `Card`).
- Per-component scoped styles can be migrated to Tailwind utilities incrementally.
- The webfont `@import` in `app.scss` could move to a `<link>` in `app.html` for perf.
