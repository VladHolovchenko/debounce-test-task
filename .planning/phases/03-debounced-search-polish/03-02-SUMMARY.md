---
phase: 03-debounced-search-polish
plan: "02"
subsystem: search-polish
tags:
  - react
  - typescript
  - shadcn
  - lucide
  - accessibility
  - polish
dependency_graph:
  requires:
    - 03-01 (debounced filter — provides debouncedQuery, filteredUsers, UserList, ResultCount)
  provides:
    - HighlightedText component (src/components/HighlightedText.tsx)
    - EmptyState component (src/components/EmptyState.tsx)
    - × clear button in App.tsx (UI-02)
    - empty-state rendering in App.tsx (FILT-04)
    - match highlighting in UserList.tsx (RES-03)
  affects:
    - src/App.tsx
    - src/components/UserList.tsx
tech_stack:
  added: []
  patterns:
    - regex split for case-insensitive highlight (no dangerouslySetInnerHTML)
    - lucide-react X icon for clear button
    - conditional rendering via filteredUsers.length === 0 && debouncedQuery.trim() !== ''
    - role=status for accessible empty-state announcement
key_files:
  created:
    - src/components/HighlightedText.tsx
    - src/components/EmptyState.tsx
  modified:
    - src/components/UserList.tsx
    - src/App.tsx
decisions:
  - HighlightedText uses regex split with gi flags (not replace) to preserve original casing of matched substring
  - EmptyState uses role=status (not aria-live) matching existing loading indicator pattern
  - Clear button positioned absolute inside relative wrapper div; Input gets pr-9 padding so text does not run under button
  - EmptyState gate uses both filteredUsers.length===0 AND debouncedQuery.trim()!=='' to avoid false empty-state on initial load
metrics:
  duration: ~2 minutes
  completed: "2026-07-02"
  tasks: 2
  files: 4
status: complete
requirements_completed:
  - UI-02
  - FILT-04
  - RES-03
---

# Phase 03 Plan 02: UX Polish (highlight, empty state, clear button) Summary

**One-liner:** Lucide X clear button inside the Input, case-insensitive `<mark>` highlighting via regex split in each row, and a `No users match "query"` empty-state — all wired through debouncedQuery for sync with the filter.

## What Was Built

Three user-visible UX polish slices layered on Plan 01's working debounced filter:

1. **× clear button (UI-02):** A `<button type="button" aria-label="Clear search">` with a lucide `X` icon is absolutely positioned inside a `relative` wrapper around the shadcn `Input`. It is hidden when `query.length === 0` and visible as soon as any character is typed. Clicking it calls `setQuery('')`, resetting the controlled input and restoring all 10 users after the 300ms debounce elapses. Keyboard-accessible with a visible focus ring.

2. **`<mark>` highlight (RES-03):** New `HighlightedText` component splits `text` on a case-insensitive regex built from the escaped query, then renders alternating plain `<span>` and `<mark>` elements. Original casing of the matched substring is preserved. When `query.trim() === ''` it renders text as-is with no wrapping. `UserList` now accepts a `query: string` prop and wraps `user.name`, `user.username`, and `user.email` in `<HighlightedText>`.

3. **Empty-state message (FILT-04):** New `EmptyState` component renders `No users match "{query}"` in a `<p role="status">`. App.tsx renders it when `filteredUsers.length === 0 && debouncedQuery.trim() !== ''`, replacing `<UserList>` in that branch. `<ResultCount>` still renders unconditionally above (correctly showing `0 users match`).

### Files Created

- **`src/components/HighlightedText.tsx`** — exports `HighlightedText` and `HighlightedTextProps`. Uses `new RegExp(escaped, 'gi')` with `String.prototype.split` to produce alternating non-match/match parts. No `dangerouslySetInnerHTML`.
- **`src/components/EmptyState.tsx`** — exports `EmptyState` and `EmptyStateProps`. Renders `<p role="status" className="text-sm text-muted-foreground">` with the query interpolated in quotes.

### Files Modified

- **`src/components/UserList.tsx`** — `UserListProps` gains `query: string`. Each `<li>` wraps name/username/email in `<HighlightedText text={...} query={query} />`. Username keeps its `@` prefix outside the highlight: `<>@<HighlightedText text={user.username} query={query} /></>`.
- **`src/App.tsx`** — Input wrapped in `<div className="relative">` with `className="pr-9"` added to `<Input>`. Conditional × button rendered after Input. Success branch now routes to `<EmptyState>` or `<UserList users={filteredUsers} query={debouncedQuery} />` based on match count and debounced query. All Plan 01 state, debounce, and three-state render preserved.

## Verification

- `npm run build` — exits 0
- `npm run lint` — exits 0 for `src/` (pre-existing warnings in `.claude/gsd-core/` are out of scope)
- `grep -rn ": any" src/` — 0 matches
- `grep -rn "dangerouslySetInnerHTML" src/` — 0 matches
- All acceptance criteria grep checks return expected counts

## Deviations from Plan

None — plan executed exactly as written.

## Requirements Completed

- **UI-02**: × button inside Input, `aria-label="Clear search"`, `type="button"`, hidden when `query.length === 0`, `onClick={() => setQuery('')}`, keyboard-accessible with focus ring.
- **FILT-04**: `filteredUsers.length === 0 && debouncedQuery.trim() !== ''` branch renders `<EmptyState query={debouncedQuery} />` with text `No users match "{query}"` and `role="status"`.
- **RES-03**: `HighlightedText` wraps matched substrings in `<mark>` via case-insensitive regex split; `UserList` uses it for name, username, email; `query={debouncedQuery}` passed from App so highlight stays in sync with filter.

## Commits

| Task | Commit | Description |
|------|--------|-------------|
| Task 1: HighlightedText + EmptyState | 51a4a7f | feat(03-02): add HighlightedText and EmptyState presentational components |
| Task 2: Wire into UserList + App | ace3100 | feat(03-02): wire highlight, empty state, and clear button into UserList and App |

## Self-Check

- [x] `src/components/HighlightedText.tsx` exists
- [x] `src/components/EmptyState.tsx` exists
- [x] `src/components/UserList.tsx` modified (query prop + HighlightedText)
- [x] `src/App.tsx` modified (clear button + EmptyState branch + query prop to UserList)
- [x] commit 51a4a7f exists
- [x] commit ace3100 exists
- [x] `npm run build` exits 0
- [x] `npm run lint` exits 0
- [x] no `: any` in src/
- [x] no `dangerouslySetInnerHTML` in src/
