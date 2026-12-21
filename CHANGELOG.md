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
- **Decision & justification:** Declarative — "the app is small, and loading data in useEffect with AbortController is the simple way from the hooks theory, so I don't need loaders here." (Reason reworded by the student on 2026-12-21; first version: "I already loaded data in useEffect with AbortController in Task 1.")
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

## 2026-12-21 — Base routes, Layout, About and 404

- **Did:** Student wrote the route tree: `BrowserRouter` in `main.tsx`, `Routes` in `App.tsx`, `Layout` (header, `NavLink`s, `Outlet`), `AboutPage`, `NotFoundPage` with a link back to the catalog, a stub `CatalogPage` with its own `Outlet`. Tests render `App` in `MemoryRouter` and cover the catalog heading, About and 404. Lint and unit tests pass. Reviewed by the AI: route tree and 404 work; open points are the nav link label, a typo in the catalog heading, how the catalog link will keep `?page`, and 404 for deeper unknown URLs.
- **Options considered:** No new decision point; this step implements the logged router, mode and route-plan decisions.
- **Decision & justification:** `BrowserRouter` in `main.tsx`, not in `App.tsx` — "so App has only the routes, and in tests I can wrap App in MemoryRouter with any start URL."
- **Concepts explained:** How the layout's `Outlet` renders the matching child route; the `*` route catches unmatched URLs.
- **Skills used:** /routing-review
- **TODO:** Closed in the next entry.

## 2026-12-21 — Review fixes for the route tree

- **Did:** Student fixed the review points: the outer `Layout` route has no path; `CatalogPage` is a normal route at `/` (not an index route); nav link renamed to "Catalog"; typo fixed ("Characters"); the Catalog and 404 links go to `/?page=1`; added a test that `/about/x` shows 404. Lint, format and 4 unit tests pass.
- **Options considered:** For the catalog route: `index` route vs a normal route with `path="/"`. For a URL without `page`: what the app does when `/` is opened bare. Reading: `docs/router.md` → Routing, NavLink.
- **Decision & justification:** Normal route, not index — "an index route can't have children, and CatalogPage will get character/:id." Bare `/` — CatalogPage will set `page=1` with `{ replace: true }` "so the page is always in the URL" (closes the URL schema TODO). NavLink to `/` not highlighted on `/character/42` — "OK for this task, because the details open inside the catalog page anyway."
- **Concepts explained:** Index routes vs path routes; `*` catches any URL whose full path no route matches (e.g. `/about/x`). Student explained back: `{ replace: true }` keeps Back from bouncing between `/` and `/?page=1`; without an SPA fallback Netlify serves its own 404 for `/about`, so `public/_redirects` with `/* /index.html 200` is needed.
- **Skills used:** /routing-review
- **TODO:** Implement the `page=1` redirect in the list step.

## 2026-12-21 — Deploy to Netlify

- **Did:** Student deployed the app to Netlify: https://my-rs-react-setup-5ln8.netlify.app/ — build command `pnpm build`, publish directory `dist`, SPA fallback in `public/_redirects` (`/* /index.html 200`). Checked by the AI over HTTP: `/`, `/about`, `/?page=1` and `/qwerty` all return `index.html` with status 200.
- **Options considered:** No new decision point; Netlify was chosen in the work plan.
- **Decision & justification:** `pnpm build` "runs tsc and vite build"; `dist` "because Vite puts the built app there".
- **Concepts explained:** With the fallback the server answers 200 for any URL, so "not found" is shown by the app's `*` route, not by Netlify. Netlify builds from the pushed branch.
- **TODO:** Add the live link to the PR description. (Student confirmed in the browser: `/about` by direct link, reload on `/?page=1` and `/qwerty` show the right pages.)

## 2026-12-21 — Plan for the list, pagination and search

- **Did:** Plan only, no code yet. Types in `src/api/characters.ts`: `Character` (id, name, status, species, gender, image, origin.name, location.name) and `CharactersPage` (`info.pages`, `results: Character[]`). Hook `useCatalogParams` reads `page` and `search` with `useSearchParams`, gives `setPage` (keeps search) and `setSearch` (sets page=1), and sets `page=1` with `{ replace: true }` when `page` is missing. Hook `useCharacters(page, search)` fetches in `useEffect` with `AbortController` and aborts the old request when params change. Components: `SearchForm` (controlled input), `CharacterList` (names), `Pagination` (Prev, Page X of Y, Next).
- **Options considered:** Follows the logged URL schema and mode decisions. Reading: `docs/router.md` → URL values, `useSearchParams`.
- **Decision & justification:** API 404 for "nothing found" is shown as an empty list, not an error. Only `info.pages` is kept from `info` — "I need only pages for the Next button."
- **Concepts explained:** —
- **TODO:** Closed in the next entry.

## 2026-12-21 — Edge cases for the list

- **Did:** Plan only, no code yet. Student answered the open questions from the list plan.
- **Options considered:** Invalid `page` values; search on every letter vs on submit; syncing a controlled input with the URL on Back; telling an aborted request from a real error; API 404 for a page past the end. Reading: `docs/router.md` → `useSearchParams`.
- **Decision & justification:**
  - Invalid `page` (`abc`, `0`, `-3`): `Number()`, anything not a whole number above 0 becomes page 1 and the URL is replaced with `page=1` — "so the URL always matches the visible page, and I don't need as."
  - Search goes into the URL on submit — "so there is no request and no history entry for every letter."
  - `<SearchForm key={search} initialValue={search} />` — "when search in the URL changes, React creates the form again, and the input takes the value from the URL."
  - Check `controller.signal.aborted` in `.then` and `.catch` — "my cleanup cancelled this request, so I ignore its result and its error. Only a real error sets the error state."
  - `?search=rick&page=99` shows "Nothing found" — "there are no characters on page 99, so Nothing found is true, and the URL still matches what I show."
- **Concepts explained:** A `key` change makes React unmount and mount a component again with fresh state.
- **TODO:** —

## 2026-12-21 — List, pagination and search: first version

- **Did:** Student wrote all three layers at once: `src/api/characters.ts` (types and `fetchCharacters`, API 404 → empty list), hooks `useCatalogParams` and `useCharacters`, components `SearchForm`, `CharacterList`, `Pagination`, and the list in `CatalogPage`. `App.test.tsx` now stubs `fetch` with `vi.stubGlobal`. After lint, two changes by the student: `SearchForm` has no `useEffect` (the `key={search}` remount handles URL changes); `useCharacters` keeps one result tagged with a `page|search` key and computes `isLoading` during render, because `setIsLoading(true)` inside the effect broke the `set-state-in-effect` rule. Lint, format and 4 unit tests pass; `tsc` fails (wrong import path in `CharacterList`). AI review found: invalid `page` values are not replaced in the URL (only a missing one is), no unit tests for the new hooks and components yet, `response.json()` is trusted without a check.
- **Options considered:** No new decision point; implements the logged list plan and edge-case decisions.
- **Decision & justification:** `isLoading` derived from the result key instead of a separate state — "if the result key is not the current key, the data is still loading."
- **Concepts explained:** —
- **Skills used:** /review
- **TODO:** Closed in the next entry.

## 2026-12-21 — List review fixes

- **Did:** Student fixed the review points: `CharacterList` imports from `../api/characters` (tsc passes again); the effect in `useCatalogParams` checks `isValidPage` (in the dependencies), so a missing page, `?page=abc`, `?page=0` and `?page=-3` all become `page=1` with `{ replace: true }`; pagination text is "Page X of Y". Lint, tsc, format and 4 unit tests pass (checked by the AI).
- **Options considered:** For each remaining review point: fix now, later, or accept. Reading: `docs/README.md` → Vitest / RTL.
- **Decision & justification:**
  - Pagination for screen readers is enough as is — "the buttons are inside nav with the label pagination", a disabled button "is read as unavailable".
  - Unit tests for the list: Deferred by student — "a separate step after the details page."
  - No check of the API answer: accepted as a known risk — "the task does not ask for it, and the Rick and Morty API is stable." If the API format changes, the list can break without a clear error.
  - Resubmitting the same search with extra spaces keeps the spaces in the input and resets to page 1 — "the URL is right and the page goes back to 1, as the task says."
- **Concepts explained:** —
- **Skills used:** /review
- **TODO:** Unit tests for page parsing, search, pagination and "Nothing found" (after the details page).
