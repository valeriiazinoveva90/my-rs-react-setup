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
