# Debounced Search Demo

## What This Is

A small React + Vite + TypeScript app that demonstrates a debounced client-side search UI built on shadcn/ui. Users type into a search input and see a filtered list of users from the JSONPlaceholder API, with the filter running ~300ms after they stop typing so it doesn't fire on every keystroke.

## Core Value

Typing feels responsive but the filter/render only runs after the user pauses — the debounce must actually work.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Scaffold React + Vite + TypeScript project
- [ ] Configure shadcn/ui and install Input component
- [ ] Fetch users from `https://jsonplaceholder.typicode.com/users` once on mount
- [ ] Filter list by search query, debounced ~300ms via `use-debounce`
- [ ] Render matching results with loading, error, and empty states
- [ ] Highlight matched substring in results
- [ ] Show result count (e.g. "3 users match")
- [ ] Clear-input (×) button to reset the query

### Out of Scope

- Server-side / API search — JSONPlaceholder has no search endpoint; client-side filter is the intent
- `/posts` endpoint — using `/users` only; endpoint toggle not needed for this demo
- Dark mode toggle — not requested for v1; shadcn theming can be added later
- Backend, auth, persistence, routing — this is a single-page demo
- Testing infrastructure beyond typecheck / build — this is a learning-scoped demo

## Context

- Greenfield project. Empty working directory.
- Purpose: demonstrate the debounce pattern cleanly on top of a well-known component library.
- User asked for the `use-debounce` library specifically (over a hand-rolled hook or lodash).
- JSONPlaceholder returns 10 users, so client-side filtering is trivially fast and the debounce is a UX pattern demo more than a perf optimization.

## Constraints

- **Tech stack**: React + Vite + TypeScript — chosen by user
- **UI library**: shadcn/ui — chosen by user; Input component is the primary primitive
- **Data source**: `https://jsonplaceholder.typicode.com/users` — no auth, no search endpoint, fetch-once-and-filter model
- **Debounce library**: `use-debounce` — chosen by user over custom hook or lodash
- **Debounce delay**: ~300ms

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| React + Vite + TypeScript | User-specified stack | — Pending |
| shadcn/ui for components | User-specified; Input component fits the search UI | — Pending |
| `use-debounce` library | User picked it over custom hook / lodash | — Pending |
| Endpoint: `/users` only | User picked users over posts / toggle | — Pending |
| Fetch once, filter client-side | Simplest; matches JSONPlaceholder's lack of search API | — Pending |
| Polish set: count + highlight + clear button | User selected these; dark mode explicitly declined | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-07-01 after initialization*
