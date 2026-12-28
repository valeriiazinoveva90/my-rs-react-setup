# Decision log — Mini-shop (Task 3)

## 2026-12-28 — State library

- **Did:** Decision only, no code yet.
- **Options considered:** Redux Toolkit, Zustand. Criteria: structure vs boilerplate, selective subscriptions, immutability, tooling, testing, pairing with the Task 4 query library (Redux Toolkit → RTK Query, Zustand → TanStack Query). Reading: `docs/state-management.md`.
- **Decision & justification:** Redux Toolkit. Job postings ask for Redux most often, and I want to learn it. Also, all cart changes are in one place (the slice), and Immer protects me from mutating state by mistake.
- **Concepts explained:** None yet.
- **TODO:** Install the library and configure the store.

## 2026-12-28 — Store shape and slices

- **Did:** Decision only, no code yet.
- **Options considered:** Cart item as id + quantity, or as a copy of the product; totals stored, or calculated by selectors. Criteria: server data vs client state, source of truth, what is needed after a reload. Reading: `docs/state-management.md`.
- **Decision & justification:** Two slices: products (list, isLoading, error) and cart (items). A cart item keeps only id and quantity; a selector takes the title, image and price from products by id. The price is stored in one place, so the product list and the cart always show the same price. The downside: after a reload the total waits for the products, so I load them in Layout and show Loading. The item count and the total are not stored, selectors calculate them.
- **Concepts explained:** None yet.
- **TODO:** Write the slices and selectors.

## 2026-12-28 — Context vs store (theme vs cart)

- **Did:** Decision only, no code yet. This entry is also the written rationale for Feature 6.
- **Options considered:** Context or the store, for the theme and for the cart. Criteria: how often the value changes, how many components read it, selective subscription. Reading: `docs/context-api.md`.
- **Decision & justification:** The theme is in Context, the cart is in the store. The theme changes rarely and the whole app needs it. The cart changes often. Every component that reads a context re-renders on every change, but a store selector re-renders only the components that use that value.
- **Concepts explained:** None yet.
- **TODO:** Build the theme context and the switch in the header.

## 2026-12-28 — Cart persistence

- **Did:** Decision only, no code yet.
- **Options considered:** Persistence middleware, a store subscription, a custom hook syncing to `localStorage`. Criteria: where the sync logic lives, rehydration on load, testability. Reading: `docs/state-management.md`.
- **Decision & justification:** `store.subscribe` saves the cart to `localStorage`, `preloadedState` restores it on start. No extra library, and I handle broken data in one place.
- **Concepts explained:** None yet.
- **TODO:** Save, restore, and handle broken data.

## 2026-12-28 — Router

- **Did:** Decision only, no code yet. Planned pages: `/` ProductsPage, `/cart` CartPage, `*` NotFoundPage, all inside Layout (header with the title, links and theme switch, an Outlet, and a cart summary that is always visible). Data source: FakeStore API, `https://fakestoreapi.com/products`. Order of work: routes and layout; deploy to Netlify; store with products and cart; cart page, summary and `localStorage`; theme; unit tests; E2E tests.
- **Options considered:** React Router, TanStack Router, no router. Criteria: what "persists across navigation" requires, setup cost, what I already know. Reading: `docs/router.md`.
- **Decision & justification:** React Router, declarative mode. I used it in Task 2, and "persists across navigation" needs at least two pages. `BrowserRouter` is in `main.tsx` (options: `main.tsx` or `App.tsx`): in tests I wrap App in `MemoryRouter` and open `/cart` right away with `initialEntries`. If `BrowserRouter` were inside App, there would be two routers, and React Router throws an error.
- **Concepts explained:** None yet.
- **TODO:** Add the routes and Layout.

## 2026-12-28 — Unit testing strategy

- **Did:** Decision only, no code yet.
- **Options considered:** Testing the store in isolation, or through components; how to mock the product API. Criteria: speed, what each test proves. Reading: `docs/README.md` (Vitest and RTL links).
- **Decision & justification:** Vitest + RTL. I test store actions and selectors without components, and pages through user actions. I mock fetch with `vi.stubGlobal`. It is fast and does not need the network.
- **Concepts explained:** None yet.
- **TODO:** Write the tests, including the theme context; coverage of statements and lines at least 80%.

## 2026-12-28 — E2E scope and structure

- **Did:** Decision only, no code yet.
- **Options considered:** Which journeys to cover; stubbing the API with `page.route`, or the real API; locators inside the specs, or page objects. Criteria: CI reliability, what the spec proves, isolation. Reading: `docs/README.md` (Playwright links).
- **Decision & justification:** Journeys: add to cart, change quantity, the cart stays after navigation and after reload, theme switch. I stub the product API with `page.route`, so the tests are stable and do not depend on the API. Locators are inside the specs, no page objects.
- **Concepts explained:** None yet.
- **TODO:** Write the specs.

## 2026-12-28 — Routes and Layout

- **Did:** The student wrote the routes in `App.tsx`, a shared `Layout` (header with the title and links, `Outlet`), three placeholder pages, `BrowserRouter` in `main.tsx`, route tests with `MemoryRouter`, and `public/_redirects` for Netlify. Lint, format, unit tests and build pass.
- **Options considered:** See the Router entry.
- **Decision & justification:** Follows the Router entry; no new decision.
- **Concepts explained:** Pointed to layout routes and heading levels; the student applied both. The student explained back: Layout stays and React Router changes only the page inside Outlet, so the cart summary does not reset; `_redirects` returns `index.html` for any address, and code 200 keeps `/cart` in the address bar, while 301 would change it to `/index.html`.
- **TODO:** Add the live link to the PR description: https://valeriiazinoveva90-state-management.netlify.app/

## 2026-12-28 — Cart behavior: failed products and quantity 1

- **Did:** Decisions for the cart page, before its review.
- **Options considered:** What the cart shows when the products fail to load (the cart has only id and quantity, no prices). Minus at quantity 1: remove the item, or disable the button; criteria: risk of accidental removal, number of buttons in the row.
- **Decision & justification:** If the products do not load, the cart page shows the error message, the item count stays, and the total shows "..." because there are no prices; the cart is still in `localStorage`. A wrong total like $0.00 is worse than no total. At quantity 1 the minus button is disabled, and there is a separate Remove button, so nobody removes a product by accident. The downside is one more button in the row.
- **Concepts explained:** `fetch` does not throw on 404 and 500, and StrictMode runs effects twice in dev. The student explained back: `getProducts` checks `response.ok` and throws, so 404 and 500 also set the error; two requests in dev are fine, the production build sends one; `createStore` is the student's own function with `configureStore` inside, so every test gets a new store.
- **TODO:** Build the cart page and the summary, then review.

## 2026-12-28 — Store, Provider and product list

- **Did:** The student wrote the products and cart slices, the selectors, `createStore` with typed hooks, `Provider` in `main.tsx`, the API function, and the product list with cards. Products are loaded in Layout.
- **Options considered:** See the State library and Store shape entries.
- **Decision & justification:** Follows those entries. The reducer ignores a quantity below 1, so 0 and -1 change nothing.
- **Concepts explained:** Selective subscriptions. The student explained back: the summary reads the count and the total, and they change; ProductsPage reads only products, and they do not change; each card reads only its own quantity. So after adding a product only its card and the summary re-render.
- **Skills used:** /state-review
- **TODO:** Unit tests for actions and selectors.

## 2026-12-28 — Cart page, summary and persistence

- **Did:** The student wrote the cart page with minus, plus and Remove buttons, the summary in Layout, and saving to and restoring from `localStorage`. Every button has an `aria-label` with the product title.
- **Options considered:** See the Cart behavior and Cart persistence entries. Also: what to do with a cart item whose product is not in the list.
- **Decision & justification:** Without products the total is "..."; with products loaded and an empty cart it is $0.00. If a product is not in the list, `selectCartLines` skips it: there is no row, and the total does not include it, but the item count still does. I accept this, because the FakeStore list does not change.
- **Concepts explained:** Review findings: checking that saved data is an array does not check its items; `selectCartLines` builds new line objects on every cart change.
- **Skills used:** /state-review
- **TODO:** Handle broken items in the saved cart; clean `localStorage` between tests.

## 2026-12-28 — Theme with Context

- **Did:** The student wrote `ThemeProvider`, `useTheme` and the theme switch in the header, with light and dark colors in CSS variables.
- **Options considered:** See the Context vs store entry.
- **Decision & justification:** Follows that entry. `ThemeProvider` keeps the theme in state, `useEffect` sets `data-theme` on the html tag, `useMemo` keeps the same context value until the theme changes. `useTheme` throws an error outside the provider.
- **Concepts explained:** None new; the student explained the implementation.
- **Skills used:** /state-review
- **TODO:** Unit tests for the theme context.

## 2026-12-28 — Unit and E2E tests, review fixes

- **Did:** The student wrote unit tests for `cartSlice`, the selectors, `cartStorage` and the theme context, and four E2E specs: add to cart, change quantity and remove, the cart stays after navigation and reload, theme switch. The student also added `isCartItem`, which checks every item from `localStorage`: null, an item without quantity and a quantity below 1 are skipped. 16 unit tests and 4 E2E tests pass; coverage is 89.74% statements and 89.32% lines.
- **Options considered:** See the Unit testing and E2E entries. Also: keep or change `selectCartLines`, which makes all cart rows re-render when one item changes.
- **Decision & justification:** Keep it. The cart usually has only a few rows, so these re-renders are cheap. On the products page only one card re-renders. `cartSlice` cases: a new product gets quantity 1, the same product again gets quantity 2, remove, change the quantity to 5, quantity 0 is ignored.
- **Concepts explained:** Type guards for data from `localStorage`; test isolation when tests share `localStorage`.
- **TODO:** See the session summary.

## 2026-12-28 — Session summary: decisions and open items

- **Did:** Compared the decision points in `docs/TASK.md` with this log.
- **Decided and justified by the student:** State library, store shape, Context vs store (also the Feature 6 rationale), E2E scope and structure. Also cart persistence, router and unit testing strategy. No decision is deferred or declined.
- **Closed after the summary:**
  - `isCartItem` is tested with broken items: null, no quantity, quantity 0 (`cartStorage.test.ts`).
  - The cart is tested through user actions: add, change quantity, remove, restore from `localStorage` (`CartPage.test.tsx`).
  - The error state is tested: with a 500 response the error is shown, the item count stays, and the total is "...".
  - 20 unit tests and 4 E2E tests pass; coverage is 100% statements, functions and lines, 95.34% branches.
  - The student opened the Pull Request into `state-management`. Live site: https://valeriiazinoveva90-state-management.netlify.app/
- **TODO:** None.

## 2026-12-28 — How AI was used

- The student made the decisions and gave the reasons, and wrote the application code and the tests.
- The AI (Claude Code) listed options and criteria, asked questions, reviewed the code (including `/state-review`), ran the checks, and wrote this log from the student's answers.
- Changed after AI review: checking every cart item from `localStorage`, and tests for broken items, cart actions and the error state.
