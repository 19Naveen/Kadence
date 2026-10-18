# Frontend — Knowledge Representation Platform

React 19 + TypeScript + Vite frontend for the Kadence platform.

> Part of the monorepo. See [root README](../README.md) for platform overview and [backend README](../backend/README.md) for API detail.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Structure](#structure)
3. [Pages & Routes](#pages--routes)
4. [State Management](#state-management)
5. [API Integration](#api-integration)
6. [Design System](#design-system)
7. [Environment Variables](#environment-variables)
8. [Running the Frontend](#running-the-frontend)
9. [Changelog](#changelog)

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.3.1 | UI framework |
| TypeScript | 7.0.2 | Type safety |
| Vite | 8.3.4 | Build tool and dev server |
| react-router-dom | 7.18.4 | Client-side routing |
| TailwindCSS | 4.3.3 | Utility-first CSS (via `@tailwindcss/postcss`) |
| lucide-react | 1.59.0 | Icon library |

No Redux or Zustand — state is managed via React Context API.

---

## Structure

```
frontend/
├── index.html                     # Root HTML, mounts #root
├── vite.config.ts                 # Vite config (React plugin, dev server); source of the tracked vite.config.js
├── tsconfig.json                  # TypeScript config (strict mode)
│
└── src/
    ├── main.tsx                   # Entry point: context providers + BrowserRouter
    ├── App.tsx                    # Route definitions + layout
    │
    ├── components/
    │   ├── auth/
    │   │   ├── ProtectedRoute.tsx # Redirects to /auth if not authenticated
    │   │   └── PublicOnlyRoute.tsx# Redirects to / if already authenticated
    │   └── shared/
    │       ├── AppShell.tsx       # Sidebar (lifecycle nav, workspace switcher, user menu) + outlet,
    │       │                      # error boundary, Suspense; FULL_BLEED routes get no page padding
    │       ├── BrandMark.tsx      # "K" tile + "Kadence" wordmark
    │       ├── AuthCardLayout.tsx # Card shell for auth pages
    │       ├── PageHeader.tsx     # Eyebrow + title + subtitle + actions (no horizontal padding)
    │       ├── Dialog.tsx         # Accessible modal / side panel (Esc, backdrop, focus return)
    │       ├── PreviewNotice.tsx  # Honest banner for pages without a backend (ML pages)
    │       ├── ErrorBoundary.tsx  # Per-page crash isolation, reset on navigation
    │       └── PageLoading.tsx    # Suspense fallback for lazy routes
    │
    ├── features/                  # One folder per platform feature
    │   ├── home/
    │   │   └── HomePage.tsx
    │   ├── landing/
    │   │   ├── LandingPage.tsx    # Composition root
    │   │   ├── landingContent.ts  # Typed feature + step arrays
    │   │   └── components/        # LandingNavbar, HeroSection, FeaturesSection, CtaBanner, LandingFooter
    │   ├── auth/
    │   │   ├── SigninPage.tsx     # Email + password sign in → /app
    │   │   └── SignupPage.tsx     # Registration → /onboarding
    │   ├── onboarding/
    │   │   └── OnboardingPage.tsx # Workspace creation; no AppShell
    │   ├── data-import/           # "Data sources": wide preview, dataset browser and details drawers
    │   │   ├── DataImportPage.tsx # Toolbar, dataset list, selection bar (Join / Delete), drop-anywhere
    │   │   ├── DatasetDetail.tsx  # Detail pane: Preview / Columns / Versions / Lineage tabs
    │   │   ├── AddDataDialog.tsx  # "Source → Details" load flow (files or database)
    │   │   └── sources.tsx        # Source labels, DB default ports, joinLaunch()
    │   ├── data-transform/        # Pipeline Studio (Power Query-style)
    │   │   ├── DataTransformPage.tsx # Layout, source loading, steps + undo/redo, save/discard
    │   │   ├── Ribbon.tsx         # Home / Transform / Add column / Combine command tabs
    │   │   ├── AppliedSteps.tsx   # Right pane: applied steps with row/column deltas
    │   │   ├── DataGrid.tsx       # Grid: type glyphs, column quality profile, column selection + menu
    │   │   ├── StepDialogs.tsx    # StepDialog (generic), MergeDialog (join), AppendDialog
    │   │   ├── StepFields.tsx     # Shared field inputs, TypeGlyph, useOtherDataset
    │   │   ├── StepPalette.tsx    # Searchable step picker (Ctrl/Cmd+K, /)
    │   │   ├── usePipeline.ts     # Evaluates steps; snapshot per step (server preview for join/append)
    │   │   └── launch.ts          # Router state: import review vs shape (+ preset steps)
    │   ├── models/                # dbt-style models: lineage graph + model builder
    │   │   ├── ModelsPage.tsx     # Lineage graph, node detail (recipe, rebuild, preview)
    │   │   ├── ModelBuilderPage.tsx # New model: base table + join clauses, live preview, diagram strip
    │   │   ├── LineageGraph.tsx   # SVG graph renderer + legend
    │   │   └── layout.ts          # Layered graph layout (tests/graphLayout.test.ts)
    │   ├── query-studio/
    │   │   └── QueryStudioPage.tsx
    │   ├── eda-dashboards/
    │   │   └── EDADashboardsPage.tsx
    │   ├── ml-training/
    │   │   └── MLTrainingPage.tsx
    │   ├── ml-prediction/
    │   │   └── MLPredictionPage.tsx
    │   ├── automl-lab/
    │   │   └── AutoMLLabPage.tsx
    │   ├── workspace/
    │   │   └── WorkspaceSettingsPage.tsx
    │   └── about/
    │       └── AboutPage.tsx
    │
    ├── lib/
    │   ├── auth/
    │   │   ├── types.ts           # Auth type definitions (User, Session, etc.)
    │   │   └── storage.ts         # localStorage read/write for session
    │   ├── context/
    │   │   ├── AuthContext.tsx    # Auth state + backend API calls
    │   │   ├── AppContext.tsx     # Datasets and dashboards state
    │   │   └── WorkspaceContext.tsx # Workspace and member state
    │   ├── api/
    │   │   ├── ingest.ts          # /data-ingest client: upload, DB job, commit, combine, waitForJob, lineage
    │   │   └── models.ts          # Lineage graph + model rebuild client
    │   ├── transforms/
    │   │   ├── transforms.ts      # Op catalog (merged with GET /transforms/ops), local apply, previewStep
    │   │   └── joinKeys.ts        # suggestJoinKeys()
    │   ├── format.ts              # formatDate (DD/MM/YYYY), formatBytes, formatCount, plural
    │   ├── http.ts                # readError / errMessage for FastAPI error bodies
    │   ├── hooks/
    │   │   └── useDatasets.ts     # useDatasets() (real datasets) + useQueryApi() (DuckDB endpoints)
    │   ├── mocks/
    │   │   ├── data.ts            # Mock data for not-yet-wired features (ML pages)
    │   │   └── types.ts           # Types for mock data
    │   └── cn.ts                  # Classname utility (clsx/twMerge pattern)
    │
    └── styles/
        ├── globals.css            # Tailwind import, @theme tokens, @utility classes
        └── tokens.css             # CSS custom properties (colors, spacing)
```

---

## Pages & Routes

Public routes are open to all. `/signin` and `/signup` are wrapped in `<PublicOnlyRoute>` (redirect to `/app` if logged in). `/onboarding` is `<ProtectedRoute>` without AppShell. All `/app/*` routes require authentication via `<ProtectedRoute>` and render inside `<AppShell>`.

| Path | Component | Auth Required | Description |
|---|---|---|---|
| `/` | `LandingPage` | No | Marketing landing page |
| `/signin` | `SigninPage` | No (public only) | Email + password sign in |
| `/signup` | `SignupPage` | No (public only) | Username + email + password registration |
| `/auth` | Redirect → `/signin` | — | Legacy redirect |
| `/onboarding` | `OnboardingPage` | Yes | Create first workspace (no AppShell) |
| `/app` | `HomePage` | Yes | Compact workspace counts, recent dataset table, workspace tools |
| `/app/data-import` | `DataImportPage` (**Data sources**) | Yes | Full-width dataset preview; dataset selector; searchable browser with source filters and bulk Join/Delete; Details drawer with Overview / Columns / Versions / Lineage; file and database imports |
| `/app/data-transform` | `DataTransformPage` (**Pipeline Studio**) | Yes | Source dataset selector in the title bar; switching protects unsaved steps. Combine contains Join / Append. Router state `{mode:"import", jobId, …}` reviews a staged import ("Import dataset"); `{mode:"shape", datasetId, presetSteps?}` shapes an existing dataset and saves as a new version or a new dataset. Full-bleed route |
| `/app/models` | `ModelsPage` (**Models**) | Yes | Workspace lineage graph; select a node for its recipe, Rebuild, preview. Accepts router state `{select, notice}`. Full-bleed route |
| `/app/models/new` | `ModelBuilderPage` | Yes | Build a model: base table + join clauses (live match/duplicate checks on a 200-row sample), optional column selection; creates a dataset via `combine`. Accepts router state `{baseId}`. Full-bleed route |
| `/app/query-studio` | `QueryStudioPage` | Yes | Read-only SQL on the latest version via DuckDB. Full-bleed route |
| `/app/eda-dashboards` | `EDADashboardsPage` | Yes | Exploratory data analysis dashboards |
| `/app/automl-lab` | `AutoMLLabPage` | Yes | AutoML pipeline configuration |
| `/app/ml-training` | `MLTrainingPage` | Yes | Manual ML training runs |
| `/app/ml-prediction` | `MLPredictionPage` | Yes | Run and view model predictions |
| `/app/workspace-settings` | `WorkspaceSettingsPage` | Yes | Workspace members, roles, settings |
| `/app/about` | `AboutPage` | Yes | Platform information |
| `/app/*` (unknown) | Redirect → `/app` | — | Unknown app URLs go home |
| `*` | Redirect → `/` | — | Catch-all |

All pages are lazy-loaded (`React.lazy`) and wrapped in an error boundary inside the shell.

### Sidebar navigation groups

Grouped by the data lifecycle:

| Group | Pages |
|---|---|
| (top) | Home |
| Data | Data sources, Pipeline Studio, Models |
| Analyze | Query Studio, Dashboards |
| Machine learning · beta | AutoML Lab, Model training, Predictions — preview features with sample data |

---

## State Management

Three React Contexts with no external state library. Provider hierarchy:

```
AuthProvider
  └── WorkspaceProvider
        └── AppProvider
              └── BrowserRouter
                    └── App
```

### AuthContext (`src/lib/context/AuthContext.tsx`)

Manages authentication state and all auth API calls.

| Export | Type | Description |
|---|---|---|
| `isAuthenticated` | `boolean` | Whether a valid session exists |
| `isLoading` | `boolean` | Auth operation in progress |
| `user` | `User \| null` | Current user profile |
| `session` | `Session \| null` | Raw session with token |
| `loginWithCredentials(email, password)` | `async fn` | POST `/auth/login` |
| `signupWithCredentials(username, email, password)` | `async fn` | POST `/auth/signup` |
| `logout()` | `fn` | Clears session from state and localStorage |

Session is persisted in localStorage under key `Kadence.auth.session` and rehydrated on app load.

### AppContext (`src/lib/context/AppContext.tsx`)

Manages app-level data state (currently backed by mock data).

| Export | Type | Description |
|---|---|---|
| `datasets` | `Dataset[]` | All datasets in the active workspace |
| `activeDatasetId` | `string \| null` | Currently selected dataset |
| `activeDataset` | `Dataset \| null` | Derived from activeDatasetId |
| `dashboards` | `Dashboard[]` | Dashboard configurations |
| `addDataset(dataset)` | `fn` | Add a new dataset |
| `addDashboard(dashboard)` | `fn` | Add a new dashboard |
| `updateDashboard(id, updates)` | `fn` | Update dashboard config |

### WorkspaceContext (`src/lib/context/WorkspaceContext.tsx`)

Manages workspace switching and member management.

| Export | Type | Description |
|---|---|---|
| `workspaces` | `Workspace[]` | All workspaces the user belongs to |
| `activeWorkspace` | `Workspace \| null` | Currently selected workspace |
| `switchWorkspace(id)` | `fn` | Change active workspace |
| `createWorkspace(name, description?)` | `fn` | Create a new workspace |
| `updateWorkspace(updates)` | `fn` | Update active workspace |
| `inviteMember(email, role)` | `fn` | Invite a member to the workspace |
| `updateMemberRole(memberId, role)` | `fn` | Change a member's role |
| `removeMember(memberId)` | `fn` | Remove a member |

---

## API Integration

API calls use the native `fetch` API — no axios or custom HTTP client.

**Base URL** (configured via env var):

```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api/v1"
```

**Auth header pattern** (for all protected requests):

```typescript
headers: {
  "Authorization": `Bearer ${session.access_token}`,
  "Content-Type": "application/json",
}
```

**Implemented API calls:**

| Call | Endpoint | Where |
|---|---|---|
| Login | `POST /auth/login` | `AuthContext` |
| Signup | `POST /auth/signup` | `AuthContext` |
| Workspaces CRUD | `/workspaces` | `WorkspaceContext` |
| Ingestion (upload, jobs, resolve, datasets, versions, schema) | `/data-ingest/*` | `DataImportPage` |
| List datasets | `GET /data-ingest/datasets?workspace_id=` | `useDatasets()` |
| Preview latest version | `GET /query/datasets/{id}/preview` | `useQueryApi().preview` |
| Run SQL | `POST /query/execute` | `useQueryApi().execute` (Query Studio) |
| Aggregate for charts | `POST /query/aggregate` | `useQueryApi().aggregate` (EDA Dashboards) |

### Real datasets & latest-version data (`src/lib/hooks/useDatasets.ts`)

`useDatasets()` fetches the real datasets in the active workspace (source of truth shared by EDA
Dashboards, Query Studio, and Data Transform). `useQueryApi()` wraps the DuckDB-backed `/query`
endpoints. The frontend **never sends a version number** — the backend always resolves the latest
version, so charts/queries/previews reflect the newest ingested schema automatically.

The **ML pages** (Training, Prediction, AutoML, Deploy Sim) still use mock data from
`src/lib/mocks/data.ts` pending the backend ML module.

---

## Design System

Built on TailwindCSS 4 with a token layer. Theme follows the saved System / Light / Dark choice; `[data-theme='dark']` overrides the working surfaces. The sidebar keeps its own slate navigation palette in both themes. Durable visual rules and extracted tokens are in [DESIGN.md](../DESIGN.md).

### Color tokens (`src/styles/tokens.css`, exposed as Tailwind colors in `globals.css`)

| Token | Value | Usage |
|---|---|---|
| `bg` / `surface` / `surface-2/3` | `hsl(216 24% 97%)` / white / cool neutral greys | Canvas, working surfaces, wells and table headers |
| `text` / `text-secondary` / `text-tertiary` | `hsl(213 29% 17%)` / `hsl(214 16% 35%)` / `hsl(214 11% 43%)` | Ink and supporting text |
| `primary` (+ `primary-light`, `primary-muted`, `primary-fg`) | deep jade `hsl(168 85% 21%)` | Buttons, selection, focus rings and links. `primary-fg` is white in light mode and ink in dark mode |
| `nav-*` | slate ground `hsl(211 27% 22%)`, jade active fill | Separate sidebar theme, including menus, muted text and group separators |
| `border` / `border-subtle` / `border-control` | structural / quiet / stronger | Pane rules, table grid and identifiable form-control boundaries |
| `signal` (+ `signal-muted`) | warm orange `#C04F0C` | **Only** for showing data change: row/column deltas, new-column highlights, duplicate-row warnings |
| `success` / `warning` / `danger` / `info` (+ `-muted`) | | Status |

Jade identifies actions; orange remains reserved for data changes. The logo (`LogoMark` in `src/components/shared/BrandMark.tsx`, mirrored in `public/favicon.svg`) keeps its fixed brand colours: jade tile, white K, and an orange last beat.

### Component utility classes (`@utility` in `src/styles/globals.css`)

| Class | Purpose |
|---|---|
| `.card`, `.card-hover` | Surface container (rounded-lg, border) |
| `.btn` + `.btn-primary` / `.btn-secondary` / `.btn-ghost` / `.btn-danger`, `.btn-sm` | Buttons (32px, 28px small, rounded-md) |
| `.btn-icon` | Square icon button (always give it an `aria-label`) |
| `.input` | Inputs and selects |
| `.field-label`, `.field-hint` | Form labels and help text |
| `.badge`, `.section-label`, `.kbd`, `.tabular` | Small labels, eyebrows, key hints, tabular numbers |
| `.workbench-header`, `.workbench-title` | Shared compact workbench header and page-title hierarchy |

### Typography

- **Interface:** Noto Sans HK (base 14px, dense controls 13px); compact workbench titles are 25px bold
- **Data / code:** IBM Plex Mono

### Conventions

- Dates display as DD/MM/YYYY via `lib/format.ts`.
- No hard-coded colours (`bg-white`, hex) — use tokens so dark mode keeps working.
- `prefers-reduced-motion` disables animations globally.
- No uppercase/letter-spaced eyebrow labels, decorative pills, gradients or large radii; prefer
  toolbars, panes, tables and 1px separators.
- Sidebar collapses to an icon rail (button or Ctrl/Cmd+B), stored in `localStorage`
  (`kadence.sidebar.collapsed`).
- Desktop sidebar width scales from 212px to 236px; the collapsed rail is 52px.
- Dataset browsing and metadata open as drawers so the preview retains the working width.
  Dialogs contain keyboard focus, support Escape, and return focus when closed.
- Query Studio uses the available workspace width for its editor and results.
- Pipeline Studio identifies the active source with a labelled selector in its
  title bar. Join and Append live under Combine; command search opens through
  Add step or Ctrl/Cmd+K rather than a separate search control on the main screen.

### Custom animations

`fadeIn`, `slideUp`, `scaleIn` — defined in the `@theme` block of `src/styles/globals.css`.

### Desktop redesign

The user approved the [compact workspace mockup](../.impeccable/mocks/compact-workspace.png),
with the existing Home / Data / Analyze / Machine learning navigation groups preserved.
Its desktop layout is implemented: a dataset selector above a wide preview, with
dataset browsing opened on demand. The Details drawer contains Overview, Columns,
Versions and Lineage; the preview stays in the main workspace without a tab strip.
Browse datasets beside the selector is the single collection entry point; source
type, row count and version appear in Details rather than repeating across toolbars.
Home prioritizes the recent dataset
table and a compact tools list. The first mockups were rejected for oversized dataset
panes and wasted working space. Mobile redesign is outside this change's scope.
The [prompt and review status](../.impeccable/mocks/compact-workspace.json) accompany
the image; existing brand assets and feature behavior remain the implementation reference.

---

## Environment Variables

Create `frontend/.env.local` for local overrides (not committed).

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8000/api/v1` | Backend API base URL |

All Vite env vars must be prefixed with `VITE_` to be accessible in the browser via `import.meta.env`.

---

## Running the Frontend

```bash
# From repo root
make frontend

# Or directly
cd frontend && npm run dev
```

Dev server runs at `http://localhost:5173` (Vite default).

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Changelog

### 2026-10-18 — Pipeline Studio on small screens

- Below `sm` the title bar shows only the dataset name; ribbon tabs never wrap (the row scrolls), and "Search steps" collapses to an icon.

### 2026-10-18 — Theme picker, models labelled, clearer nav

- Theme picker (System / Light / Dark) in the sidebar's user menu. `src/lib/theme.ts` stores the choice in `kadence.theme`, and an inline script in `index.html` applies it before first paint. Until now the dark theme couldn't be reached.
- Datasets built from others (`is_model` from the API) show as "Model" with the model icon in Data sources, on Home and in the Pipeline Studio datasets strip. Data sources gets a "Models" filter, and a model's detail swaps "New version" (an upload) for "Open in Models", where it can be rebuilt.
- The sidebar group "Models · beta" is renamed "Machine learning · beta" so it isn't confused with dataset models under Data.

### 2026-10-18 — Dashboards keep their charts

- Chart settings (never data) are saved per workspace in `localStorage` (`kadence.dashboards.<workspaceId>`) and recalculated from the latest version when the page opens. Before, every chart was lost on navigation.
- Saving starts only after the stored charts are restored, so the first save can't wipe them. Charts that can't be recalculated show their error in the card.
- The dataset dropdown has a visible label, and the header's "Add chart" is hidden while the empty state offers "Add your first chart".

### 2026-10-18 — Query Studio: Columns panel

- New collapsible Columns panel (lg and up): the selected dataset's columns in table order with type glyphs. Clicking one inserts it at the cursor, quoted when needed. The hidden state is remembered in `kadence.query.columns.hidden`.
- Heading reads "Query <dataset> with SQL".

### 2026-10-18 — Models: create works, readable graph, clash warning

- Fixed: "Create model" never enabled. `useOtherDataset` returned a new `table` object on every render, so the builder's preview effect restarted forever and `evaluating` stayed true. The table is now memoized in the shared hook, which also stops needless re-evaluation in the Join and Append dialogs.
- Lineage graph: wider gap between columns so join labels sit between nodes ("left join on customer_id"); correct plurals in the header; the legend only shows once the graph has edges; the duplicate "Create a model" button is gone.
- Model builder: a visible "Name" label with an example; a tighter diagram so the result card fits; a warning when joined columns already exist and would arrive as `<name>_right`.

### 2026-10-18 — Pipeline Studio and Data sources: layout control and join vocabulary

- Pipeline Studio: the datasets pane on the left is now a strip above the ribbon (`DatasetsBar`). Each chip opens its dataset, and its menu joins or appends it into the current one. Applied steps collapses to a rail showing the step count; the choice is remembered in `kadence.studio.steps.collapsed`.
- The grid scrolls a step's new columns into view and tints them (after a join they used to land off-screen).
- One word for joining datasets: "Join" in Data sources, the ribbon ("Join dataset"), the dialog ("Join another dataset") and the step name (frontend and backend op catalogs). Dialog confirm buttons name their action ("Add step", "Join", "Append") instead of "OK".
- The misleading ribbon hint "Select a column to use column commands" is gone (those commands open a dialog when no column is selected); the empty Applied steps list now explains how to add steps.
- Data sources: the dataset list can be hidden on wide screens for a full-width preview (remembered in `kadence.sources.list.hidden`).

### 2026-10-18 — Data sources: discoverable join, one primary action

- Dataset checkboxes are always visible, the list shows "Tick two datasets to join them" when nothing is selected, and the selection bar explains what's missing (one more, or too many). Join is a secondary button rather than a ghost link.
- The page header's "Add data" is now secondary so "Open in Pipeline Studio" is the one primary action. The sidebar's "Add data" passes `state={{ add: true }}`, which opens the Add data dialog; before, it did nothing when you were already on the page.

### 2026-10-18 — Home: summary strip and action tiles

- Home shows a summary strip (datasets, rows, versions, last import), then the four "Start something" actions as tiles, then recent datasets. The duplicate "Open Pipeline Studio" header button is gone, and the recent-datasets table drops its secondary columns on mobile.
- Query Studio accepts `state={{ datasetId }}` to preselect a dataset; Home's "Query" row action uses it.

### 2026-10-18 — Onboarding shows setup progress

- `/onboarding` shows a three-step indicator (Account, Workspace, Data). Creating a workspace now goes to Data sources, the next step, instead of Home.

### 2026-10-18 — New logo and jade theme

- Logo: a K whose upper arm is three rising beats, the last one orange (`LogoMark`), used in the landing nav, auth pages, sidebar, mobile header and favicon. Page title and `theme-color` updated.
- Theme: blue replaced by jade `#0D8273`, amber by warm orange, with neutrals tinted toward jade. New `primary-fg` token so dark mode can use a bright jade with ink text. The unused `accent` tokens were removed.
- Sidebar: the active nav item uses jade, the logo links to Home, and the workspace tile is outlined instead of solid black.

### 2026-10-18 — Sign-up form: fewer fields

- Removed the "Confirm password" field; the password field's show/hide toggle covers typos. Username now has a hint saying what it's for.

### 2026-10-18 — Landing page polish and text contrast

- Hero shows a sample Pipeline Studio view (applied steps plus a merged table, with the joined columns marked the way the studio marks them) in place of grey placeholder bars; secondary columns hide on mobile so the merged columns stay visible.
- Removed the "How it works" section, which repeated the features grid, and its nav and footer links. Navbar content now lines up with the page content.
- `--text-tertiary` darkened to #71717A (light) and 56% lightness (dark) so tertiary text meets WCAG AA contrast.

### 2026-10-18 — Models: lineage graph and model builder

- New `/app/models` (lineage graph, rebuild) and `/app/models/new` (join-clause model builder with live preview) routes; "Models" added to the sidebar Data group.
- Join preview logic moved to `features/data-transform/joinPreview.ts`, shared by MergeDialog and the model builder.
- Data sources lineage tab labels the base table edge ("base table") separately from joins and appends.

### 2026-10-18 — Workbench redesign: collapsible sidebar, Snowsight-style Data sources, Power Query-style Studio

- Design language replaced: IBM Plex Sans/Mono, neutral surfaces, blue for interaction, amber only
  for data change, 32px controls, no eyebrow labels/pills/gradients
- Sidebar collapses to an icon rail (Ctrl/Cmd+B) and remembers the choice
- Data sources: list + detail split view (Preview / Columns / Versions / Lineage) and a two-step
  Add data dialog
- Pipeline Studio: ribbon, datasets pane, formula bar, column quality profiles, applied steps,
  step dialogs; Merge dialog selects keys by clicking columns, counts matched rows exactly and
  warns when a non-unique key duplicates rows
- Join keys are only suggested when both datasets share a column name (no more unrelated guesses
  such as RowNumber = Rooms); check in `tests/joinKeys.test.ts`
- Query Studio rebuilt as a conversation with a composer; Home is a dense start page

### 2026-10-18 — Design refresh, Data sources and Pipeline Studio rebuild, two-source joins

- New design system (lagoon teal actions, marigold for data change, Bricolage/Hanken/JetBrains
  Mono) and app shell (lifecycle nav, real user menu, workspace create errors, error boundary,
  lazy routes). `/signup` guarded like `/signin`; unknown `/app/*` URLs go home
- Data sources: one library for all datasets, "Join these two" for two selected datasets, two
  dropped files can be imported and opened joined, upload/connect dialogs, details panel
- Pipeline Studio rebuilt: step rail with per-step row/column deltas, searchable step palette,
  live draft preview, join builder (key suggestion, sample values, type warning, match count)
  and append builder; supports the new backend ops (sort, keep columns, calculated column,
  group & summarize, append) and the fixed filter operators
- Home shows real workspace data; ML pages marked Preview; ~100 non-existent Tailwind class
  names fixed; unused components and unrouted AuthPage/DeploySim removed

### 2026-10-18 — Dependency upgrade: React 19, Vite 8, Tailwind 4, TypeScript 7

- React 18→19, react-router-dom 6→7, Vite 5→8, @vitejs/plugin-react 4→6, TypeScript 5→7,
  lucide-react 0.468→1.59
- Tailwind 3→4 via `@tailwindcss/upgrade`: `tailwind.config.ts` removed, theme now in
  `globals.css` `@theme`, component classes are `@utility`, PostCSS uses `@tailwindcss/postcss`
  (`autoprefixer` dropped). Class renames applied (`shadow`→`shadow-sm`, `rounded`→`rounded-sm`, etc.)
- `server` block (host, port, ngrok `allowedHosts`) moved into `vite.config.ts`; `tsc -b` regenerates
  `vite.config.js` from it, which previously wiped those settings

### 2026-07-19 — Data Lineage view in Data Import + fix: join right-key defaulted to empty

- Dataset detail panel (`DataImportPage.tsx`) now **always** shows a **Data Origin & Lineage**
  section above Version History — for every dataset, not just combined ones. It always states
  where the data originally came from (`originLabel`: "Uploaded CSV/XLSX/Parquet file", or
  `<db type> · <table>` for a DB import — table name only, never credentials), and additionally
  lists any join sources if the dataset's latest version was produced by combining others:
  each join edge shows the source dataset's name, join type/keys, and *its own* origin,
  indented recursively for multi-hop chains (a dataset joined from a dataset that was itself
  joined, etc.). Built by `fetchLineageTree`, which calls `GET /datasets/{id}/lineage`
  recursively (server only resolves one hop; depth capped at 4 with cycle guard via a
  `visited` set).
- Fixed a join-builder bug in `DataTransformPage.tsx`: the right-side key select (`right_on`,
  kind `column_right`) never got a default value once the right dataset's columns finished
  loading — unlike `left_on`, which `defaultParams` already handles. The `<select>` visually
  showed the first column but `draftParams.right_on` stayed `""`, so committing the step could
  produce a join with an empty right key, failing at preview/run time with `"right dataset has
  no column ''"`. Now auto-selected the same way `left_on` already was.

### 2026-07-19 — Fix: join step (and "Combine" category) never appeared in Pipeline Studio

- `fetchOpsFromApi` (merges the backend's op catalog — including `join`, category
  "Combine" — into the frontend's `OPS`/`CATS`) was defined in `transforms.ts` but never
  called anywhere. `DataTransformPage` silently ran on `LOCAL_CATS`
  (`["Columns","Rows","Text","Numeric","Date & Time"]`), which has no "Combine" category and
  no `join` op at all — so the join builder was invisible in both the Preview tab and Import
  Review (DataForge), and nothing prevented or supported adding one, let alone several.
- Fixed by calling `fetchOpsFromApi(authHeaders)` in a `useEffect` on mount, with a small
  `opsVersion` state bump to force a re-render once the module-level `OPS`/`CATS` bindings
  update (they aren't React state). Once loaded, "Join Dataset" appears under the "Combine"
  menu in both tabs and can be added as many times as needed — nothing in the step list caps
  join count, matching the backend (`resolve_join_sources` and `sql_compiler.compile_plan`
  already handled unlimited chained joins).

### 2026-07-19 — Pipeline Studio: ad-hoc "Save as dataset" for combining existing datasets

- The Preview tab's "Save & Apply" button is now "Save as dataset" — enabled whenever a
  dataset is selected (previously the Preview tab had no save capability at all). Clicking it
  opens an inline form to combine the selected dataset with others via `join` steps (same
  builder UI as import mode) and save the result as a new dataset (name field) or a new
  version of an existing one (dataset picker).
- New `saveCombine()` posts to `POST /data-ingest/jobs/combine` and polls the returned job to
  completion, reusing a `pollJob()` helper extracted out of the existing `saveAndApply()` (no
  behavior change to the import-commit path).
- See `backend/README.md` for the `/jobs/combine` endpoint.

### 2026-07-16 — Pipeline Studio: join step UI + server-routed preview for joins

- `DataTransformPage.tsx` renamed on-page (title + subtitle) to **Pipeline Studio**; the
  route (`/app/data-transform`) and file name are unchanged. Subtitle now mentions that
  Save & Apply processes the full dataset in the background (matches the new DuckDB
  large-run engine on the backend).
- Added a "Join Dataset" step to the transform builder (category **Combine**), backed by the
  backend's new `join` op. Two new `FieldDef` kinds in `src/lib/transforms/transforms.ts`:
  `dataset` (a `<select>` of workspace datasets from `useDatasets()`, excluding the dataset
  currently being transformed) and `column_right` (a `<select>` of the chosen right dataset's
  columns, fetched from `GET /data-ingest/datasets/{id}/versions` and cached per `dataset_id`).
  Field keys match the backend's `JoinStep`/`OPS_CATALOG["join"]` exactly: `dataset_id`,
  `left_on`, `right_on`, `how`.
- `join` has no client-side `apply()` (it needs real backend data), so any plan containing a
  join step now routes the live preview through `applyWithFallback()` (→
  `POST /transforms/preview`) instead of the synchronous `computeTable`. Plans without a join
  keep the instant client-side path unchanged. A small "Refreshing joined preview…" banner
  shows while the server round-trip is in flight.
- Fixed a pre-existing bug: `TransformOp` never had a `.lbl()` method (only `lbl_template` +
  `formatLabel`), but the page called `OPS[step.op]?.lbl(...)` in two places. Both now use the
  already-exported `stepLabel()` helper from `transforms.ts`.
- Verified DB-source imports get identical Pipeline Studio treatment to file imports — both
  `uploadFile` and `submitDbJob` in `DataImportPage.tsx` navigate to `/app/data-transform` with
  the same `{ jobId, datasetId, datasetName }` state shape, and the staged-preview fetch is
  keyed only on `jobId`. No divergence found.

### 2026-07-16 — Per-version schema in Data Import detail panel

- The dataset detail panel now shows schema for **every** version, not just the latest. Version
  History rows are clickable accordions that expand to reveal that version's column/type schema
  (`src/features/data-import/DataImportPage.tsx`). Multiple rows can be open at once to compare.
  Data was already fetched per-version — this only surfaces it.

### 2026-06-18 — Review-gated Data Import wizard (hand-off to DataForge)

- Extracted the FastAPI error helpers (`errMessage`, `readError`) into `src/lib/http.ts`; both
  Data Import and Data Transform now import them.
- **Data Import** (`DataImportPage.tsx`): uploading a file or connecting a DB now only *stages* the
  source (job created PENDING) and navigates to `/app/data-transform` with router state
  `{ jobId, datasetId, datasetName }`. Removed the in-page polling / schema-diff / success machinery.
- **Data Transform** (`DataTransformPage.tsx`): added an **import-review mode** triggered when
  `location.state.jobId` is present. It fetches `GET /data-ingest/jobs/{id}/staged-preview`, renders the
  staged rows + schema, surfaces the schema diff (added/missing/type changes) with one-click
  `suggested_mappings` rename actions, and provides a transform-plan builder (drop / rename / cast /
  filter / fillna) where each UI step maps 1:1 to a backend `TransformStep`. "Save & Apply" POSTs to
  `/commit`, polls `GET /jobs/{id}` until SUCCESS/FAILED, then returns to Data Import.
  The no-`jobId` read-only preview behavior is unchanged.

### 2026-06-17 — Real-data wiring for EDA, Query Studio, and Transform preview

- Added `src/lib/hooks/useDatasets.ts` — `useDatasets()` (real workspace datasets) and
  `useQueryApi()` (preview / execute / aggregate against the DuckDB `/query` endpoints).
- **EDA Dashboards**: dataset selector + chart columns now come from real datasets; chart series are
  computed live via `POST /query/aggregate` (replaced `generateMockData`).
- **Query Studio**: converted from a simulated NL chat to a real read-only SQL runner against the
  `dataset` view via `POST /query/execute`, rendering actual columns/rows.
- **Data Transform**: dataset selector + preview table now show the latest version via
  `GET /query/datasets/{id}/preview`; the step builder is retained (execution backend pending).
- **Data Import**: added an "Accept as New Schema & Version" option in the schema-diff step
  (`accept_new_schema`), so an incoming schema can be versioned as-is.
- ML pages remain on mock data pending the backend ML module.

### 2026-06-07 — Landing page, auth flow, and onboarding added

- Added public landing page at `/` with Navbar, Hero, Features, HowItWorks, CtaBanner, Footer sections
- Added `/signin` (SigninPage) and `/signup` (SignupPage) replacing the combined `/auth` page; `/auth` now redirects to `/signin`
- Added `/onboarding` (OnboardingPage) — full-screen workspace creation step post-signup, no AppShell
- Moved all protected app routes from `/` to `/app/*` namespace to cleanly separate public and authenticated surfaces
- Added `BrandMark` and `AuthCardLayout` shared components reused across auth/onboarding/landing

### 2026-06-06 — frontend/README.md created

- Documented full frontend structure, routing, state management, API integration, and design system
- Based on exploration of current codebase state

### Prior — Initial frontend implementation

- React 18 + Vite + TypeScript project setup
- react-router-dom v6 routing with ProtectedRoute / PublicOnlyRoute guards
- Three-context state management (Auth, App, Workspace)
- TailwindCSS with custom design token system
- AppShell layout with responsive sidebar navigation
- Auth page (login + signup) wired to backend `/auth` endpoints
- All feature pages scaffolded (Data Import, Transform, Query Studio, EDA, ML, AutoML, Deploy Sim, Workspace Settings)
- Mock data layer for non-auth features pending backend integration

### 2026-10-18 — Compact desktop redesign mockup

- Added a reviewable desktop mockup and its generation prompt. The revision removes
  the permanent secondary dataset browser and details inspector to give more space
  to the table; no frontend source changes have been made.

### 2026-10-18 — Implement approved compact desktop workspace

- Replaced the permanent Data sources list pane with a dataset selector and searchable
  browser drawer; metadata opens separately. Kept source filters, bulk Join/Delete,
  imports, version history and lineage, with real previews filling the workspace.
- Preserved the existing sidebar groups and logo, introduced a slate sidebar with
  distinct navigation tokens, and aligned typography and workbench headers.
- Simplified Home to compact counts, recent datasets and a tools list; widened
  Query Studio's editor and results. Dialogs now contain and restore keyboard focus.
- Recorded the implemented visual system in `DESIGN.md`. Verified desktop layouts
  at 1280px and 1440px, light/dark themes and sidebar collapse; production build passes.

### 2026-10-18 — Consolidate dataset information inside Details

- Moved Columns, Versions and Lineage into the existing Details drawer alongside
  an Overview tab for metadata. The data preview now fills the main workspace
  without a separate tab strip and stays mounted while inspecting details.
- Kept arrow-key tab navigation, focus containment and Escape dismissal in the drawer.

### 2026-10-18 — Remove repeated dataset context

- Removed the header's dataset count and duplicate search trigger. Browse datasets
  beside the selector now opens the searchable collection and bulk actions.
- Moved source type, row count and version into Details so the toolbar concentrates
  on dataset selection and actions. The preview footer still states its row limit.
- Verified real data in all four Details tabs, arrow-key navigation, focus return,
  collection search and dataset switching. Desktop checks at 1280px and 1440px and
  the production build pass.

### 2026-10-18 — Clarify Pipeline Studio source selection

- Replaced the ambiguous dataset chip strip with a labelled Source dataset selector
  in the title bar, preserving unsaved-step confirmation when switching. Import
  review continues to identify its staged source separately.
- Removed the main ribbon's Search steps control. Add step and Ctrl/Cmd+K still
  open the command palette; Join and Append remain available under Combine.
