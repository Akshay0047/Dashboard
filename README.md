# Admin Dashboard

React-based admin dashboard built as a frontend interview assignment for Docwo. Displays and manages a user list fetched from [dummyjson.com](https://dummyjson.com/users) with search, pagination, and detail views.

**Live demo:** https://akshay-dashboard.vercel.app

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build
```

## Architecture

```
src/
  api/              # HTTP client + typed endpoint functions
  features/users/   # co-located hooks, components, pages
  components/       # shared UI primitives
  hooks/            # generic hooks
  lib/              # QueryClient config
  routes/           # router definition
```

Feature-first structure: everything for `users` (hooks, components, pages) lives under `features/users/`. Shared UI primitives (`Spinner`, `Skeleton`, `Layout`, `ErrorFallback`) live in `components/`. This keeps feature code self-contained and easy to delete or extend without touching unrelated code.

API calls are isolated in `src/api/` — UI components never call `fetch` directly; they call typed functions that return typed results. This makes it trivial to swap the data source.

## State Management — TanStack Query v5

Chose **TanStack Query** (the spec-preferred option) over Context + useReducer or Zustand because:

- Server state and client state have different lifecycles. React Query handles staleness, background refetch, retries, and deduplication automatically.
- `keepPreviousData` (`placeholderData`) makes page transitions seamless with no layout shifts.
- `queryKey` structure (`['users', { q, page, pageSize }]`) means search + pagination state automatically triggers the right cache entries with zero manual invalidation.
- Built-in devtools for observing cache state during development.

## Performance

| Technique | Where |
|---|---|
| `keepPreviousData` | Prevents skeleton flash on page change |
| `React.memo` on `UserRow` | Prevents unrelated rows re-rendering when parent re-renders |
| Lazy routes via `React.lazy()` | Code-split per page — list and detail load separately |
| Debounced search (400 ms) | `useDebouncedValue` — one API call per pause, not per keystroke |
| `staleTime: 60_000` | Navigating back to same page/query hits cache, no re-fetch |
| Skeleton rows | Avoids layout shift while loading — same row count as page size |
| `loading="lazy"` on avatars | Browser defers off-screen images |

## Trade-offs & Assumptions

- **Pagination over infinite scroll** — page state lives in the URL (`?page=2`) so refreshing or sharing a link lands on the same page. Infinite scroll would lose position on refresh.
- **Separate route for detail view** — `/users/:id` satisfies "no broken pages on refresh" directly. A modal would need URL sync to achieve the same.
- **dummyjson.com** — chosen because it supports server-side search (`/users/search?q=`) and `limit`/`skip` for true server-side pagination, rather than client-side slicing.
- **`vercel.json` rewrite** — `vercel.ts` would need `@vercel/config` installed; using `vercel.json` is the zero-dependency equivalent that Vercel reads natively.
- **No auth layer** — out of scope for the assignment.
