# Decision log — Character Catalog (Task 2)

## 2026-12-21 — Router choice

- **Did:** Decision only, no code yet. Route plan: `Layout` (header with the title "Character Catalog", links to Catalog and About, and an `Outlet`); inside it `/` is `CatalogPage` with a nested `character/:id` route (`CharacterDetails`, shown beside the list through the `Outlet` in `CatalogPage`); `/about` is `AboutPage`; `*` is `NotFoundPage`. Work order: routes, About and 404, deploy to Netlify, list with pagination and search, details, unit tests, e2e tests.
- **Options considered:** React Router vs TanStack Router. Criteria: the API actually needed (nested layouts, params, search params), the data loading model, bundle size and learning cost, how the router pairs with later state/query library choices. Reading: `docs/router.md` → Getting Started, API Reference.
- **Decision & justification:** React Router — "the course theory is about it, and it has everything I need: nested routes, params and search params."
- **Concepts explained:** —
- **TODO:** —

## 2026-12-21 — React Router mode

- **Did:** Decision only, no code yet.
- **Options considered:** Data mode (loaders/actions) vs declarative mode (data fetched in components). Criteria: the app's size, where loading and error states are handled, testability. Reading: `docs/router.md` → Getting Started and the data router links.
- **Decision & justification:** Declarative — "the app is small, and I already loaded data in useEffect with AbortController in Task 1."
- **Concepts explained:** —
- **TODO:** —

## 2026-12-21 — URL schema

- **Did:** Decision only, no code yet. List: `/?page=2&search=rick`. Details: `/character/42?page=2&search=rick`.
- **Options considered:** Query params (`?page=2&search=rick`) vs path segments (`/:page/:id`) or a mix. Criteria: shareable and bookmarkable links, back/forward behavior, visible state always matching the URL. Reading: `docs/router.md` → Basic Routing, Hooks (`useSearchParams`, `useParams`).
- **Decision & justification:** "Page and search are filters for the list, so they go into the query. The selected character is one item, so its id goes into the path. I can share a link, and the back and forward buttons work."
- **Concepts explained:** —
- **TODO:** Decide what happens when the URL has no `page` (the task requires `page` to always be in the URL, even `?page=1`).

## 2026-12-21 — Unit testing strategy

- **Did:** Decision only, no code yet.
- **Options considered:** What to cover with Vitest/RTL vs E2E; how to mock the network in unit tests. Reading: `docs/README.md` → Vitest / RTL links.
- **Decision & justification:** Vitest + RTL for routes, pagination, search and details; render `App` in `MemoryRouter`, mock fetch with `vi.stubGlobal` — "it is fast and does not need the network."
- **Concepts explained:** —
- **TODO:** —

## 2026-12-21 — E2E scope and structure

- **Did:** Decision only, no code yet.
- **Options considered:** Which user journeys to cover; page-object helpers vs inline locators; running against the built app. Reading: `docs/README.md` → Playwright link.
- **Decision & justification:** 4 scenarios (pagination, open and close details, search, 404), locators inline in the specs — "there are only a few scenarios, so an extra layer is not needed."
- **Concepts explained:** —
- **TODO:** —
