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

## 2026-12-21 — Plan for the details view

- **Did:** Plan only, no code yet. `character/:id` is a child of the `/` route, rendered in the `<Outlet />` of `CatalogPage`; on `/` there is no child, so nothing is selected on first load. `CharacterDetails` reads `id` with `useParams()` and `Number(id)`. Hook `useCharacter(id)` follows the `useCharacters` pattern (AbortController, result with a key, `isLoading` computed during render). Links in `CharacterList` and the close link keep `location.search`. A small CSS file puts the list and the details side by side.
- **Options considered:** Follows the logged URL schema and route plan. Reading: `docs/router.md` → `useParams`, `useLocation`, Link.
- **Decision & justification:**
  - Invalid id (`/character/abc`): "Character not found" without a request — "because the API answers 500 for abc". `/character/99999` (API 404): the same message.
  - Result key is `String(id)` — "because NaN is not equal to NaN, and the string "NaN" is."
  - Close is a Link to `/` with the same `location.search` — "so the list stays on the same page and search."
- **Concepts explained:** —
- **TODO:** —

## 2026-12-21 — Open details while paging or searching

- **Did:** Decision only, no code yet.
- **Options considered:** Details stay open until closed; paging and search close the details; search closes them but paging does not. Criteria: what a shared link opens, what the user expects to see on the right, how much `setPage` and `setSearch` grow. Reading: `docs/router.md` → `useSearchParams`, `useNavigate`.
- **Decision & justification:** Details stay open until the user closes them — "the URL still describes the whole screen (list page, search and the open character), so a shared link opens the same screen, and setPage and setSearch stay simple."
- **Concepts explained:** `setSearchParams` changes only the query, the path stays the same.
- **TODO:** —

## 2026-12-21 — Details view

- **Did:** Student wrote the details: nested route `character/:id` inside `/`; `CharacterDetails` reads `id` with `useParams()`, loads with `useCharacter` (same pattern as `useCharacters`) and shows "Loading..." and errors; `fetchCharacter` rejects invalid ids without a request and maps API 404 to "Character not found"; `CharacterList` links and the Close link keep `location.search`; `src/index.css` puts the list and the details side by side. Checked by the AI: opening, paging and closing keep `page` and `search` in the URL; on `/` nothing is selected; lint, tsc, format and 4 unit tests pass. Review notes: the same character can open under several URLs (`/character/042`, `/character/1e1`); the image `alt` repeats the heading; two "Loading..." texts can be on screen at once, which matters for tests; the side-by-side layout does not wrap on narrow screens.
- **Options considered:** No new decision point; implements the logged details plan and the "details stay open" decision.
- **Decision & justification:** A character missing from the current list page stays clear — "the details have their own heading with the name and the picture, so it is clear which character is open, even if it is not in the list." Highlighting the open character with `NavLink`: Deferred by student — "later".
- **Concepts explained:** —
- **Skills used:** /routing-review
- **TODO:** Closed in the next entry.

## 2026-12-21 — Details review fixes

- **Did:** Student set the details image to `alt=""` and added `flex-wrap: wrap` to `.catalog`, so on a narrow screen the details go under the list. Lint, format and 4 unit tests pass (checked by the AI).
- **Options considered:** For each review note: fix now or accept.
- **Decision & justification:**
  - Several URLs for one character (`/character/042`, `/character/1e1`) are accepted — "all these URLs show the same character, and the links in the app always use the plain id, so users don't get them."
  - `alt=""` — "the name is in the heading right below, so the picture is only decoration."
  - Two "Loading..." texts in tests: look only inside the details panel with `within(getByRole('complementary', { name: 'Character details' }))`.
- **Concepts explained:** —
- **Skills used:** /routing-review
- **TODO:** Unit tests for the list and the details (next step).

## 2026-12-21 — Plan for the unit tests

- **Did:** Plan only, no tests yet. Files: `useCatalogParams.test.tsx`, `CatalogPage.test.tsx`, `CharacterDetails.test.tsx`; helper `src/test/mockApi.ts` with `mockApi()` (reads the request URL like the real API: Rick on page 1, Morty on page 2, 404 for the search `qwerty`, Rick for `/character/1`, 404 for other ids) and `mockBrokenApi()` (500 for every request).
- **Options considered:** Start URL per test; one fixed fetch answer vs a mock that reads the URL; `getBy` / `findBy` / `queryBy`. Reading: `docs/README.md` → Vitest / RTL.
- **Decision & justification:**
  - Every test starts from the URL it needs (Next from `/?page=1`, Close from `/character/1?page=1&search=rick`) — "so I can check that Close keeps page and search."
  - `findBy` for everything after a request, `queryBy` to check that something is not on the screen — "getBy looks right now and fails if the element is not there. findBy waits for the element."
  - Small `describe` blocks — "lint warns about functions over 50 lines."
- **Concepts explained:** —
- **TODO:** Closed in the next entry.

## 2026-12-21 — Unit tests

- **Did:** Student wrote the unit tests: `src/hooks/useCatalogParams.test.tsx` (page parsing, `setPage` keeps search, `setSearch` resets to page 1), `src/components/CatalogPage.test.tsx` (loading, list, Next, search with trimming, "Nothing found", API error), `src/components/CharacterDetails.test.tsx` (nothing selected on first load, open and close with page and search kept, loading inside the details panel, "Character not found" for `abc` and `99999`, API error); fake API in `src/tests/mockApi.ts` with `info.pages = 2`. Checked by the AI: `pnpm coverage` — 23 tests pass, statements 99.04%, branches 90.14%, functions 97.14%, lines 99.01%; lint, tsc and format pass. Review notes: the fake API ignores the abort signal, so ignoring stale responses is not tested; `renderAt` is repeated in four files.
- **Options considered:** How a test reads the URL in `MemoryRouter`: check only what is visible, print `useLocation()` in the test render, or leave the URL to E2E. Whether to check `{ replace: true }` in unit tests. Reading: `docs/router.md` → `useLocation`; `docs/README.md` → RTL.
- **Decision & justification:**
  - Check the `href` of the character and Close links, then what the user sees after the click; for search check the request the app sent (`page=1`, `name=rick`); the real address bar is checked in E2E with `toHaveURL` — "if Close loses search, the test fails."
  - `?page=abc` is checked as page 1 in the hook test; `{ replace: true }` is not checked in unit tests — "it only changes the history, and my E2E test will check that "/" gets ?page=1."
- **Concepts explained:** —
- **TODO:** Closed in the next entry.

## 2026-12-21 — Unit test review answers

- **Did:** No code changes. The AI's note that the Close test would pass without Close was wrong and was removed from the previous entry: the student showed that `queryByRole('complementary')` (line 52) fails if the panel stays, and the `href` check (line 50) catches a lost search; line 53 only waits for the list request to finish.
- **Options considered:** For each remaining note: fix now or accept.
- **Decision & justification:**
  - Test for ignoring stale responses: not added, known gap — "coverage is above the thresholds, and the ignore branch is the standard AbortController pattern from the hooks theory." A test would need a slow fake answer that arrives after the next one.
  - `renderAt` stays in each test file — "three of them are small and the same, and the one in the hook test is different (renderHook). Each test file can be read on its own."
- **Concepts explained:** —
- **TODO:** Closed in the next entry.

## 2026-12-21 — Plan for the E2E tests

- **Did:** Plan only, no specs yet. One file `e2e/catalog.spec.ts` with 4 scenarios: pagination (`/` gets `?page=1`, Next to `?page=2` and "Page 2 of ...", Back returns to page 1); details (open Rick Sanchez → `/character/1?page=1` and the heading in the panel, Close → `?page=1` and the panel is gone); search (from page 3 search `rick` → `?page=1&search=rick` and Rick Sanchez in the list, then `qwerty` → "Nothing found"); 404 (`/qwerty`, then Back to catalog → `?page=1`).
- **Options considered:** Real API vs intercepting requests with `page.route`; criteria: stability, what the test really checks, what happens if the API is down. Locators: `getByRole` / `getByLabel` / `getByText` / CSS. Reading: `docs/README.md` → Playwright.
- **Decision & justification:**
  - Real API on purpose — "it should test the whole app." Only stable data is checked: Rick Sanchez is character 1 on page 1; the total number of pages is not checked.
  - `getByRole` and `getByLabel`, web-first assertions with `await expect`, no fixed timeouts.
- **Concepts explained:** —
  - Exact names in locators: `getByRole('link', { name: 'Rick Sanchez', exact: true })` — "the locator finds only the link with exactly this name, not a name that only contains it."
  - `e2e/example.spec.ts` is kept — "it is the smoke test from the template: it checks that the built app loads and shows the heading."
- **TODO:** Known risk: if the Rick and Morty API is down, the E2E tests fail.

## 2026-12-21 — E2E tests

- **Did:** Student wrote `e2e/catalog.spec.ts` with 4 journeys: pagination (`/` → `?page=1`, Next → `?page=2`, Back → `?page=1`), open and close details (`/character/1?page=1`, heading in the panel, Close → `?page=1`, panel hidden), search (from `?page=3`, `rick` → `?page=1&search=rick`, `qwerty` → "Nothing found"), 404 (`/qwerty`, Back to catalog → `?page=1`). Student's run of `pnpm e2e --workers=2`: 5 passed (4 journeys and the template smoke test) against the built app. Checked by the AI: lint passes; `pnpm format` first failed on `e2e/catalog.spec.ts`, then passed after the student's fix.
- **Options considered:** No new decision point; implements the logged E2E plan (real API, inline locators, `getByRole` / `getByLabel`, `exact: true`).
- **Decision & justification:** No new choice in this step; the specs follow the decisions in the E2E plan entry (the page count is matched with `\d+`, as planned: "I don't check the total number of pages").
- **Concepts explained:** Student explained back why E2E runs on the built app with `pnpm preview`: "users and reviewers get the production build from Netlify, not the dev server. So E2E checks the same files that go to Netlify, and pnpm build also runs tsc, so a broken build fails the E2E run too." After `qwerty` only "Nothing found" is checked — "the search URL is already checked with rick in the same test, so a second URL check would not test anything new."
- **TODO:** Add the Netlify link to the PR description. Known risks: E2E depends on the real API; stale responses are not unit tested; the API answer is not validated.

## 2026-12-21 — Site renamed, link in the PR

- **Did:** Student renamed the Netlify site: the live link is now https://valeriiazinoveva90-routing.netlify.app/ (the old address https://my-rs-react-setup-5ln8.netlify.app/ in the deploy entry no longer works). Student added the link to the PR description. Checked by the AI over HTTP: `/`, `/about`, `/character/1?page=1` and `/qwerty` return status 200 on the new address.
- **Options considered:** No new decision point.
- **Decision & justification:** No new choice in this step.
- **Concepts explained:** —
- **TODO:** Known risks stay as logged: E2E depends on the real API; stale responses are not unit tested; the API answer is not validated.

## 2026-12-21 — Styles

- **Did:** Student added the styles in `src/index.css` (plain CSS, no component library): page background and width, header with the active nav link in bold, a grid of character cards, green buttons, the details panel as a white card, About and 404 as white cards with button-like links, error text in red. The pagination bar is fixed to the bottom of the screen; `#root` has 80px of bottom padding so the bar does not cover the last cards. Checked by the AI: lint, format and 23 unit tests pass; only `src/index.css` changed. Review notes: About and 404 are styled through `section:not(.catalog)` and pagination through `.catalog nav`, so any new `section` or `nav` gets these styles too.
- **Options considered:** No new decision point.
- **Decision & justification:** Pagination bar fixed to the bottom — "so it does not move when the list height changes."
- **Concepts explained:** —
- **TODO:** Run `pnpm e2e` again after the style change.
