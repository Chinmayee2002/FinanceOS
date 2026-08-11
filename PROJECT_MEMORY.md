# PROJECT_MEMORY.md — FinanceOS Decision Workbench

> **This is the single source of truth for this project.** Read this file fully before writing or modifying any code. Whenever you implement a feature, refactor, fix a bug, add a dependency, touch routing/state/styling, or make an architectural decision — **update this file in the same session**, in the relevant section AND in the Development Log at the bottom. Never delete history from the Development Log; append to it. Update descriptive sections in place when the thing they describe changes (don't leave stale docs next to new code).

---

## 1. Project Overview

**FinanceOS — Decision Workbench** is a pixel-faithful React conversion of a static HTML enterprise finance dashboard mockup. It is a fictional CFO/treasury decision-support tool: a single company's "enterprise cash" state (projected cash, liquidity buffer, interest cost, investment return, risk, goal achievement) is shown in a persistent top ribbon, and eight workspaces let a user drill into that state, simulate decisions, and approve/reject recommended actions.

**Origin**: The source mockup (`FinanceOS_Full_Static_Mockup_v10.html`, supplied by the user) was not plain HTML — it was a self-extracting "bundled artifact" export (a `<script type="__bundler/template">` JSON blob containing the real markup, plus a base64 asset manifest for fonts). The real HTML/CSS/vanilla-JS was extracted via a Python script before conversion began. That extracted source is the design/behavior spec this app must stay faithful to.

**Goal of the conversion**: 1:1 visual fidelity (colors, spacing, radii, typography, animations) with the original static mockup, but rebuilt as a proper componentized React app with real client-side routing and React state replacing the mockup's vanilla-JS DOM manipulation — while adding genuine responsive behavior (mobile/tablet) that the original mockup did not have.

**Status**: Feature-complete for the scope of the original mockup. All 13 views implemented, production build verified, zero console errors across every route, responsive from 390px to 1440px+, verified via Playwright smoke tests (not currently part of an automated test suite — see "Known Issues").

---

## 2. Tech Stack & Versions

| Layer | Choice | Version (from package.json) |
|---|---|---|
| UI library | React | ^19.2.8 |
| Build tool | Vite | ^8.2.0 |
| Vite React plugin | @vitejs/plugin-react | ^6.0.4 |
| CSS framework | Tailwind CSS | ^4.3.3 (v4, CSS-first `@theme` config — **no `tailwind.config.js` file**, config lives in `src/index.css`) |
| Tailwind Vite integration | @tailwindcss/vite | ^4.3.3 |
| Routing | react-router-dom | ^7.18.2 |
| Icons | lucide-react | ^1.28.0 |
| Linting | oxlint | ^1.75.0 (rules in `.oxlintrc.json`) |
| Type hints (no TS) | @types/react, @types/react-dom | ^19.x (editor intellisense only; project is plain JS/JSX, not TypeScript) |
| Fonts | IBM Plex Sans, IBM Plex Mono | loaded via Google Fonts `<link>` in `index.html` (not self-hosted, not npm packages) |

**Not used / deliberately omitted**: no CSS-in-JS, no component library (MUI/Chakra/shadcn), no state management library (Redux/Zustand/Jotai — plain React Context is sufficient for this app's scope), no form library (no real forms in scope yet), no test runner is wired up yet (see Known Issues), no TypeScript.

---

## 3. Folder Structure

```
financeos/
├── PROJECT_MEMORY.md          ← this file
├── README.md                  ← human-facing quickstart (stack, scripts, structure summary)
├── index.html                 ← Vite entry HTML; Google Fonts <link> tags live here
├── vite.config.js             ← plugins: react(), tailwindcss()
├── .oxlintrc.json             ← lint rules (react/rules-of-hooks: error, etc.)
├── .gitignore
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                ← ReactDOM.createRoot entry, wraps <App/> in <StrictMode>
    ├── App.jsx                 ← <BrowserRouter><AppStateProvider><AppRoutes/></AppStateProvider></BrowserRouter>
    ├── index.css                ← Tailwind import + @theme design tokens + global base styles + keyframes
    │
    ├── routes/
    │   └── AppRoutes.jsx        ← the entire route tree (see §6)
    │
    ├── pages/                   ← one file per route (thin: layout + data wiring, minimal markup of their own)
    │   ├── HomePage.jsx
    │   ├── WorkbenchPage.jsx
    │   ├── SimulatorPage.jsx
    │   ├── OptimizerPage.jsx
    │   ├── RecommendationsPage.jsx
    │   ├── AdminPage.jsx
    │   ├── NotFoundPage.jsx
    │   └── modules/              ← the 8 "module" workspaces reachable from the ribbon / home module-strip
    │       ├── ArPage.jsx        (Accounts Receivable)
    │       ├── ApPage.jsx        (Accounts Payable)
    │       ├── LoansPage.jsx
    │       ├── InvestmentsPage.jsx
    │       ├── TreasuryPage.jsx
    │       ├── TaxPage.jsx
    │       └── PayrollPage.jsx
    │       (Home itself is also a "module" for layout purposes — see ModuleLayout)
    │
    ├── components/
    │   ├── layout/                ← app chrome, shared across all/most pages
    │   │   ├── AppLayout.jsx        (root layout: Sidebar + Ribbon + <Outlet/> + Drawer; owns mobile sidebar toggle + scroll-to-top-on-route-change)
    │   │   ├── ModuleLayout.jsx     (wraps Home + the 7 module pages: renders HeroStrip + ForecastCharts + ModuleStrip once, then <Outlet/> for the page-specific section below)
    │   │   ├── Sidebar.jsx          (dark navy nav; off-canvas below `lg`)
    │   │   ├── Ribbon.jsx           (sticky top KPI strip; reads/writes global metrics via useAppState)
    │   │   ├── ModuleStrip.jsx      (the pill-tab row: Overview / AR / AP / Loans / ... — NavLink-based)
    │   │   ├── PageHeader.jsx       (exports PageHeader + PageContainer — eyebrow/title/subtitle/actions header used by every page)
    │   │   ├── BackToHome.jsx       (the "‹ Home" breadcrumb link used on module pages)
    │   │   └── Drawer.jsx           (right-side slide-in decision detail panel, global, rendered once in AppLayout)
    │   │
    │   ├── ui/                     ← generic design-system primitives, no business logic, no data imports
    │   │   ├── Button.jsx           (variants: default/primary/ok/review/no; sizes: md/sm)
    │   │   ├── Badge.jsx            (tones: green/amber/red/blue/gray)
    │   │   ├── Card.jsx              (exports Card, CardTitle, CardDesc)
    │   │   ├── Kpi.jsx                (exports Kpi, KpiRow)
    │   │   ├── Table.jsx              (exports Table [scrollable wrapper], Th, Td, Tr)
    │   │   ├── Tabs.jsx                (exports Tabs, TabView — generic pill-tab-group + conditional-render pane)
    │   │   └── RangeSlider.jsx         (styled <input type=range>, track/thumb colors passed as props via CSS custom properties)
    │   │
    │   ├── dashboard/               ← reusable widgets shared across Home + the 7 module pages (and some workbench/sim/opt pages)
    │   │   ├── HeroStrip.jsx          (Home/module-layout 4-card hero row with inline SVG sparklines — static data)
    │   │   ├── ForecastCharts.jsx     (Home/module-layout 4 area/line SVG forecast charts — static data)
    │   │   ├── ActionRow.jsx          (Home page's tiered action row: title→openDrawer, inline slider, live outcome text, approve/take-action/proceed button)
    │   │   ├── InlineNumberSlider.jsx (the "₹28 Cr [slider]" control used inside ActionRow)
    │   │   ├── TierSection.jsx        (Home page's "Recommended / Optional / Not recommended" tier wrapper with icon+count header)
    │   │   ├── Heatmap.jsx             (AR aging heatmap grid — generic {label,value,sub,color} cells)
    │   │   ├── Lever.jsx               (generic labeled slider row used by every module's "Business Levers" card; supports labels[] OR format(v) fn; optional onChange)
    │   │   ├── MiniBarChart.jsx        (generic vertical bar-chart-with-value-and-caption widget)
    │   │   ├── Calendar.jsx            (generic month-grid calendar with colored event chips; used by AP + Payroll pages)
    │   │   ├── ReserveStack.jsx        (generic labeled-progress-bar stack; used by Treasury/Tax/Investments/Optimizer/Recommendations pages)
    │   │   ├── DonutLegend.jsx         (generic color-swatch + label + amount legend list, paired with a hand-coded SVG donut per page)
    │   │   ├── RecListRow.jsx          (generic numbered/badged recommendation row with an approve/review button; `num` can be a number, arrow glyph, or badge label)
    │   │   ├── EventListRow.jsx        (Tax page's calendar-style "day/month + title/note + amount + badge" row)
    │   │   └── MiniRecCard.jsx         (small approve/reject recommendation card used on AR/AP module pages)
    │   │
    │   └── workbench/                ← components used ONLY by WorkbenchPage's 5 tabs (kept separate from dashboard/ because they're not reused elsewhere and some are stateful/complex)
    │       ├── BridgeTab.jsx           (tab 1 root: composes BridgePillar × 2 + DecisionCore via useBridgeEngine)
    │       ├── BridgePillar.jsx        (Credits/Debits column: header total + list of FlineRow + footer total)
    │       ├── FlineRow.jsx            (single credit/debit line item with bar, dormant state, pulse-on-change animation)
    │       ├── DecisionCore.jsx        (the dark "FinanceOS Decision Core" middle panel: net card, driver chips, ArmRow list, execution-rate slider, live waterfall, optimization result, CFO-approval banner)
    │       ├── ArmRow.jsx              (single toggleable "recommendation arm" switch row inside DecisionCore)
    │       ├── QuadrantTab.jsx         (tab 2: Actual vs Predicted quadrant cards + insight icards — static data)
    │       ├── ExceptionsEfficiencyTab.jsx (tab 3 root: summary cards + severity filter chips + two GroupColumn lists)
    │       ├── EeCard.jsx              (single exception/efficiency card, shared shape for both kinds via `kind` prop)
    │       ├── ScenarioTab.jsx         (tab 4: ScenarioCard grid wired to global applyScenario + forecast chart + comparison table)
    │       ├── ScenarioCard.jsx        (single scenario card, generic — also structurally mirrored by a page-local version in SimulatorPage)
    │       ├── WorkbenchRecsTab.jsx    (tab 5 root: maps WORKBENCH_RECS → WorkbenchRecCard)
    │       └── WorkbenchRecCard.jsx    (single recommendation card with stat-inline grid + approve/review/reject buttons, local status state)
    │
    ├── constants/                   ← static/reference data extracted verbatim from the mockup, plus a few small config objects. No business logic here beyond simple data-transform helper functions co-located with their data (e.g. outcomeFormulas.jsx).
    │   ├── theme.js                  (COLORS object — JS mirror of the CSS custom properties, for any inline-SVG/JS color needs)
    │   ├── navigation.js              (NAV_GROUPS — sidebar structure; MODULES / MODULE_KEYS — module-strip + ribbon "goto" targets)
    │   ├── scenarios.js                (SCENARIOS — the 5 named presets applied to global ribbon metrics; DEFAULT_METRICS — initial ribbon state)
    │   ├── scenarioCards.js             (SCENARIO_CARDS — the 6-metric display data for Workbench's Scenario Comparison tab)
    │   ├── actions.js                   (ACTIONS — the 7 drawer drill-down entries: ar/loanb/sweep/apdelay/taxres/revolver/dividend, each with structured `sections`; TONE_BADGE map)
    │   ├── outcomeFormulas.jsx           (OUTCOME_FORMULAS — Home page's per-slider live-outcome-text generator functions, JSX-returning; mirrors the mockup's `INUM` formula map)
    │   ├── bridgeData.js                  (CREDIT_LINES, DEBIT_LINES, ARMS, DRIVER_CHIPS — Workbench Bridge tab's base data)
    │   ├── exceptionsEfficiencyData.js     (EE_SUMMARY, EXCEPTION_GROUPS, EFFICIENCY_GROUPS — Workbench E&E tab's ~30 cards of data)
    │   └── workbenchRecs.js                (WORKBENCH_RECS — the 5 recommendation cards on Workbench's Recommendations tab)
    │
    ├── hooks/
    │   ├── useAppState.jsx           (AppStateProvider + useAppState — THE global context; see §9)
    │   ├── useBridgeEngine.js         (useBridgeEngine — Workbench Bridge tab's local calculation engine; see §9)
    │   ├── useFlashPulse.js            (useFlashPulse(key) — reads global flashKey, returns a bool that pulses true for ~900ms; drives Ribbon's `.rb.flash` animation)
    │   ├── useNavPulse.js               (useNavPulse(key) — reads global navFlashKey, returns a bool that pulses true for ~700ms; drives Sidebar nav-item highlight when a ribbon item is clicked)
    │   └── useToggle.js                  (useToggle(initial) — generic [value, {toggle,open,close}] hook; used for the mobile sidebar open/close state)
    │
    ├── utils/
    │   ├── cn.js                      (cn(...classes) — filters falsy values and joins; used in Button.jsx as the pattern for combining variant/size/className)
    │   └── format.js                   (formatCr(value) — "₹42 Cr" / "−₹60 Cr" formatter; used by useBridgeEngine)
    │
    └── assets/                       ← currently empty. Original mockup used only inline SVG (no raster images), so nothing has needed to live here yet. Keep this folder for any future logos/illustrations.
```

**Directory-choice rationale** (so future-you doesn't "fix" this):
- `components/dashboard/` vs `components/workbench/` split is deliberate: `dashboard/` holds widgets reused across ≥2 pages (mostly the 7 module pages + Home); `workbench/` holds pieces used only within `WorkbenchPage`'s 5 tabs, several of which are stateful/complex enough that co-locating them together (rather than forcing them into the generic `dashboard/` bucket) keeps the Workbench feature self-contained.
- `pages/modules/` is a subfolder (not flat in `pages/`) purely to group the 7 "module workspace" pages that all share `ModuleLayout` — makes the route table in `AppRoutes.jsx` easier to scan.
- There is **no `src/context/` folder** — the one global context (`AppStateProvider`) lives in `hooks/useAppState.jsx` alongside its consumer hook, since the project only has one context and splitting it into its own top-level folder wasn't worth the indirection. If a second global context is ever added, reconsider introducing `src/context/`.

---

## 4. Routing Structure

Router: `react-router-dom` v7, `<BrowserRouter>` (not hash router — requires server-side rewrite-to-index.html on deploy, see §20).

All routes render inside one root layout (`AppLayout`), so Sidebar + Ribbon + Drawer are always present. Home + the 7 module pages additionally nest inside `ModuleLayout` (hero strip + forecast charts + module strip persist across those 8 pages, matching the mockup's `#dashHeader` visibility rule).

```
<AppLayout>                              (Sidebar + Ribbon + <Outlet/> + Drawer)
├── <ModuleLayout>                       (HeroStrip + ForecastCharts + ModuleStrip + <Outlet/>)
│   ├── /                     → HomePage
│   ├── /modules/ar           → ArPage
│   ├── /modules/ap           → ApPage
│   ├── /modules/loans        → LoansPage
│   ├── /modules/investments  → InvestmentsPage
│   ├── /modules/treasury     → TreasuryPage
│   ├── /modules/tax          → TaxPage
│   └── /modules/payroll      → PayrollPage
├── /workbench                → WorkbenchPage   (own 5-tab local state, NOT nested in ModuleLayout)
├── /simulator                 → SimulatorPage
├── /optimizer                  → OptimizerPage
├── /recommendations             → RecommendationsPage
├── /admin                        → AdminPage
└── *                              → NotFoundPage
```

Route definitions: `src/routes/AppRoutes.jsx` (single file, no lazy-loading/code-splitting configured yet — see §22 Future Improvements).

Navigation sources of truth:
- `src/constants/navigation.js` → `NAV_GROUPS` (sidebar) and `MODULES`/`MODULE_KEYS` (module strip + ribbon "goto" targets). **If you add a new module page or sidebar item, update `navigation.js` first**, then add the route in `AppRoutes.jsx`, then add the page file.
- Ribbon "goto" clicks (`Ribbon.jsx`) navigate via `useNavigate()` directly to hardcoded paths per KPI (Projected Cash/Buffer → `/modules/treasury`, Interest Cost → `/modules/loans`, Investment Return → `/modules/investments`, Pending → `/recommendations`) — these are NOT currently derived from `navigation.js`; if module paths change, these hardcoded strings in `Ribbon.jsx` must be updated manually too.

---

## 5. Layout Architecture

Three-tier composition, outside-in:

1. **`AppLayout`** (`components/layout/AppLayout.jsx`) — the true root. Renders `<Sidebar/>`, a flex column containing `<Ribbon/>` + a scrollable `<Outlet/>` container, and the global `<Drawer/>`. Owns:
   - mobile sidebar open/closed state (`useToggle`)
   - scroll-to-top and auto-close-sidebar on every route change (`useEffect` on `pathname`)
2. **`ModuleLayout`** (`components/layout/ModuleLayout.jsx`) — nested inside AppLayout for the 8 "module" routes only. Renders the shared dashboard header (`HeroStrip` + `ForecastCharts` + `ModuleStrip`) once, then `<Outlet/>` for the page-specific content below. This mirrors the mockup's behavior where `#dashHeader` stays visible across Home/AR/AP/.../Payroll and only the `<section class="page">` content swaps.
3. **Page components** (`pages/*.jsx`) — each renders its own `PageHeader` (eyebrow/title/subtitle/actions) + page body. Pages that are NOT inside ModuleLayout (Workbench, Simulator, Optimizer, Recommendations, Admin) additionally wrap themselves in `PageContainer` (the `max-w-[1440px] mx-auto` padded wrapper) since ModuleLayout isn't there to provide it — **`PageContainer` is exported from `layout/PageHeader.jsx`, not a separate file.**

Responsive behavior (not present in the original mockup, added deliberately for this conversion):
- Sidebar is `position: sticky` and always visible at `lg:` (1024px) and above; below that it's `position: fixed`, translated off-canvas (`-translate-x-full`), toggled by a hamburger button in the Ribbon, with a dark scrim overlay. Closing: tapping the scrim, the sidebar's own X button, or navigating (route change effect in AppLayout).
- Most multi-column grids (`grid-cols-1 lg:grid-cols-[...]` or `sm:grid-cols-2 lg:grid-cols-N`) collapse to a single column on mobile and 2-column on tablet. This pattern is applied per-page/per-grid, not globally — when adding a new multi-column section, always add the responsive `grid-cols-1` (or `sm:`) base case explicitly; don't assume it's inherited.

---

## 6. Component Hierarchy (high-level)

```
App
└── BrowserRouter
    └── AppStateProvider                          (global context)
        └── AppRoutes
            └── AppLayout
                ├── Sidebar (+ NavItem, useNavPulse)
                ├── Ribbon (+ RibbonItem, useFlashPulse)
                ├── Outlet →
                │   ├── ModuleLayout
                │   │   ├── HeroStrip
                │   │   ├── ForecastCharts
                │   │   ├── ModuleStrip
                │   │   └── Outlet → {HomePage | ArPage | ApPage | LoansPage | InvestmentsPage | TreasuryPage | TaxPage | PayrollPage}
                │   └── {WorkbenchPage | SimulatorPage | OptimizerPage | RecommendationsPage | AdminPage | NotFoundPage}
                └── Drawer                          (reads useAppState().drawerActionId/drawerOpen)
```

Each module page (ArPage, ApPage, ...) and most top-level pages follow the same internal shape:
```
<PageContainer>?                (only if not under ModuleLayout)
  <PageHeader/>
  <KpiRow><Kpi/> × N</KpiRow>
  ...grids of <Card>...
</PageContainer>?
```

---

## 7. Shared / Reusable Components (quick reference)

| Component | Location | Purpose |
|---|---|---|
| `Button` | ui/ | variant: default\|primary\|ok\|review\|no; size: md\|sm |
| `Badge` | ui/ | tone: green\|amber\|red\|blue\|gray; `dot` prop for a leading dot |
| `Card`, `CardTitle`, `CardDesc` | ui/ | base card surface; `pad0` prop for tables that manage their own padding |
| `Kpi`, `KpiRow` | ui/ | KPI tile + its grid wrapper; `accent` prop for the dark "hero" KPI variant |
| `Table`, `Th`, `Td`, `Tr` | ui/ | `Table` wraps in a `overflow-x-auto scrollbar-thin` div (see §17 for why); `Td` defaults to `whitespace-nowrap` (pass `wrap` to opt out) |
| `Tabs`, `TabView` | ui/ | generic pill-tab-group; `TabView` conditionally renders (returns null when inactive — NOT a CSS display:none toggle) |
| `RangeSlider` | ui/ | styled native range input; colors passed as `trackColor`/`thumbColor`/`thumbBorder` props, applied via CSS custom properties (`--slider-thumb`, `--slider-thumb-border`) consumed by global `::-webkit-slider-thumb`/`::-moz-range-thumb` rules in `index.css` |
| `Lever` | dashboard/ | the workhorse "Business Levers" row — used on every module page + Simulator; supports `labels={[...]}` (discrete) or `format={(v)=>string}` (continuous), plus optional `onChange` for pages that need to react (e.g. Simulator → global ribbon) |
| `Heatmap`, `MiniBarChart`, `Calendar`, `ReserveStack`, `DonutLegend` | dashboard/ | generic chart-ish widgets, all take plain data-array props, no page-specific logic inside them |
| `RecListRow` | dashboard/ | flexible: `num` prop accepts a number, glyph (▲/▼/=), or short badge label — renders inside a `Badge` |
| `Drawer` | layout/ | single global instance; content driven entirely by `constants/actions.js` via `drawerActionId` |

**Pattern to follow when adding a new reusable widget**: put it in `components/dashboard/` if it's plausible on ≥2 pages, accept plain-data props (arrays/objects), never import page-specific constants directly into a `dashboard/` or `ui/` component — pass data in from the page/constants file instead.

---

## 8. Pages and Responsibilities

| Page | Route | Responsibility |
|---|---|---|
| `HomePage` | `/` | 3-tier action feed (Recommended / Optional / Not recommended), each row has a live inline slider + outcome text + approve/take-action/proceed button + opens the global Drawer |
| `ArPage` | `/modules/ar` | AR aging heatmap, business levers, customer payment table, forecast charts, mini recs |
| `ApPage` | `/modules/ap` | AP business levers + cash-preservation sim bars, payment calendar, vendor priority table, recs |
| `LoansPage` | `/modules/loans` | debt stack table, maturity ladder, interest forecast chart, repayment simulation table, recs |
| `InvestmentsPage` | `/modules/investments` | portfolio donut + legend, risk-return scatter, business levers, return forecast, liquidity ladder |
| `TreasuryPage` | `/modules/treasury` | reserve stack, business levers, bank cash board table, liquidity runway chart, recs |
| `TaxPage` | `/modules/tax` | jurisdiction reserve stack, business levers, tax calendar (EventListRow list), payment timing table, recs |
| `PayrollPage` | `/modules/payroll` | payroll calendar, cost drivers table, business levers, payroll runway chart, hiring impact bars, recs |
| `WorkbenchPage` | `/workbench` | 5-tab cockpit: Bridge (live calc engine), Actual vs Predicted, Exceptions & Efficiency, Scenario Comparison, Recommendations — tab state is local `useState` |
| `SimulatorPage` | `/simulator` | scenario card picker (writes to global state) + 8 business levers (5 of which live-drive the global ribbon via `recomputeFromLevers`) + forecast/inflow-outflow charts + live recommendation text |
| `OptimizerPage` | `/optimizer` | allocation donut, objective trade-offs, before/after table, clickable Pareto decision-frontier SVG (local `useState` for selected point), recommended actions |
| `RecommendationsPage` | `/recommendations` | cross-functional decision queue table (each row has local approve/reject state), workflow funnel, top-pending list |
| `AdminPage` | `/admin` | scenario/lever defaults, system status, approval workflow table, user roles table, audit log — entirely static/read-only, no interactive state |
| `NotFoundPage` | `*` | minimal 404 with a link home |

---

## 9. State Management Strategy

**No external state library.** Two layers:

### 9.1 Global state — `useAppState` (`hooks/useAppState.jsx`)
A single React Context (`AppStateProvider`, wraps the whole app in `App.jsx`) holding everything that must be consistent across pages/routes:

```js
{
  metrics,               // { cash, cashd, buffer, bufferd, interest, interestd, return, returnd, risk, riskClass, goal, scenario, pending }
  flashKey,               // "cash:1699999999999" — bump this to pulse a ribbon metric; consumed by useFlashPulse
  flash(key),
  navFlashKey,             // same pattern, for Sidebar nav-item highlight; consumed by useNavPulse
  flashNav(key),
  applyScenario(name),      // sets metrics from constants/scenarios.js SCENARIOS[name], flashes cash/buffer/interest/return/risk
  recomputeFromLevers({buffer,coll,delay,debt,invAgg}), // Simulator's lever→ribbon formula (ported 1:1 from the mockup's JS), returns the computed {cash,interest,ret,buf,goal,risk} for local use too
  drawerActionId, drawerOpen, openDrawer(id), closeDrawer(), approveDrawerAction(),
  approvedActions,          // Set<string> of drawer action ids the user has approved (persists visually within the session)
}
```
Consumed via `useAppState()` — throws if called outside the provider (fail-fast, no silent undefined).

**Why Context and not Redux/Zustand**: the shared state surface is small (one metrics object + drawer + two "flash" pulse keys) and update frequency is low (user-triggered, not high-frequency). Context re-renders are acceptable at this scale. If the app grows a lot more cross-cutting state, reconsider.

### 9.2 Local state — per-component `useState`
Everything else is local: tab selection (Workbench, per-page `useState`), table row approve/reject status (Recommendations, Admin n/a), Pareto point selection (Optimizer), individual slider values (ActionRow, Lever), the Exceptions & Efficiency severity filter, etc. **Deliberately not lifted to global state** — these don't need to be shared across routes and lifting them would just add re-render surface to the global context.

### 9.3 The Bridge calculation engine — `useBridgeEngine` (`hooks/useBridgeEngine.js`)
A dedicated, page-scoped hook (used only by `BridgeTab.jsx`) that ports the mockup's `bridgeRecompute()` vanilla-JS function into a `useMemo`-derived computed state:
- Local state: `execRate` (60–100), `arms` (array of 4 toggleable recommendation objects, seeded from `constants/bridgeData.js`), `pulseLine` (triggers the affected line's pulse animation).
- Derived (via `useMemo` on `[arms, execRate]`): per-line values/deltas/bar-widths for both credit and debit pillars, totals, net position, balance-meter percentages, optimizer summary (residual gap / buffer / cash freed), live waterfall steps, and the CFO-approval banner state/text.
- This is intentionally **not** part of global `useAppState` — it's local to the Workbench Bridge tab and does not affect the global ribbon (mirrors the original mockup's behavior, where the bridge is a self-contained "what-if" sandbox).

---

## 10. Custom Hooks Reference

| Hook | File | Signature | Purpose |
|---|---|---|---|
| `useAppState` | hooks/useAppState.jsx | `() => {...}` | access the global context (see §9.1) |
| `AppStateProvider` | hooks/useAppState.jsx | component | provider, mounted once in App.jsx |
| `useBridgeEngine` | hooks/useBridgeEngine.js | `() => {...}` | Workbench Bridge tab calc engine (see §9.3) |
| `useFlashPulse` | hooks/useFlashPulse.js | `(key: string) => boolean` | true for ~900ms after `flash(key)` fires; drives ribbon item's flash animation class |
| `useNavPulse` | hooks/useNavPulse.js | `(key: string) => boolean` | true for ~700ms after `flashNav(key)` fires; drives sidebar item's blue-flash highlight |
| `useToggle` | hooks/useToggle.js | `(initial=false) => [value, {toggle,open,close}]` | generic boolean toggle; currently only used for the mobile sidebar |

---

## 11. Utility Functions

| Function | File | Purpose |
|---|---|---|
| `cn(...classes)` | utils/cn.js | filters falsy values, joins with a space — Tailwind className composition helper. Used in `Button.jsx`; adopt this pattern in any new component that combines variant/size/conditional classes instead of ad-hoc template-string concatenation. |
| `formatCr(value)` | utils/format.js | formats a number as `"₹42 Cr"` / `"−₹60 Cr"` (rounds, handles the minus sign). Used by `useBridgeEngine`. Reuse this instead of re-writing the format inline if you add new Cr-denominated computed values. |

---

## 12. Constants Reference

All static/reference data lives in `src/constants/`. See the annotated tree in §3 for the full list and what each file contains. Key rule: **page components should import display data from `constants/`, not inline large literal arrays in the page file** (small page-local arrays of 3–5 simple items are fine inline — see e.g. `TreasuryPage`'s `RESERVES`/`BANKS` — but anything reused, or any of the larger Workbench datasets, belongs in `constants/`).

---

## 13. Theme & Tailwind Configuration

**Tailwind v4** — no `tailwind.config.js`. All configuration is CSS-native in `src/index.css` via `@theme { ... }`, imported once via `@import "tailwindcss";` at the top of that file. `vite.config.js` wires it up via the `@tailwindcss/vite` plugin (no PostCSS config needed).

Custom theme tokens defined (all available as Tailwind utilities, e.g. `--color-navy` → `bg-navy`, `text-navy`, `border-navy`, etc.):
```css
--font-sans: "IBM Plex Sans", system-ui, sans-serif;
--font-mono: "IBM Plex Mono", ui-monospace, monospace;
```
(Colors in §14.)

Global base layer (`@layer base`) sets `box-sizing: border-box` on `*`, page `background: var(--color-bg)`, base font/size, link colors.

Custom utilities (`@layer utilities`):
- `.mono` — applies `font-mono` + tabular-number font-feature-settings (used everywhere numeric/currency values are displayed, matching the mockup's `.mono` class)
- `.scrollbar-thin` — cross-browser thin scrollbar styling (Firefox via `scrollbar-width`/`scrollbar-color`, WebKit via `::-webkit-scrollbar*`), applied to `Table`'s horizontal-scroll wrapper

Custom keyframes/animations (top-level, not in a layer): `rbflash` (`.animate-rbflash` — ribbon metric flash), `fadein` (`.animate-fadein` — tab content fade-in), `pulseIn` (`.animate-pulsein` — currently defined but the Bridge line-pulse effect is implemented via Tailwind transition classes + conditional rendering in `FlineRow.jsx`, not this keyframe directly — see if consolidating is worthwhile if revisited).

Range input styling: global `input[type=range]` base styles + `::-webkit-slider-thumb`/`::-moz-range-thumb` rules that read `var(--slider-thumb, var(--color-navy2))` and `var(--slider-thumb-border, #fff)` — these custom properties are set inline per-instance by `RangeSlider.jsx`'s `style` prop, which is how different sliders (light-mode Levers vs. dark-mode DecisionCore sliders) get different thumb colors without needing separate utility classes.

---

## 14. Color Palette

Defined in `src/index.css` `@theme` block; also mirrored as plain JS in `src/constants/theme.js` (`COLORS` object) for any inline-SVG/JS usage (SVG `stroke`/`fill` attributes can't use Tailwind classes, so raw hex values are used directly in chart JSX — keep `theme.js` in sync if a token value ever changes).

| Token | Hex | Usage |
|---|---|---|
| `navy` | `#0c1626` | sidebar/ribbon background base |
| `navy2` | `#122036` | sidebar hover, primary button bg |
| `navy3` | `#1b2c45` | sidebar active item, badges on dark bg |
| `navline` | `#22344f` | dark-surface borders |
| `bg` | `#eef1f5` | page background |
| `panel` | `#f7f9fb` | subtle panel background |
| `card` | `#ffffff` | card surfaces |
| `line` | `#e2e7ee` | default border |
| `line2` | `#eef1f5` | lighter/secondary border (table row dividers) |
| `ink` | `#141c29` | primary text |
| `ink2` | `#3a4759` | secondary text |
| `mut` | `#6a7789` | muted text (labels, captions) |
| `mut2` | `#95a1b2` | more muted text |
| `green` / `greenbg` | `#1f8a5b` / `#e9f4ee` | positive/success |
| `amber` / `amberbg` | `#b7801a` / `#f9f0dd` | warning/medium |
| `red` / `redbg` | `#bb392f` / `#f8e9e7` | negative/high risk |
| `blue` / `bluebg` | `#2a6aa6` / `#e8f0f7` | informational/links/primary accent |
| `violet` | `#5b5aa8` | tax/jurisdiction category accent (used ad hoc, no `violetbg` defined) |

Several one-off colors used directly as hex (not theme tokens) inside inline SVG charts and gradients — these are intentionally NOT promoted to theme tokens because they're chart-specific shades (e.g. `#9dd0b6`, `#e5aaa4`, `#5aa9c9`, `#7d93ac`) used once or twice each. If a shade starts being reused 3+ times, consider promoting it to `@theme`.

---

## 15. Typography

- **Sans body font**: IBM Plex Sans (weights 400/500/600/700 loaded), `font-sans` / default body font.
- **Monospace font**: IBM Plex Mono (weights 400/500/600/700 loaded), applied via the `.mono` utility class — used for ALL numeric/currency values app-wide (KPI values, table numeric columns, ribbon values, badges with numbers) to match the mockup's tabular-number aesthetic. **Convention: any currency/percentage/count display value should get `.mono` (or the `mono` Tailwind class, same thing).**
- Fonts loaded via `<link>` tags in `index.html` pointing at `fonts.googleapis.com` — not self-hosted, not npm packages. If offline/self-hosting is ever required, revisit this (see §22).
- No `tailwind.config` font-size scale customization — font sizes throughout are arbitrary-value Tailwind classes (e.g. `text-[13px]`, `text-[11.5px]`) matching the mockup's exact pixel values rather than Tailwind's default type scale. This was a deliberate pixel-fidelity choice; a future design-system pass could rationalize these into a proper scale (see §22).

---

## 16. Icons

**lucide-react** exclusively. Currently used icons: `Home`, `CheckSquare`, `LayoutGrid`, `RotateCw`, `Target`, `Settings` (sidebar nav, `constants/navigation.js`), `Menu` (mobile hamburger, `Ribbon.jsx`), `X` (drawer close + mobile sidebar close, `Drawer.jsx` + `Sidebar.jsx`). All other "icon-like" glyphs in the UI (▲▼✓✕◎◐◑=↓ etc.) are **plain Unicode characters embedded directly in text/JSX**, matching the original mockup exactly rather than being swapped for Lucide equivalents — this was a deliberate fidelity choice since the mockup used these as inline typographic glyphs, not semantic icons, and several (◎ ◐ ◑ arm on/off ▲/▼) don't have a clean 1:1 Lucide match without changing the visual rhythm of the surrounding text.

---

## 17. Assets Organization

`src/assets/` exists but is currently **empty** — the original mockup used zero raster images (every visual element is CSS or inline SVG). Keep using inline SVG for any new charts/sparklines (consistent with the rest of the app) rather than introducing image assets, unless a genuine photo/illustration/logo is needed.

---

## 18. Tables & Reusable UI (implementation notes)

- `Table` (ui/Table.jsx) always wraps its `<table>` in a `overflow-x-auto scrollbar-thin` div. **This is intentional, not a bug**: several tables (Bank Cash Board, Decision Queue, etc.) have more columns than comfortably fit in their card width at some breakpoints, and the original mockup explicitly opted into `overflow-x:auto` on its widest table for the same reason. Rather than reflowing/hiding columns, we let them scroll horizontally with a visible thin scrollbar. **When adding a Card that contains a wide Table inside a CSS grid**, make sure the Card (or its grid-item wrapper) has `min-w-0` — Tailwind's `Card` component already includes `min-w-0` by default for exactly this reason (grid items default to `min-width: auto`, which lets content overflow the grid track instead of triggering the inner scroll container — this bit us once during the Treasury page build; see Development Log).
- `Td` defaults to `whitespace-nowrap` (pass the `wrap` boolean prop to allow wrapping for a specific cell). This was added after discovering that without it, long recommendation titles would wrap and squeeze/hide trailing action-button columns instead of the table triggering its horizontal scroll (auto table layout shrinks columns to fit before it lets a nowrap-free table overflow).

---

## 19. Modals, Drawers, and Dialogs

Only one such pattern exists: the **Decision Drawer** (`components/layout/Drawer.jsx`), a right-side slide-in panel, single global instance mounted in `AppLayout`.
- Opened via `useAppState().openDrawer(actionId)` — called from `ActionRow`'s title link on Home, and from anywhere else that wants a drill-down (currently only Home uses it, but any page could call `openDrawer('ar')` etc. since the 7 action ids are global).
- Content is 100% data-driven from `constants/actions.js` `ACTIONS[actionId]` — each entry has `tier`, `tone`, `title`, and a `sections` array of `{label, type: 'p'|'ul'|'table', ...}` rendered by `Drawer.jsx`'s internal `DrawerSection` component. **To add an 8th drawer action, add an entry to `ACTIONS` in `constants/actions.js` — no changes needed in `Drawer.jsx` itself** as long as it follows the existing `sections` shape.
- Closed via: scrim click, X button, "Close" footer button, or `Escape` key (global `keydown` listener in `Drawer.jsx`).
- "Approve" footer button calls `approveDrawerAction()` which adds the action id to the global `approvedActions` Set and auto-closes after 600ms (matches the mockup's exact behavior/timing).
- No generic `<Modal>` component exists yet — if a second modal/dialog pattern is needed, extract a generic `Modal`/`Dialog` primitive into `ui/` rather than duplicating Drawer's scrim/escape/focus logic.

---

## 20. Authentication Flow

**Not implemented.** This is a static-data frontend demo with no backend, no login, no session/auth state anywhere in the app. If auth is added later:
- Add an `AuthProvider`/`useAuth` hook following the same pattern as `useAppState` (Context + hook, co-located in `hooks/`).
- Add a route guard wrapping the `<AppLayout>` route in `AppRoutes.jsx`.
- The mockup's Admin page already shows a "User Roles" table (`AdminPage.jsx`, `USER_ROLES` constant) with CFO/Treasurer/Collections/Controller roles and access levels (Full·Approve / Treasury·Loans / AR only / Read+AP) — this is a natural starting point for a real role model if backend auth is introduced.

---

## 21. API Integration Strategy, Backend Endpoints, Data Models, Business Logic

**No backend exists.** All data in the app is static, hardcoded in `src/constants/*.js` files, matching the fixed illustrative numbers from the original static mockup. There is no `fetch`/`axios`/API client anywhere in the codebase, no `.env` files, no environment variables in use.

**Business logic that DOES exist (client-side only, not backend logic)**:
- `useBridgeEngine` — the credit/debit bridge net-position calculation (see §9.3). This is the most "real" piece of business logic in the app and is the most likely candidate to eventually be backed by a real API (replace the `useMemo` computation with a query result, keep the arm-toggle/exec-rate UI state local).
- `useAppState.recomputeFromLevers` — the Simulator's lever→metrics formula (see §9.1 code block for the exact formula). Also a candidate for backend-driven computation later.
- `useAppState.applyScenario` — currently just looks up a hardcoded preset object; a real backend would likely replace `constants/scenarios.js` `SCENARIOS` with an API-fetched list.

**If/when backend integration begins**:
1. Introduce a small API client (e.g. a `src/api/` folder with a fetch wrapper) — do not scatter raw `fetch` calls through components.
2. Data currently in `constants/*.js` should be treated as the **shape contract** for future API responses — the JS objects there (e.g. `ACTIONS`, `CREDIT_LINES`, `EXCEPTION_GROUPS`) are a reasonable first draft of the data models/DTOs a real backend would need to supply.
3. Introduce a data-fetching layer (React Query / SWR, or plain `useEffect`+state) rather than trying to keep everything in the existing Context — `useAppState` should stay focused on UI/interaction state (drawer, flash pulses, applied scenario selection) and NOT become a general-purpose data cache.
4. Update this section (§21) with real endpoint documentation as soon as any backend exists.

---

## 22. Environment Variables

**None currently defined or required.** No `.env` file exists. If added later (API base URLs, feature flags, etc.), document each variable here with its purpose and default, and ensure `.env*` (except `.env.example`) is added to `.gitignore` (currently `.gitignore` has no `.env` entries — add them when env vars are introduced).

---

## 23. Feature List

### 23.1 Completed Features
- Full 13-route app matching the original mockup's structure (Home, Workbench [5 tabs], Simulator, Optimizer, Recommendations, Admin, + 7 modules)
- Global ribbon KPI state with scenario presets, live lever-driven recompute, and "flash" pulse animations on value change
- Sidebar nav with active-state highlighting (including "Home stays highlighted across all 7 module pages" rule) and click-triggered pulse-highlight when navigated to via a ribbon KPI click
- Decision Drawer (7 drill-down actions, data-driven, approve/close/escape/scrim interactions)
- Fully working Bridge calculation engine (Workbench tab 1): togglable recommendation arms, execution-rate slider, live-recomputed net position/balance meter/waterfall/optimization summary/CFO-approval banner
- Exceptions & Efficiency severity filtering (Workbench tab 3)
- Clickable Pareto decision-frontier chart (Optimizer page)
- Scenario Comparison cards wired bidirectionally to global scenario state (Workbench tab 4 AND Simulator page both read/write the same global `metrics.scenario`)
- Per-row local approve/reject/review status on: Home action rows, module-page mini rec cards, Workbench recommendation cards, Recommendations page decision queue
- Fully responsive layout: off-canvas mobile sidebar with scrim, single/two-column grid collapses on tablet/mobile, horizontally-scrollable wide tables
- Production build verified (`npm run build` succeeds, ~377KB JS / ~40KB CSS pre-gzip)
- Zero console errors verified across all 14 routes (13 real + 404) via Playwright smoke tests

### 23.2 Pending / Not Implemented
- No backend/API integration (see §21)
- No authentication (see §20)
- No automated test suite wired into `package.json` (Playwright was used ad hoc during development for smoke-testing screenshots, not committed as a project test suite — see Known Issues)
- No code-splitting/lazy-loading of routes (entire app ships as one JS bundle)
- No persistence of any state (refreshing the page resets scenario/drawer/approval state to defaults — nothing is written to localStorage/sessionStorage/URL)
- No real form validation anywhere (there are no true form inputs beyond sliders and buttons in the current scope)
- No dark mode (the app is light-theme-with-dark-navy-chrome by design, matching the mockup; no theme toggle exists)
- No i18n/localization (all copy is hardcoded English, currency is hardcoded ₹/Cr)

### 23.3 Known Issues
- **Optimizer page decision-frontier SVG**: the "Return →" y-axis label (rotated `<text>` element) does not render visibly in the current layout — this is inherited unchanged from the original mockup's own SVG code (same `transform="rotate(-90 ...)"` positioning), not a regression introduced during conversion. Left as-is for fidelity; would need a real SVG layout fix (not just a copy/paste) to correct, which was judged out of scope for a "pixel-perfect port."
- **Recommendations page Decision Queue table**: on narrower viewports within its `1.6fr` grid column, the table relies on its horizontal scrollbar (see §18) to reveal the trailing Status/Action columns — there's no sticky "first column" or scroll-shadow affordance, so a first-time user might not immediately realize the table scrolls. Acceptable for now; revisit if user feedback flags it.
- **No test suite** — regressions can currently only be caught by manually running the dev server and clicking through, or re-running the ad hoc Playwright scripts that were used during the original build (not committed to the repo — see §22 Future Improvements to formalize this).
- Ribbon "goto" target paths are hardcoded in `Ribbon.jsx` rather than derived from `constants/navigation.js` `MODULES` (see §4) — low risk currently (paths are stable) but a latent inconsistency if module routes are ever renamed.

---

## 24. Future Improvements (not committed to, just tracked ideas)
- Add a real committed test suite (Vitest + React Testing Library for component/hook tests; keep Playwright for e2e smoke tests, committed under e.g. `e2e/`).
- Route-level code splitting via `React.lazy`/`Suspense` per page — bundle is currently monolithic (~377KB).
- Rationalize the many arbitrary-value Tailwind classes (`text-[13px]`, `px-[18px]`, etc.) into a proper type/spacing scale in the `@theme` block, now that pixel-fidelity has been established, to make future styling changes less error-prone.
- Derive Ribbon's "goto" targets from `constants/navigation.js` instead of hardcoding paths.
- Self-host IBM Plex fonts (currently Google Fonts CDN) if offline support or stricter CSP is ever required.
- Persist scenario selection / approved-actions state to `localStorage` so a refresh doesn't silently reset the demo state.
- If backend integration begins, see the concrete steps in §21.

---

## 25. Performance Optimizations

Current state (as of last build): production bundle ≈ 377KB JS / 40KB CSS before gzip (≈110KB / 8KB gzipped), single chunk, build time <1s with Vite. No explicit performance work has been done beyond what Vite/Tailwind v4 give by default (tree-shaking, CSS purging via Tailwind's content scanning, esbuild/rollup minification). Nothing has been identified as a performance problem yet (app is data-static, no large lists, no virtualized tables needed at current data volumes — largest table/list is ~30 items in the Exceptions & Efficiency tab). If this changes (e.g. real API data with hundreds+ of rows), revisit: table virtualization, route-level code splitting (see §24), memoizing the larger `useMemo` in `useBridgeEngine` more granularly if it becomes a bottleneck (unlikely at current scale — it's O(number of lines), ~14 items).

---

## 26. Coding Conventions

- **Language**: plain JavaScript + JSX, no TypeScript. Do not introduce `.ts`/`.tsx` files without a full project-wide migration decision — mixing is not planned.
- **Components**: function components only, no class components. Default export for the primary component in a file; named exports for tightly-coupled secondary components in the same file (e.g. `Card.jsx` default-exports `Card`, named-exports `CardTitle`/`CardDesc`).
- **Styling**: Tailwind utility classes inline in JSX via `className`. Arbitrary-value classes (`text-[13px]`) are the norm here (pixel-fidelity project — see §15), not an anti-pattern to "clean up" reflexively. Raw hex colors are used directly in `style={{...}}` only for SVG `stroke`/`fill`/`background` gradients that can't be expressed as Tailwind classes, or for one-off chart colors not worth promoting to theme tokens (see §14).
- **No CSS Modules, no styled-components, no inline `<style>` blocks** except the one-time global setup in `index.css`.
- **Props**: destructured in the function signature with defaults inline (e.g. `variant = 'default'`), not via `defaultProps`.
- **File extension**: `.jsx` for any file containing JSX (including hooks that return JSX, e.g. `useAppState.jsx` — note it's `.jsx` even though it's a hook file, because the Provider component lives in it; `outcomeFormulas.jsx` similarly is `.jsx` because it returns JSX fragments). Plain `.js` for files with zero JSX (pure data/logic: most of `constants/`, `utils/`, `useBridgeEngine.js`, `useToggle.js`).
- **Comments**: sparse, only where a non-obvious business rule or a "why" needs explaining (e.g. the `min-w-0` note on `Card`, the `Td` nowrap rationale). Do not add comments that just restate what the code does.

---

## 27. Naming Conventions

- **Components**: PascalCase file + export name, matching (`Sidebar.jsx` exports `Sidebar`).
- **Hooks**: camelCase starting with `use`, file name matches (`useAppState.jsx` exports `useAppState` + `AppStateProvider`).
- **Constants files**: camelCase file names (`bridgeData.js`), exported values in SCREAMING_SNAKE_CASE for true constants (`CREDIT_LINES`, `ARMS`, `EE_SUMMARY`) — this matches how they're used (imported as fixed reference data, never mutated).
- **Route paths**: kebab-case-free, lowercase, module paths namespaced under `/modules/{key}` (e.g. `/modules/ar`), top-level tool pages flat (`/workbench`, `/simulator`).
- **CSS custom properties** (theme tokens): `--color-{name}` and `--font-{name}`, lowercase, matching Tailwind v4's `@theme` convention so they auto-generate utilities.
- **Data-driven "kind"/"tone"/"variant" prop values**: short lowercase strings matching a lookup-object key (e.g. `tone="green"`, `variant="ok"`, `kind="exc"`) — always paired with a `const X_MAP = {...}` lookup object at the top of the component file, never an if/else chain.

---

## 28. Reusable Patterns

1. **Lookup-object-over-conditional pattern**: every component with a small fixed set of visual variants (Button, Badge, RibbonItem risk chip, EeCard severity, Table cell tone, etc.) uses a `const MAP = { key: 'tailwind classes' }` object + `MAP[prop]` lookup, not `if`/`switch`. Follow this for any new variant-driven component.
2. **"Flash pulse" pattern**: global state stores a `"{key}:{timestamp}"` string; a local hook (`useFlashPulse`/`useNavPulse`) watches for that string starting with its own key, flips a local boolean true, and clears it after a fixed timeout via `setTimeout` + cleanup. This is how the app re-triggers a CSS animation on demand from anywhere in the tree without needing a ref-based "restart animation" hack. Reuse this pattern for any future "pulse/highlight on external event" need.
3. **Data-driven card/row components**: nearly every list-like UI (RecListRow, EeCard, MiniRecCard, EventListRow, WorkbenchRecCard) takes a single structured object/array of objects as props and contains zero page-specific literals inside itself — all copy/numbers live in the calling page or a `constants/` file.
4. **Local approve/reject status pattern**: any card/row with an Approve/Reject/Review action manages its own `useState<string|null>` status locally (not lifted to global state) and swaps its own badge/button label based on that status. See `ActionRow`, `MiniRecCard`, `WorkbenchRecCard`, `RecommendationsPage`'s `QueueRow`. This is intentionally NOT centralized — these approvals are cosmetic/demo-only (no backend to persist to), so local state is the right scope.
5. **`ModuleLayout` + `Outlet` for shared page chrome**: when multiple routes share a significant, stateless header/section (like the hero+forecast+strip block), nest them under a layout route rather than importing/repeating the block in every page component.

---

## 29. Important Implementation Decisions (decision log, not chronological — see §31 for chronological log)

| Decision | Rationale |
|---|---|
| Tailwind v4 CSS-first config (no `tailwind.config.js`) | Simpler single-source-of-truth for design tokens (`index.css`), matches the current recommended Tailwind v4 workflow, avoids JS/CSS config duplication. |
| React Context instead of Redux/Zustand for global state | Global state surface is small and low-frequency; Context is sufficient and keeps dependencies minimal. Revisit only if global state grows substantially (see §9.1). |
| Split `dashboard/` vs `workbench/` component folders | Keeps the large, self-contained Workbench feature from bloating the generic reusable-widget folder; see §3 rationale note. |
| `Td` defaults to `whitespace-nowrap`; `Table` always scroll-wraps | Prevents text-wrap-induced column-hiding on dense tables; matches/extends the original mockup's own explicit `overflow-x:auto` choice on its widest table. See §18. |
| `Card` includes `min-w-0` by default | CSS Grid items don't shrink below their content's intrinsic width unless explicitly told to — without this, wide tables inside grid-column cards broke the horizontal-scroll containment and bled into the page layout. Discovered on the Treasury page build; fixed globally at the `Card` level rather than per-instance. |
| Unicode glyphs (▲▼✓✕◎ etc.) kept as literal text, not swapped for Lucide icons | These are typographic glyphs in the original mockup's copy, not semantic icon slots; swapping them would change text rhythm/alignment and several have no clean 1:1 Lucide equivalent. Lucide is reserved for genuine navigational/action icons (sidebar nav, hamburger, close). |
| Off-canvas mobile sidebar + responsive grid collapses added on top of the original design | The original static mockup had zero responsive behavior (fixed desktop layout only); the project brief required genuine mobile/tablet support, so this was added as a deliberate enhancement rather than a fidelity requirement — see AppLayout/Sidebar. |
| Decision Drawer content is fully data-driven (`constants/actions.js`) rather than hardcoded JSX per action | Adding/editing a drawer action should never require touching `Drawer.jsx`; keeps the 7 (soon possibly more) drill-downs consistent and easy to extend. |
| No test suite committed yet | Time-boxed initial build prioritized full feature/page coverage and manual+Playwright-smoke verification over setting up a formal test harness. Flagged as the top item in Future Improvements (§24), not forgotten. |

---

## 30. Common Commands

```bash
# Install dependencies
npm install

# Start dev server (Vite, HMR) — default port 5173, auto-increments if busy
npm run dev

# Production build → dist/
npm run build

# Preview the production build locally
npm run preview

# Lint (oxlint, rules in .oxlintrc.json)
npm run lint
```

**Deployment**: no deploy pipeline/config exists yet (no Vercel/Netlify config, no Dockerfile, no CI workflow). `dist/` is a static SPA build — deploying it anywhere requires **rewrite-all-routes-to-`index.html`** server config (since `BrowserRouter` is used, not `HashRouter`) — e.g. Vercel/Netlify's default SPA rewrite, or an `nginx try_files` rule. Document the actual deploy target/config here once one is chosen.

---

## 31. Development Log

> Append-only. Every future change (feature, fix, refactor, dependency, architecture decision) gets a new dated entry below, most-recent-last. Do not edit or delete prior entries except to correct a factual error in the entry itself.

### 2026-08-02 — Initial build: full FinanceOS conversion
**Feature**: Complete conversion of the FinanceOS static HTML mockup into this React 19 + Vite + Tailwind v4 app — all 13 routes, full component library, global state, responsive layout.
**Files created**: entire `src/` tree as documented in §3 (74 files at completion: 1 root App/main pair, 1 route file, 18 page files, 47 component files, 9 constants files, 5 hook files, 2 util files), plus `index.html`, `vite.config.js`, `README.md`, `public/favicon.svg`. Project scaffolded fresh via `npm create vite@latest financeos -- --template react` (chosen over reusing an unrelated pre-existing `frontend/` CRA scaffold found in the same parent directory, which was left untouched).
**Files modified**: n/a (initial build).
**Files deleted**: default Vite template boilerplate (`App.css`, default `App.jsx` content, `assets/react.svg`, `assets/hero.png`, `assets/vite.svg`, `public/vite.svg`, `public/icons.svg`) removed/replaced during scaffolding cleanup.
**Reason**: User requested a pixel-perfect production React/Tailwind conversion of a supplied HTML mockup file. The supplied file turned out to be a self-extracting "bundled artifact" export rather than plain HTML; it was unpacked via a Python script (extracting the `<script type="__bundler/template">` JSON payload) before any conversion work began — this extracted source is the ground-truth design/behavior spec.
**Breaking changes**: n/a (initial build).
**Future considerations**: see §23.2 (Pending), §23.3 (Known Issues), §24 (Future Improvements) — all logged at time of initial build completion. Notably: no test suite, no backend, no persistence, ribbon goto-paths hardcoded rather than derived from `navigation.js`.

### 2026-08-02 — Documentation: PROJECT_MEMORY.md created
**Feature**: Added this file as the project's permanent single-source-of-truth documentation, per explicit user request, to be maintained going forward.
**Files created**: `PROJECT_MEMORY.md` (this file).
**Files modified**: none.
**Files deleted**: none.
**Reason**: User requested a comprehensive, continuously-maintained project memory doc covering architecture, conventions, and a running development log, to be read before any future code changes.
**Breaking changes**: none.
**Future considerations**: this file must be updated in the same session as any future feature/fix/refactor/dependency/architecture change — see the instruction block at the top of this file.

<!-- Add new entries above this line, most-recent-last. -->
