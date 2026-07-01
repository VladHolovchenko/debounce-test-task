<!-- GSD:project-start source:PROJECT.md -->

## Project

**Debounced Search Demo**

A small React + Vite + TypeScript app that demonstrates a debounced client-side search UI built on shadcn/ui. Users type into a search input and see a filtered list of users from the JSONPlaceholder API, with the filter running ~300ms after they stop typing so it doesn't fire on every keystroke.

**Core Value:** Typing feels responsive but the filter/render only runs after the user pauses — the debounce must actually work.

### Constraints

- **Tech stack**: React + Vite + TypeScript — chosen by user
- **UI library**: shadcn/ui — chosen by user; Input component is the primary primitive
- **Data source**: `https://jsonplaceholder.typicode.com/users` — no auth, no search endpoint, fetch-once-and-filter model
- **Debounce library**: `use-debounce` — chosen by user over custom hook or lodash
- **Debounce delay**: ~300ms

<!-- GSD:project-end -->

<!-- GSD:stack-start source:STACK.md -->

## Technology Stack

Technology stack not yet documented. Will populate after codebase mapping or first phase.
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->

## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->

## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->

## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->

## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:

- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->

## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
