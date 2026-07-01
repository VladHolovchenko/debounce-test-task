# Walking Skeleton — Debounced Search Demo

**Phase:** 1
**Generated:** 2026-07-01

## Capability Proven End-to-End

A developer running `npm run dev` in a fresh clone sees a shadcn/ui `Input` component with the placeholder "Search users…" rendered in the browser with zero console errors, and `npm run build` produces a clean production bundle with zero TypeScript errors — proving the full frontend build/serve stack works before any real feature is added.

## Architectural Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Framework | Vite 5 + React 18 + TypeScript | Locked in CLAUDE.md. Vite gives fast HMR and a small config surface — right for a UI-pattern demo. |
| UI library | shadcn/ui (Tailwind CSS 3, Radix primitives, class-variance-authority) | Locked in CLAUDE.md. `Input` is the primary primitive; shadcn's copy-in-source model means no runtime library dependency, just files under `src/components/ui/`. |
| Styling | Tailwind CSS 3 via PostCSS + `tailwindcss-animate` | Required by shadcn's default component templates. |
| Debounce library | `use-debounce` | Locked in CLAUDE.md. Imported (but unused) in Phase 1 solely to prove module resolution; wired to real state in Phase 3. |
| Data layer | None in Phase 1 | Walking skeleton is UI-only. Real fetch (`https://jsonplaceholder.typicode.com/users`) lands in Phase 2. |
| Auth | None (public single-page demo) | Explicitly out of scope per REQUIREMENTS.md. |
| Deployment target | Local dev via `npm run dev` (Vite dev server on port 5173) | Demo project — no cloud deploy needed. `npm run build` proves the production path works. |
| Directory layout | `src/App.tsx` (page shell) · `src/components/ui/*` (shadcn primitives, generated) · `src/lib/utils.ts` (shadcn `cn` helper) · `src/main.tsx` (React root) · path alias `@/*` → `src/*` | shadcn's default Vite template layout — minimal, conventional, and every later phase extends it without renegotiation. |

## Stack Touched in Phase 1

- [x] Project scaffold — Vite React+TS template, `package.json`, `tsconfig.json`, `vite.config.ts`, ESLint config emitted by Vite
- [x] Routing — single default route (`/`) served by Vite dev server; no router library yet
- [ ] Database — n/a, skeleton is UI-only (Phase 2 introduces the fetch)
- [x] UI — one interactive element rendered: shadcn/ui `Input` with placeholder "Search users…" (no behavior wired)
- [x] Deployment — `npm run dev` serves the page locally; `npm run build` produces a production bundle. Both are the documented full-stack run commands for this project.

## Out of Scope (Deferred to Later Slices)

Explicit to prevent Phase 2 or 3 from re-litigating Phase 1's minimalism:

- Real data fetching from JSONPlaceholder (Phase 2 — DATA-01..04)
- Rendering the user list (Phase 2 — UI-03, RES-01)
- Loading / error / empty states (Phase 2 — DATA-03, DATA-04)
- Actually calling `useDebounce` with query state (Phase 3 — FILT-01)
- Case-insensitive filter logic across name/username/email (Phase 3 — FILT-02..04)
- Result count, match highlight, clear (×) button (Phase 3 — UI-02, RES-02, RES-03)
- Dark mode toggle, routing, `/posts` endpoint, persistence, tests — permanently out of v1 per REQUIREMENTS.md § v2 / Out of Scope
- Deployment to a hosted preview (Vercel/Netlify) — not required for a local UI-pattern demo

## Subsequent Slice Plan

Each later phase adds one vertical user-visible slice on top of this skeleton without altering any architectural decision above:

- **Phase 2:** User sees the full list of JSONPlaceholder users on page load, with loading and error states. (Adds a `useEffect` fetch, a typed `User` model, and a `UserList` component below the `Input`.)
- **Phase 3:** User can type a query, sees the list filter after ~300ms pause, sees a result count, sees matches highlighted, and can clear the query with a × button. (Wires `useDebounce` to input state, adds filter logic, adds highlight + count + clear affordances.)
