# Requirements: Debounced Search Demo

**Defined:** 2026-07-01
**Core Value:** Typing feels responsive but the filter/render only runs after the user pauses — the debounce must actually work.

## v1 Requirements

Requirements for the initial (and only) release of this demo. Each maps to a roadmap phase.

### Setup

- [ ] **SETUP-01**: Project scaffolded with Vite React + TypeScript template
- [ ] **SETUP-02**: shadcn/ui initialized (Tailwind, `components.json`, path aliases) with the Input component installed
- [ ] **SETUP-03**: `use-debounce` installed and importable
- [ ] **SETUP-04**: `npm run dev` starts a working blank page; `npm run build` succeeds with no type errors

### Data

- [ ] **DATA-01**: On mount, fetch `https://jsonplaceholder.typicode.com/users` once
- [ ] **DATA-02**: Users are typed (id, name, username, email, at minimum)
- [ ] **DATA-03**: Loading state is rendered while the fetch is in flight
- [ ] **DATA-04**: Fetch failures render an error state with a human-readable message

### Search UI

- [ ] **UI-01**: Search input is a shadcn/ui `Input` component with a placeholder
- [ ] **UI-02**: Input has a clear-input (×) button that resets the query
- [ ] **UI-03**: Layout is a centered single-column page — input above, results below

### Debounce & Filter

- [ ] **FILT-01**: Search query is debounced with `use-debounce` at ~300ms before being applied to the filter
- [ ] **FILT-02**: Filter matches case-insensitively against user name, username, and email
- [ ] **FILT-03**: Empty query renders the full unfiltered list
- [ ] **FILT-04**: No results renders an empty state ("No users match \"query\"")

### Results Display

- [ ] **RES-01**: Each matching user is rendered as a row/card showing name, username, and email
- [ ] **RES-02**: Result count is shown above the list (e.g. "3 users match" / "10 users")
- [ ] **RES-03**: The matched substring inside each result is visually highlighted (e.g. `<mark>`)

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

Populated during roadmap creation by `gsd-roadmapper`.

| Requirement | Phase | Status |
|-------------|-------|--------|
| SETUP-01..04 | TBD | Pending |
| DATA-01..04 | TBD | Pending |
| UI-01..03 | TBD | Pending |
| FILT-01..04 | TBD | Pending |
| RES-01..03 | TBD | Pending |

**Coverage:**
- v1 requirements: 18 total
- Mapped to phases: 0 (pending roadmap)
- Unmapped: 18 ⚠️

---
*Requirements defined: 2026-07-01*
*Last updated: 2026-07-01 after initial definition*
