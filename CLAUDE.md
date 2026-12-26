# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Package manager is **bun** (`bun.lock`, `packageManager: bun@1.3.0`). A stray `package-lock.json` exists but is untracked; don't use npm to install.

```bash
bun dev               # next dev (Turbopack) on http://localhost:3000
bun run build         # next build — also the only type check; there is no separate tsc script
bun run lint          # biome check (lint + format check + import ordering)
bun run lint --write  # apply safe fixes, including import sorting
bun run format        # biome format --write
bunx biome check src/path/to/file.tsx   # lint a single file
```

There is no test runner and no tests. Verification is `bun run lint`, `bun run build`, and looking at the page (see Figma tooling below).

## Stack

Next.js 16.4 (App Router) · React 19.3 · Tailwind CSS v4 · shadcn (`radix-vega` style, unified `radix-ui` package) · Biome 2 · `motion` · `@xyflow/react` + `@dagrejs/dagre` (pedigree trees) · `sonner` toasts.

Next.js 16 differs from older versions — follow AGENTS.md and read `node_modules/next/dist/docs/` before using a Next API. Config in [next.config.ts](next.config.ts) that shapes how pages must be written:

- **`cacheComponents: true`** — anything that reads request-time data (`useSearchParams`, `useParams`, etc.) must sit under a `<Suspense>` boundary or the build fails. This is why most `page.tsx` files are thin server components that export `metadata` and render one client component inside `<Suspense>`, and why the navbar and admin shell are wrapped in Suspense in their layouts.
- Tailwind runs through a Turbopack loader rule (`@tailwindcss/turbopack`), not PostCSS. There is no `tailwind.config` or `postcss.config`; all theme config is in [src/app/globals.css](src/app/globals.css).
- `LayoutProps<"/">` and similar route-typed helpers are globally available generated types.

## Architecture

### Frontend-only, mock-backed

There is **no backend, no API routes, and no data fetching**. The whole app is a clickable UI built from Figma, designed so an API can be swapped in later:

- **Data** — every page imports from [src/lib/mock/](src/lib/mock/). `core.ts` holds shapes shared by the website and admin; the other files are per-area (`registry`, `marketplace`, `marketplace-dashboard`, `events`, `account`, `site`, `admin`, `admin-marketplace`, `admin-events`). The intent is that these exports become fetch calls returning the same shapes, so add new data there rather than inlining it in components.
- **Auth** — [src/lib/session.tsx](src/lib/session.tsx) is a mock session stored in `localStorage` (`bp_mock_session`). All auth state is read through `useSession()`; `signIn()` just writes `DEMO_MEMBER` (or `DEMO_ADMIN`). `role` (`member | breeder | admin`) and `plan` (`free | full`) drive gating: the database upgrade flow sets `plan: "full"`, breeder plans set `role: "breeder"`. `useSession()` deliberately reports signed-out/`ready: false` until hydration to avoid mismatches — check `ready` before redirecting or rendering a signed-out state.
- **Mutable state** — small per-area client stores keep changes visible across pages for the session: a hand-rolled `createStore` + `useSyncExternalStore` pattern (`components/admin/*/store.ts`, `events/events-store.ts`, `account/access-store.ts`, `marketplace/favorites.ts`), and a context provider for the registration flow (`components/registry/registration-store.tsx`, persisted to `sessionStorage`, mounted in `(view)/registry/layout.tsx`). Admin stores reset on reload.
- **Payments/uploads** are simulated; files exist only as object URLs.

### Route areas

`src/app` has three shells:

- **`(view)/`** — public website and signed-in member area, wrapped in the fixed navbar + footer. The navbar is `fixed` (`h-16` / `md:h-24`), so each page offsets its first section with `pt-16 md:pt-24` or more. Sub-areas: `registry` (multi-step apply flow, selected type carried in `?type=`), `database` (pedigree browse/detail, mating simulator, upgrade checkout), `marketplace` (browse, listing detail, access/plans checkout, and the breeder `dashboard/` with its own layout), `events`, `account`, `resources`, plus static pages.
- **`auth/`** — member sign-in/up/verify/reset.
- **`admin/`** — `auth/` and `(panel)/`. The panel is one shell ([src/components/admin/admin-shell.tsx](src/components/admin/admin-shell.tsx)) serving **two admin panels**, "registry" (home `/admin`) and "marketplace" (home `/admin/marketplace`), chosen on the admin sign-in "Select Role" dropdown and stored in `localStorage` (`components/admin/registry/admin-panel.ts`). The shell redirects non-admins to `/admin/auth/signin` and admins to their own panel's home when they open a route belonging to the other panel; profile, notifications and legal routes are shared.

Gating helpers for the public side: `components/extra/auth-guard.tsx` (wraps a trigger; signed-out users get a sign-in/download dialog), `components/registry/require-auth.tsx` (page-level), and the `sign-in-gate` components.

### Components

`src/components/<area>/` mirrors the route areas (`site`, `registry`, `database`, `marketplace`, `marketplace-dashboard`, `events`, `account`, `admin/{registry,marketplace,events}`); route files stay thin and the UI lives here. `components/ui/` is shadcn-generated (add via the shadcn CLI per [components.json](components.json), which also registers the `@solaceui` registry). Each admin/dashboard area has its own small kit file (`ui.tsx`, `kit.tsx`, `table-kit.tsx`) — reuse those before creating new primitives. Path alias: `@/*` → `src/*`.

### Styling and design tokens

Tokens are defined in `globals.css` as `--bp-*` variables (sourced from the Figma "Master Design Standard") and exposed through `@theme inline` as Tailwind colors such as `brand`, `brand-hover`, `ink`, `ink-muted`, `lavender`, `admin-bg`. Prefer these over raw hex values where a token exists. `container-site` is the page-width utility (max 1312px). Fonts are loaded in the root layout: Inter (default sans), Plus Jakarta Sans, Antonio, and Poppins (admin auth cards).

## Figma tooling

Screens are implemented against a Figma file; component comments cite node ids (e.g. `Figma 44327:10054`). Two local scripts work with it:

```bash
node scripts/figma.mjs spec <nodeId> [--depth N]   # compact layout/style tree for a node
node scripts/figma.mjs nodes|images <nodeId...>    # fetch + cache node JSON / 2x PNG renders
node scripts/figma.mjs frames                      # screen manifest → figma-cache/frames.json
node scripts/figma-compare.mjs <nodeId> <route>    # screenshot a running route vs. the Figma render
```

- Results are cached in `figma-cache/`; read the cache (`specs/`, `nodes/`, `images/`, `frames.json`) before hitting the API. The token's monthly quota is small — batch ids into one call and avoid `--force` unless the design changed.
- `FIGMA_TOKEN` is read from `.env`.
- `figma-compare.mjs` needs the dev server running and local Chrome (`CHROME_BIN` to override); it writes `figma-cache/compare/<nodeId>.{actual,side,diff}.png` and prints the differing-pixel share.
- Exported design PDFs and the screen index are in `public/design/`.
