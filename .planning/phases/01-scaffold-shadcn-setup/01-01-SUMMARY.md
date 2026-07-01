---
phase: 01-scaffold-shadcn-setup
plan: 01
subsystem: ui
tags: [vite, react, typescript, tailwind, shadcn, use-debounce, scaffold, walking-skeleton]

requires:
  - phase: none
    provides: greenfield starting point
provides:
  - Vite + React + TypeScript project scaffold ready for feature work
  - Tailwind CSS 3 + shadcn/ui component library initialized
  - shadcn `Input` primitive component available at `@/components/ui/input`
  - `use-debounce` library installed and proven to resolve at build time
  - Path alias `@/*` → `src/*` wired for both TypeScript and Vite
  - Single-page centered layout shell rendering the search input placeholder
affects: [02-fetch-users, 03-debounced-search]

tech-stack:
  added:
    - vite@8
    - react@19
    - typescript@6
    - tailwindcss@3
    - tailwindcss-animate
    - shadcn (CLI + Input primitive)
    - use-debounce@10
    - clsx + tailwind-merge (via shadcn's cn helper)
    - class-variance-authority
    - radix-ui (shadcn Input dep)
    - @types/node (for path alias resolution)
  patterns:
    - "Path alias `@/*` → `src/*` in tsconfig.app.json + tsconfig.json + vite.config.ts"
    - "shadcn components at `src/components/ui/*` with `cn` helper at `src/lib/utils.ts`"
    - "Tailwind theme extends via HSL CSS variables in `src/index.css` under `:root`"
    - "Single centered column layout: `min-h-screen flex flex-col items-center` + inner `max-w-md w-full mx-auto`"

key-files:
  created:
    - package.json
    - vite.config.ts
    - tsconfig.json
    - tsconfig.app.json
    - tsconfig.node.json
    - tailwind.config.js
    - postcss.config.js
    - components.json
    - src/App.tsx
    - src/main.tsx
    - src/index.css
    - src/lib/utils.ts
    - src/components/ui/input.tsx
    - index.html
  modified: []

key-decisions:
  - "Kept Tailwind v3 (not v4) to match shadcn's current CLI-generated config layout"
  - "Removed deprecated tsconfig `baseUrl` — TS 6 emits TS5101; `paths` works without it when values are tsconfig-relative"
  - "Scaffolded via a temp directory + `cp -R` instead of `--overwrite` to preserve `.planning/`, `.claude/`, `.git/`"
  - "`useDebounce('', 300)` wired to `<Input defaultValue={debounced}>` as the module-resolution proof — no useState yet (Phase 3 owns that)"

patterns-established:
  - "Walking Skeleton = one visible UI element proving the full build/serve stack, no data or interactivity beyond a placeholder"
  - "Ellipsis literal `…` (U+2026), never three dots, for user-visible strings"
  - "Vite alias uses `path.resolve(__dirname, './src')` with `@types/node` installed as devDep"

requirements-completed:
  - SETUP-01
  - SETUP-02
  - SETUP-03
  - SETUP-04

coverage:
  - id: D1
    description: "Vite React+TS project scaffolded and boots via npm run dev"
    requirement: SETUP-01
    verification:
      - kind: manual_procedural
        ref: "human ran `npm run dev` and confirmed the browser rendered the page at http://localhost:5173"
        status: pass
    human_judgment: true
    rationale: "Requires human eyes-on the browser to confirm the page actually rendered (build passing does not prove the runtime rendered anything visible)."
  - id: D2
    description: "shadcn/ui initialized with Tailwind and Input primitive installed"
    requirement: SETUP-02
    verification:
      - kind: other
        ref: "existence of components.json, src/lib/utils.ts (exports cn), src/components/ui/input.tsx (exports Input)"
        status: pass
      - kind: manual_procedural
        ref: "human confirmed the rendered Input has visible shadcn styling in the browser (border, subtle background, rounded corners)"
        status: pass
    human_judgment: true
    rationale: "Existence of files can be checked automatically, but 'has visible shadcn styling' is a visual judgment requiring a browser."
  - id: D3
    description: "use-debounce library installed and importable"
    requirement: SETUP-03
    verification:
      - kind: automated_ui
        ref: "npm run build — Vite bundled `useDebounce` from `use-debounce` cleanly (proven by the 221 kB bundle)"
        status: pass
    human_judgment: false
  - id: D4
    description: "npm run dev and npm run build both succeed"
    requirement: SETUP-04
    verification:
      - kind: other
        ref: "npm run build (orchestrator ran it) — exit 0, tsc -b clean, Vite emitted 221 kB bundle in dist/"
        status: pass
      - kind: manual_procedural
        ref: "human ran npm run dev and confirmed clean browser console"
        status: pass
    human_judgment: true
    rationale: "npm run dev is a long-running process; validating 'zero console errors' requires a browser session."

duration: ~15min
completed: 2026-07-01
status: complete
---

# Phase 1 — Plan 01-01 Summary

**Vite 8 + React 19 + TypeScript 6 scaffold with Tailwind CSS 3, shadcn/ui `Input`, and `use-debounce` — page renders a centered `Search users…` placeholder over a proven full-stack build.**

## Performance

- **Duration:** ~15 min (executor runtime; not counting user browser verification)
- **Completed:** 2026-07-01
- **Tasks:** 3 (2 auto + 1 human-verify)
- **Files created:** 14
- **Files modified:** 2 (tsconfig fixes post-checkpoint)

## Accomplishments

- Bootstrapped a greenfield project from empty state while preserving `.planning/`, `.claude/`, `.git/`
- Wired Tailwind CSS 3 + shadcn/ui + Input primitive + `use-debounce` in one plan
- Rendered a single centered shadcn `Input` with placeholder `Search users…` (unicode ellipsis)
- Made `useDebounce` a live import (not dead code) so TS strict mode + Vite bundler both confirm module resolution
- Verified `npm run build` produces a clean 221 kB bundle; human verified `npm run dev` renders in the browser with clean console

## Task Commits

1. **Task 1: Scaffold Vite React+TS + Tailwind + shadcn + use-debounce** — `2791743` (feat)
2. **Task 2: Rewrite App.tsx with centered shadcn Input + use-debounce module-resolution proof** — `f41c73e` (feat)
3. **Task 3: Human-verify build + dev** — approved after post-checkpoint tsconfig fix (see Deviations)

**Post-checkpoint fix:** `(pending hash)` fix(01-01): drop deprecated tsconfig baseUrl (TS 6 TS5101)

## Files Created/Modified

- `package.json` — declares vite, react, react-dom, typescript, tailwindcss@3, tailwindcss-animate, use-debounce, plus shadcn deps (clsx, tailwind-merge, class-variance-authority, radix-ui)
- `vite.config.ts` — `@vitejs/plugin-react` + `resolve.alias['@']` → `src/`
- `tsconfig.json` + `tsconfig.app.json` — path aliases `@/*` → `./src/*`, strict mode, `noUnusedLocals`, bundler resolution
- `tailwind.config.js` — content globs cover `index.html` + `src/**/*.{ts,tsx}`, HSL CSS variable theme, `tailwindcss-animate` plugin
- `postcss.config.js` — tailwindcss + autoprefixer
- `components.json` — shadcn manifest (style: default, base-color: slate, tsx: true, aliases point to `@/components` and `@/lib/utils`, RSC: false)
- `src/lib/utils.ts` — exports `cn` (clsx + tailwind-merge composer)
- `src/components/ui/input.tsx` — shadcn Input primitive (Tailwind v3 canonical version)
- `src/App.tsx` — renders one centered `<Input placeholder="Search users…" defaultValue={debounced}>` with `useDebounce('', 300)` as the module-resolution proof
- `src/main.tsx` — React root, imports `./index.css`
- `src/index.css` — Tailwind directives + shadcn HSL CSS variables
- `index.html` — Vite entry HTML

## Decisions Made

- **Tailwind v3 over v4** — shadcn's CLI still generates v3-shaped config; forcing v4 would have required rewriting the Input component's utility classes and the theme layer.
- **Removed deprecated `baseUrl`** — TS 6 emits `TS5101` on `baseUrl`; the `@/*` alias works without it because path values are already tsconfig-relative (`./src/*`).
- **Scaffolded via temp dir + `cp -R` instead of `--overwrite`** — Vite v9's CLI wouldn't scaffold non-interactively into a non-empty dir except with `--overwrite`, which would delete `.planning/`, `.claude/`, `.git/`.
- **`useDebounce` wired to `defaultValue`, not `useState`** — the plan requires a live (non-dead-code) import as the SETUP-03 proof, but explicitly defers real state to Phase 3.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 — Blocking] Vite scaffold cannot overwrite non-empty dir non-interactively without destroying protected dirs.**
- **Found during:** Task 1 (initial `npm create vite@latest .` invocation)
- **Issue:** Vite v9 requires `--overwrite` to write into a non-empty directory; `--overwrite` would delete `.planning/`, `.claude/`, `.git/`.
- **Fix:** Scaffolded into `/tmp/vite-scaffold/my-app`, then `cp -R` the emitted files into the working directory. The three protected dirs survived.
- **Committed in:** `2791743`

**2. [Rule 3 — Blocking] shadcn v4 CLI + Tailwind v4 output vs. plan-locked Tailwind v3.**
- **Found during:** Task 1 (after `npx shadcn@latest init`)
- **Issue:** shadcn v4.12.0's init emits Tailwind v4 CSS (`@import "shadcn/tailwind.css"`, OKLCH colors, `@theme` layer) — incompatible with the plan-locked Tailwind v3.
- **Fix:** Overwrote `src/index.css` with a Tailwind v3-compatible variant using `@tailwind base/components/utilities` directives and HSL CSS variables matching `tailwind.config.js`. Updated `components.json` `baseColor` from `neutral` → `slate` for palette consistency.
- **Committed in:** `2791743`

**3. [Rule 3 — Blocking] shadcn v4 Input.tsx uses Tailwind v4-only utility classes.**
- **Found during:** Task 1 (after `npx shadcn@latest add input`)
- **Issue:** The generated `src/components/ui/input.tsx` used v4-only utilities (`ring-3`, `outline-ring/50`, `dark:bg-input/30`) that don't exist in Tailwind v3.
- **Fix:** Replaced with the canonical Tailwind v3-era shadcn Input (`React.forwardRef`, `ring-2`, `focus-visible:ring-ring`, `focus-visible:ring-offset-2`). `cn` import from `@/lib/utils` and named export `Input` unchanged.
- **Committed in:** `2791743`

**4. [Rule 3 — Blocking] TS 6 emits TS5101 on tsconfig `baseUrl`.**
- **Found during:** Task 3 (orchestrator ran `npm run build` for the human as early-signal support)
- **Issue:** `tsc -b` failed with `tsconfig.app.json(26,5): error TS5101: Option 'baseUrl' is deprecated and will stop functioning in TypeScript 7.0`.
- **Fix:** Removed `baseUrl` from both `tsconfig.json` and `tsconfig.app.json`. `@/*` alias still resolves because path values are tsconfig-relative (`./src/*`).
- **Verification:** `npm run build` completed cleanly, produced 221 kB bundle.
- **Committed in:** (post-checkpoint fix commit)

**5. [Rule 3 — Note, non-blocking] Vite v9 template drift vs. plan's file list.**
- **Found during:** Task 1
- **Issue:** Vite v9 emits `.oxlintrc.json` instead of `.eslintrc.cjs`; no `src/vite-env.d.ts` (types via `tsconfig.app.json`); different asset shape (no `public/vite.svg` / `src/assets/react.svg` — replaced by `public/favicon.svg`, `public/icons.svg`, `src/assets/hero.png`, etc.).
- **Fix:** Accepted template as-is. `files_modified` in PLAN.md reflected the pre-v9 template shape — template-generation drift, not a plan defect. No Success Criterion affected.
- **Committed in:** `2791743`

---

**Total deviations:** 5 auto-fixed (4 blocking + 1 note); no scope creep — every fix was necessary to satisfy the plan's Success Criteria.

## Issues Encountered

- `npm create vite@latest` blocks on non-empty dirs — worked around via temp-dir scaffolding.
- shadcn CLI upgraded to v4 and defaults to Tailwind v4 — reverted to v3 config and canonical v3 Input.
- TypeScript 6 deprecates `baseUrl` — dropped it; the alias works without.

## User Setup Required

None — no external services, no env vars, no dashboards to configure.

## Next Phase Readiness

**Phase 2: Fetch & render users** is unblocked.

- `useDebounce` import is already live in `src/App.tsx` (Phase 3 will re-wire it to real state).
- The centered `max-w-md w-full mx-auto` column is ready to accept a results list below the Input (Phase 2's UI-03).
- No blockers or open questions.

---
*Phase: 01-scaffold-shadcn-setup*
*Completed: 2026-07-01*
