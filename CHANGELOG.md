# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Work plan

- **Did:** Student wrote the build order: (1) layout: SearchBar (controlled input + units select), WeatherCard; (2) ErrorBoundary with a test button; (3) search fetch in `useEffect` with AbortController, loading and error (Open-Meteo); (4) saved list: `useReducer` + `useLocalStorage`, add / remove / refetch per item; (5) tests with mocked network; (6) deploy on Netlify, PR into `functional-components`.
- **Options considered:** Options shown for the three decision points in TASK.md: state tool (`useState` vs `useReducer`; reading: `docs/hooks.md` Basic + Advanced Hooks), custom hook boundary (only `useLocalStorage` / also a fetch hook / decide per piece; reading: `docs/hooks.md` Custom Hooks), test strategy and network mocking (`vi.fn`/`vi.spyOn` on fetch / MSW / `vi.mock` of an API module; reading: Vitest + RTL links in `docs/README.md`).
- **Decision & justification:** The plan is the student's. The three decision points are still open, waiting for the student's pick and one-line reason.
- **Concepts explained:** none yet.
- **TODO:** Log the three decisions. Decide the Error Boundary design before step 2 and the `useEffect` cleanup approach before step 3.

## 2026-12-14 — Decision: state tool for saved locations

- **Did:** Decision only, no code yet.
- **Options considered:** `useState` vs `useReducer` for the saved-locations collection and per-item fetch lifecycle. Criteria: consistency of add / remove / refetch, where the idle → loading → success/error transitions live, unit-testing the update logic in isolation. Reading: `docs/hooks.md` → Basic Hooks, Advanced Hooks.
- **Decision & justification:** `useReducer`: "every saved city has its own loading status, so I want all list changes (add, remove, refetch, success, error) in one pure function that I can test without rendering."
- **Concepts explained:** none this step.
- **TODO:** Define the action types when step 4 starts.

## 2026-12-14 — Decision: custom hook boundary

- **Did:** Decision only, no code yet.
- **Options considered:** only `useLocalStorage` / `useLocalStorage` plus a fetch hook / decide per piece with an own rule. Criteria: reuse, testing apart from the UI, component readability. Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Only `useLocalStorage`: "reading and saving to localStorage is reusable logic, and the task asks for this hook. Fetching stays in useEffect inside the components, because search and list items update different state."
- **Concepts explained:** none this step.
- **TODO:** none.

## 2026-12-14 — Decision: test strategy

- **Did:** Decision only, no code yet.
- **Options considered:** For network mocking: `vi.fn` / `vi.spyOn` on `fetch`, MSW, or `vi.mock` of an own API module. Criteria: user-visible behavior vs implementation detail, driving the UI with RTL + `userEvent`, no real requests. Reading: Vitest and RTL links in `docs/README.md`.
- **Decision & justification:** "I test what the user sees on the screen, with fake API answers instead of the real network. The reducer and the hook get separate small tests."
- **Concepts explained:** none this step.
- **TODO:** The mocking tool (`vi.fn`/`vi.spyOn`, MSW or `vi.mock`) is not picked yet. Choose it at step 5.

## 2026-12-14 — Step 1: where the search form state lives

- **Did:** Decision only, no code yet.
- **Options considered:** `query` and `units` state in `SearchBar` vs lifted up to `App`. Criteria: which component needs the values while typing, and what `App` needs when Search is pressed.
- **Decision & justification:** Keep both in `SearchBar`: "only the form needs them while I type. App only needs the final city and units after I click Search, so it gets them through onSearch."
- **Concepts explained:** Controlled input (value from state, `onChange` updates state). Keeping state in the lowest component that needs it, and passing the result up through a callback prop.
- **TODO:** Student writes `SearchBar`, `WeatherCard` and the `App` layout.

## 2026-12-14 — Step 1: SearchBar, WeatherCard, meaning of `tempC`

- **Did:** Student wrote `SearchBar` (controlled city input, units `<select>` narrowed to `Units` without a cast, `onSubmit` with `preventDefault`, trimmed city), `WeatherCard` (name, temperature, unit symbol, code) and `src/types.ts` with `SavedLocation`. Review: `tsc` clean; formatting, inline-comment lint warnings in `types.ts` and the unfinished `App` layout are still to fix.
- **Options considered:** What `weather.tempC` holds for an `imperial` location: always °C (convert) vs the value in the item's own units. Criteria: what the API returns for the chosen units, and how the card knows which symbol to show.
- **Decision & justification:** Value in the item's units: "I fetch in the units the user chose, so for imperial tempC gets the °F number from the API. The field name comes from the given shape. The card gets units from the saved item, so it shows °F for imperial and °C for metric."
- **Concepts explained:** Narrowing a `string` from an event to a union type safely; `<form onSubmit>` so Enter also submits.
- **TODO:** Run `pnpm format`, move the inline comments in `types.ts`, render `SearchBar` + results area in `App`, show a human-readable weather description instead of the raw code.

## 2026-12-14 — Step 1 finished: App layout

- **Did:** Student formatted the code, moved the comments in `types.ts` (with a note that `tempC` is in the item's units), and built the `App` layout: a search section with `SearchBar`, a results section with `WeatherCard` (placeholder data) or a hint text. `App` keeps the last submitted `{ city, units }` in `useState`. Verified: `pnpm lint`, `oxfmt --check`, `tsc` and `pnpm test` all clean.
- **Options considered:** none new this step.
- **Decision & justification:** none new this step.
- **Concepts explained:** none new this step.
- **TODO:** Human-readable weather description instead of the raw code (carried over).

## 2026-12-14 — Decision: Error Boundary design

- **Did:** Decision only, no code yet.
- **Options considered:** Placement (whole app in `main.tsx` vs a subtree), recovery (reset button vs page reload), logged vs shown, how the test button produces a render error. Reading: `docs/README.md` → React Error Boundary.
- **Decision & justification:**
  - Placement: inside `App`, around all sections, `h1` outside: "if something crashes, the title stays on the page, and I don't touch main.tsx."
  - Recovery: Try again button that resets the boundary state: "the last search lives in App, above the boundary, so it isn't lost. A page reload would lose it."
  - Logging: `componentDidCatch` sends the error and component stack to `console.error`: "that's for me as a developer. The user only sees 'Something went wrong' and the button."
  - Test button: click sets `shouldCrash` in state, next render throws: "the boundary can't catch an error inside onClick, only during render."
- **Concepts explained:** Why the Error Boundary is a class (hooks can't catch render errors); `getDerivedStateFromError` vs `componentDidCatch`; boundaries don't catch errors in event handlers.
- **TODO:** Student writes `ErrorBoundary` and the crash test button.

## 2026-12-14 — Step 2 finished: ErrorBoundary + CrashButton

- **Did:** Student wrote `ErrorBoundary` (class; `getDerivedStateFromError` sets `hasError`, `componentDidCatch` logs error + component stack, fallback with `role="alert"` and a Try again button that resets state) and `CrashButton` (`shouldCrash` in its own state, throws during render). `App` wraps all sections in the boundary, `h1` outside. Verified: lint, format, `tsc`, tests clean.
- **Options considered:** Where `shouldCrash` lives: in `CrashButton` inside the boundary vs in `App` above it.
- **Decision & justification:** In `CrashButton`: "while the fallback is shown, the button is unmounted and its state is gone, so after Try again it starts again with shouldCrash = false. If the state lived in App, above the boundary, it would still be true and the app would crash again right away."
- **Concepts explained:** In dev mode React also logs caught errors itself, so the error shows twice in the console.
- **TODO:** Test the boundary fallback and Try again in step 5.

## 2026-12-14 — Step 3: search fetch in `useEffect`

- **Did:** Nothing implemented. `WeatherCard` still shows placeholder data after a search.
- **Options considered:** Effect trigger and dependency list; cleanup with `AbortController` vs an `ignore` flag (no `AbortError` on screen or in the console); result state as separate `useState`s for loading / data / error vs one state with a status. Open-Meteo needs geocoding first, then the forecast request (`temperature_unit=fahrenheit` for imperial). Reading: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Deferred by student: out of time before the deadline, revisit later.
- **Concepts explained:** Open-Meteo two-step flow (geocoding → forecast).
- **TODO:** Decide and implement step 3. Step 4 (saved list with `useReducer` + `useLocalStorage`) is not started either and depends on it.

## 2026-12-14 — Decision: first tests (step 5, partial)

- **Did:** Decision only, no code yet.
- **Options considered:** What to test with the time left, following the behavior-first strategy logged earlier.
- **Decision & justification:** Test what already works: "App shows the hint before a search and the card after a search; SearchBar calls onSearch with the trimmed city and not with spaces only; the boundary shows the alert after Crash and recovers after Try again."
- **Concepts explained:** none this step.
- **TODO:** The network-mocking tool is still not picked: not needed yet, because nothing fetches. Reducer and hook tests come with step 4.

## 2026-12-14 — Session summary

- **Did:**
  - Step 1: `SearchBar` (controlled city input + units select, trimmed submit), `WeatherCard`, `App` layout with search and results sections, shared types in `src/types.ts`.
  - Step 2: `ErrorBoundary` with logging and a Try again reset, `CrashButton` that throws during render.
  - Step 5 (partial): tests in `src/tests/App.test.tsx`: the hint before a search; search with imperial units shows the card with the city and °F; Crash shows the fallback alert and Try again recovers (expected `console.error` silenced in that test). `src/tests/SearchBar.test.tsx`: `onSearch` gets the trimmed city and the units. Plus the starter heading test in `src/App.test.tsx`. All 5 tests pass. Coverage: statements 100%, branches 75%, functions 100%, lines 100%.
  - Commits on `functional-components_valeriiazinoveva90`, branch pushed to `origin`.
  - Step 6: deployed on Netlify (https://my-rs-react-setup.netlify.app, responds with 200). PR #1 into `functional-components` opened by the student (reported by the student, not checked from here).
- **Options considered:** see the entries above.
- **Decision & justification:** Status of the decision points at the end of the session:
  - State tool: decided (`useReducer`), not implemented yet.
  - Custom hook boundary: decided (only `useLocalStorage`), not implemented yet.
  - Test strategy: decided (user-visible behavior, fake API answers, separate reducer and hook tests). The network-mocking tool: Unresolved (not student's call): nothing fetches yet, so it was not reached.
  - Error Boundary design: decided and implemented.
  - `useEffect` fetch and cleanup: Deferred by student: out of time, revisit later.
- **Concepts explained:** see the entries above.
- **TODO:**
  - Step 3: decide and implement the search fetch (Open-Meteo geocoding → forecast, loading indicator, human-readable error, effect cleanup).
  - Step 4: saved list with `useReducer` + `useLocalStorage`: add, remove, per-item refetch using the item's own units.
  - Show a human-readable weather description instead of the raw code.
  - Spaces-only case not tested yet: `SearchBar` must not call `onSearch` when the city is only spaces (the `if (city.trim())` false branch is uncovered). Later: reducer, `useLocalStorage` and fetch tests with mocked network.
  - Add the `u` flag to the regexes in `src/tests/App.test.tsx` (3 lint warnings).
  - The starter smoke test `src/App.test.tsx` only checks the heading: keep it or fold it into the new tests.
  - Make sure the PR #1 description has the live link.
