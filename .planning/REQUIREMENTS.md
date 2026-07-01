# Requirements: Debounced Search Demo

**Defined:** 2026-07-01
**Core Value:** Typing feels responsive but the filter/render only runs after the user pauses — the debounce must actually work.

## v1 Requirements

Requirements for the initial (and only) release of this demo. Each maps to a roadmap phase.

### Setup

- [x] **SETUP-01**: Project scaffolded with Vite React + TypeScript template *(Phase 1 — validated 2026-07-01)*
- [x] **SETUP-02**: shadcn/ui initialized (Tailwind, `components.json`, path aliases) with the Input component installed *(Phase 1 — validated 2026-07-01)*
- [x] **SETUP-03**: `use-debounce` installed and importable *(Phase 1 — validated 2026-07-01)*
- [x] **SETUP-04**: `npm run dev` starts a working blank page; `npm run build` succeeds with no type errors *(Phase 1 — validated 2026-07-01)*

### Data

- [x] **DATA-01**: On mount, fetch `https://jsonplaceholder.typicode.com/users` once
- [x] **DATA-02**: Users are typed (id, name, username, email, at minimum)
- [x] **DATA-03**: Loading state is rendered while the fetch is in flight
- [x] **DATA-04**: Fetch failures render an error state with a human-readable message

### Search UI

- [x] **UI-01**: Search input is a shadcn/ui `Input` component with a placeholder
- [x] **UI-02**: Input has a clear-input (×) button that resets the query
- [x] **UI-03**: Layout is a centered single-column page — input above, results below

### Debounce & Filter

- [x] **FILT-01**: Search query is debounced with `use-debounce` at ~300ms before being applied to the filter
- [x] **FILT-02**: Filter matches case-insensitively against user name, username, and email
- [x] **FILT-03**: Empty query renders the full unfiltered list
- [x] **FILT-04**: No results renders an empty state ("No users match \"query\"")

### Results Display

- [x] **RES-01**: Each matching user is rendered as a row/card showing name, username, and email
- [x] **RES-02**: Result count is shown above the list (e.g. "3 users match" / "10 users")
- [x] **RES-03**: The matched substring inside each result is visually highlighted (e.g. `<mark>`)

## v2 Requirements

Not committed; noted so they don't get re-litigated.

### Extensions

- **EXT-01**: Toggle between `/users` and `/posts` endpoints
- **EXT-02**: Dark mode toggle using shadcn theming
- **EXT-03**: Persist last query in `localStorage`
- **EXT-04**: Unit tests for the debounce timing and filter logic

## Out of Scope

| Feature | Reason |
|---------|--------|
| Server-side search endpoint | JSONPlaceholder has no search API — client-side filter is the demo's point |
| Routing / multi-page navigation | Single-screen demo |
| Auth / persistence / backend | Explicitly out of scope for a UI-pattern demo |
| Custom `useDebounce` hook | User chose `use-debounce` library over a hand-rolled hook |
| Dark mode toggle | Explicitly declined by user in v1 |
| `/posts` endpoint | User picked `/users` only for v1 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| SETUP-01 | Phase 1 | ✓ Validated |
| SETUP-02 | Phase 1 | ✓ Validated |
| SETUP-03 | Phase 1 | ✓ Validated |
| SETUP-04 | Phase 1 | ✓ Validated |
| DATA-01 | Phase 2 | Complete |
| DATA-02 | Phase 2 | Complete |
| DATA-03 | Phase 2 | Complete |
| DATA-04 | Phase 2 | Complete |
| UI-01 | Phase 2 | Complete |
| UI-03 | Phase 2 | Complete |
| RES-01 | Phase 2 | Complete |
| UI-02 | Phase 3 | Complete |
| FILT-01 | Phase 3 | Complete |
| FILT-02 | Phase 3 | Complete |
| FILT-03 | Phase 3 | Complete |
| FILT-04 | Phase 3 | Complete |
| RES-02 | Phase 3 | Complete |
| RES-03 | Phase 3 | Complete |

**Coverage:**

- v1 requirements: 18 total
- Mapped to phases: 18 ✓
- Unmapped: 0

---
*Requirements defined: 2026-07-01*
*Last updated: 2026-07-01 after roadmap creation (traceability populated)*
