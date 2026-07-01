# Roadmap: Debounced Search Demo

**Created:** 2026-07-01
**Mode:** mvp
**Granularity:** coarse
**Phases:** 3
**Coverage:** 18/18 v1 requirements mapped

## Core Value

Typing feels responsive but the filter/render only runs after the user pauses — the debounce must actually work.

## Phases

- [x] **Phase 1: Scaffold & shadcn setup** — React + Vite + TS project boots to a blank shadcn-styled page with an Input placeholder. *(completed 2026-07-01)*
- [x] **Phase 2: Fetch & render users** — Users load from JSONPlaceholder on mount and render as a list with loading/error/empty states. (completed 2026-07-01)
- [x] **Phase 3: Debounced search & polish** — Typing filters the visible list after ~300ms, with result count, match highlight, and clear button. (completed 2026-07-01)

## Phase Details

### Phase 1: Scaffold & shadcn setup

**Goal:** Developer can run the project locally and see a shadcn-styled page ready to host the search UI.
**Mode:** mvp
**Depends on:** Nothing (first phase)
**Requirements:** SETUP-01, SETUP-02, SETUP-03, SETUP-04
**Success Criteria** (what must be TRUE):

  1. Running `npm run dev` opens a working page in the browser with no console errors.
  2. Running `npm run build` succeeds with zero TypeScript errors.
  3. The page displays a shadcn/ui `Input` component with a placeholder like "Search users…" (no behavior yet).
  4. `use-debounce` can be imported in a component without module resolution errors.

**Plans:** 1 plan
Plans:

- [x] 01-01-PLAN.md — Scaffold Vite React+TS, initialize shadcn+Tailwind, install use-debounce, and render the placeholder `Search users…` Input (walking skeleton) *(completed 2026-07-01)*

### Phase 2: Fetch & render users

**Goal:** User sees the full list of JSONPlaceholder users on page load, with clear feedback while loading and on failure.
**Mode:** mvp
**Depends on:** Phase 1
**Requirements:** DATA-01, DATA-02, DATA-03, DATA-04, UI-01, UI-03, RES-01
**Success Criteria** (what must be TRUE):

  1. On first load, the user briefly sees a loading indicator, then all 10 users appear as rows/cards showing name, username, and email.
  2. If the network request fails (e.g. offline), a human-readable error message replaces the list instead of a blank screen or crash.
  3. The page layout is a centered single-column with the search input above and the results below.
  4. Users are strongly typed in the code (id, name, username, email at minimum) — no `any` on the fetch result.

**Plans:** 1/1 plans complete

- [x] 02-01-PLAN.md

**UI hint**: yes

### Phase 3: Debounced search & polish

**Goal:** User can type a query and see the visible list filter after they pause typing, with count, highlight, and one-click clear.
**Mode:** mvp
**Depends on:** Phase 2
**Requirements:** UI-02, FILT-01, FILT-02, FILT-03, FILT-04, RES-02, RES-03
**Success Criteria** (what must be TRUE):

  1. Typing in the search box updates the visible list only after ~300ms of pause — not on every keystroke.
  2. Filtering is case-insensitive and matches against name, username, or email; clearing the input restores the full list.
  3. A count above the list reflects the current visible results (e.g. "3 users match" or "10 users" when empty query).
  4. The matched substring inside each visible row is visually highlighted (e.g. wrapped in `<mark>`).
  5. When no users match, the list area shows an empty state like `No users match "foo"`; an × button inside the input clears the query in one click.

**Plans:** 2/2 plans complete
Plans:
**Wave 1**

- [x] 03-01-PLAN.md — Debounced filter slice: controlled Input + `useDebounce(query, 300)` + pure `filterUsers` helper (case-insensitive across name/username/email) + `ResultCount` above the list (FILT-01, FILT-02, FILT-03, RES-02)

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 03-02-PLAN.md — Polish slice: clear (×) button inside Input, `<mark>` highlighting of matched substrings via `HighlightedText`, and `No users match "query"` empty-state (UI-02, FILT-04, RES-03)

**UI hint**: yes

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Scaffold & shadcn setup | 1/1 | ✓ Complete | 2026-07-01 |
| 2. Fetch & render users | 1/1 | Complete   | 2026-07-01 |
| 3. Debounced search & polish | 2/2 | Complete    | 2026-07-01 |

## Coverage Map

| Requirement | Phase |
|-------------|-------|
| SETUP-01 | Phase 1 |
| SETUP-02 | Phase 1 |
| SETUP-03 | Phase 1 |
| SETUP-04 | Phase 1 |
| DATA-01 | Phase 2 |
| DATA-02 | Phase 2 |
| DATA-03 | Phase 2 |
| DATA-04 | Phase 2 |
| UI-01 | Phase 2 |
| UI-03 | Phase 2 |
| RES-01 | Phase 2 |
| UI-02 | Phase 3 |
| FILT-01 | Phase 3 |
| FILT-02 | Phase 3 |
| FILT-03 | Phase 3 |
| FILT-04 | Phase 3 |
| RES-02 | Phase 3 |
| RES-03 | Phase 3 |

**Coverage:** 18/18 v1 requirements mapped ✓
**Orphans:** 0
**Duplicates:** 0

---
*Roadmap created: 2026-07-01*
*Last updated: 2026-07-01 after initial creation*
