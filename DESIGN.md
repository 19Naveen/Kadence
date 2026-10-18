---
name: Kadence
description: A compact desktop workspace for working with real data.
colors:
  bg: hsl(216 24% 97%)
  surface: hsl(0 0% 100%)
  surface-2: hsl(216 24% 96%)
  surface-3: hsl(215 22% 92%)
  border: hsl(215 18% 85%)
  border-subtle: hsl(215 22% 92%)
  border-control: hsl(215 12% 54%)
  text: hsl(213 29% 17%)
  text-secondary: hsl(214 16% 35%)
  text-tertiary: hsl(214 11% 43%)
  nav-bg: hsl(211 27% 22%)
  nav-surface: hsl(211 24% 27%)
  nav-hover: hsl(211 22% 31%)
  nav-text: hsl(210 30% 96%)
  nav-muted: hsl(211 20% 74%)
  nav-border: hsl(211 17% 37%)
  nav-active: hsl(168 30% 29%)
  primary: hsl(168 85% 21%)
  primary-light: hsl(168 85% 17%)
  primary-muted: hsl(168 55% 94%)
  primary-fg: hsl(0 0% 100%)
  signal: hsl(22 88% 40%)
  signal-muted: hsl(28 95% 94%)
  success: hsl(148 60% 29%)
  success-muted: hsl(145 45% 93%)
  warning: hsl(38 95% 32%)
  warning-muted: hsl(42 92% 92%)
  danger: hsl(354 70% 46%)
  danger-muted: hsl(354 80% 96%)
  info: hsl(205 80% 38%)
  info-muted: hsl(205 85% 95%)
  dark-bg: hsl(195 24% 7%)
  dark-surface: hsl(195 20% 10%)
  dark-surface-2: hsl(195 18% 12%)
  dark-surface-3: hsl(194 15% 17%)
  dark-border: hsl(194 13% 20%)
  dark-border-subtle: hsl(195 15% 14%)
  dark-border-control: hsl(205 12% 47%)
  dark-text: hsl(180 12% 93%)
  dark-text-secondary: hsl(185 8% 68%)
  dark-text-tertiary: hsl(186 6% 56%)
  dark-primary: hsl(168 62% 48%)
  dark-primary-light: hsl(168 62% 56%)
  dark-primary-muted: hsl(172 40% 16%)
  dark-primary-fg: hsl(195 30% 8%)
  dark-signal: hsl(26 92% 62%)
  dark-signal-muted: hsl(24 40% 15%)
  dark-success-muted: hsl(150 30% 14%)
  dark-warning-muted: hsl(38 40% 15%)
  dark-danger-muted: hsl(354 35% 17%)
  dark-info-muted: hsl(205 40% 17%)
  logo-jade: '#0D8273'
  logo-beat: '#FFA45C'
typography:
  title:
    fontFamily: '"Noto Sans HK", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 25px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.025em
  headline:
    fontFamily: '"Noto Sans HK", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 2rem
    letterSpacing: -0.01em
  section:
    fontFamily: '"Noto Sans HK", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.025em
  body:
    fontFamily: '"Noto Sans HK", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  control:
    fontFamily: '"Noto Sans HK", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.5
  data:
    fontFamily: '"IBM Plex Mono", ui-monospace, Menlo, monospace'
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: '"Noto Sans HK", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1rem
  badge:
    fontFamily: '"Noto Sans HK", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1rem
rounded:
  sm: 0.25rem
  md: 0.375rem
  lg: 0.5rem
spacing:
  '1': 0.25rem
  1-5: 0.375rem
  '2': 0.5rem
  2-5: 0.625rem
  '3': 0.75rem
  '4': 1rem
  '5': 1.25rem
  '6': 1.5rem
  '8': 2rem
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.primary-fg}'
    typography: '{typography.control}'
    rounded: '{rounded.md}'
    padding: 0 0.75rem
    height: 2rem
  button-primary-hover:
    backgroundColor: '{colors.primary-light}'
  button-secondary:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    typography: '{typography.control}'
    rounded: '{rounded.md}'
    padding: 0 0.75rem
    height: 2rem
  button-secondary-hover:
    backgroundColor: '{colors.surface-2}'
  button-ghost:
    textColor: '{colors.text-secondary}'
    typography: '{typography.control}'
    rounded: '{rounded.md}'
    padding: 0 0.75rem
    height: 2rem
  button-ghost-hover:
    backgroundColor: '{colors.surface-2}'
    textColor: '{colors.text}'
  button-danger:
    backgroundColor: '{colors.danger}'
    textColor: '#fff'
    typography: '{typography.control}'
    rounded: '{rounded.md}'
    padding: 0 0.75rem
    height: 2rem
  input:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    rounded: '{rounded.md}'
    padding: 0 0.625rem
    height: 2rem
    width: 100%
  card:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.lg}'
    padding: 1.25rem
  badge-latest:
    backgroundColor: '{colors.surface-2}'
    textColor: '{colors.text-secondary}'
    typography: '{typography.badge}'
    rounded: '{rounded.sm}'
    padding: 1px 0.375rem
  nav-item:
    textColor: '{colors.nav-text}'
    rounded: '{rounded.md}'
    padding: 0 0.5rem
    height: 2rem
  nav-item-active:
    backgroundColor: '{colors.nav-active}'
    textColor: '{colors.nav-text}'
  dataset-tab:
    textColor: '{colors.text-secondary}'
    typography: '{typography.control}'
    height: 2.5rem
  dataset-tab-active:
    textColor: '{colors.text}'
---

# Design System: Kadence

## Overview

**Creative North Star: "The Compact Data Workspace"**

Kadence uses white working surfaces, cool neutral structure, slate navigation and restrained deep jade actions. The approved compact workspace serves analysts and pipeline engineers who need to read data, inspect context and keep working without decorative interruption.

The existing Kadence name and logo remain binding. Density comes from compact controls, clear type roles and fine separators; working data and results carry the visual weight. Each route retains the composition its task requires.

**Key Characteristics:**

- Working data and results have visual priority.
- Slate navigation remains distinct from the active workspace theme.
- Noto Sans HK handles interface text; IBM Plex Mono handles data and code.
- Borders and tonal surfaces provide structure; overlays receive soft elevation.

## Colors

The palette pairs cool working surfaces with a steady slate frame and a restrained jade action color. The frontmatter preserves the source HSL notation; `frontend/src/styles/tokens.css` is the implementation authority.

### Primary

- **Deep jade** (`primary`): primary actions, focused controls and selected workspace context. `primary-light` is the existing hover token; its name does not imply a lighter light-theme value.
- **Jade wash** (`primary-muted`): selected filters and quiet contextual notices. Pair actions with `primary-fg` in both themes.
- **Fixed logo jade and warm beat** (`logo-jade`, `logo-beat`): preserve the existing SVG mark unchanged; these are brand colors rather than action substitutes.

### Neutral

- **Cool canvas** (`bg`), **working white** (`surface`), **cool inset** (`surface-2`) and **strong inset** (`surface-3`): distinguish the surrounding canvas, active content and nested controls.
- **Ink** (`text`), **supporting ink** (`text-secondary`) and **muted ink** (`text-tertiary`): primary content, explanations and metadata.
- **Dividers** (`border`, `border-subtle`) organize panes and rows. **Control stroke** (`border-control`) gives inputs a stronger boundary.
- **Slate frame** (`nav-bg`, `nav-surface`, `nav-hover`, `nav-text`, `nav-muted`, `nav-border`, `nav-active`): the navigation palette is scoped independently of the workspace theme. Active links use muted jade with light text.

Signal and status colors are semantic annotations, not additional decorative accents. Each has a muted background counterpart; success, warning, danger and info remain distinct.

**The Signal Rule.** Use the warm signal color for changed data, new columns and preview consequences; use jade for actions and selection.

The `dark-` frontmatter entries are the exact overrides applied by `[data-theme='dark']`: remove that prefix to identify the replaced token. All unlisted tokens inherit their light-root values, including navigation and success/warning/danger/info foregrounds. Dark mode uses deep cool surfaces and bright jade with an ink foreground. Do not manufacture additional dark variants.

## Typography

**Interface font:** Noto Sans HK, with system sans fallbacks.
**Data and code font:** IBM Plex Mono, with monospace fallbacks.

The interface face keeps controls and labels readable at working density; the mono face distinguishes technical content and comparable values. Both font families are loaded in `frontend/index.html`.

### Hierarchy

- **Title:** workbench page headings; bold with a compact single-line rhythm.
- **Headline:** headings inside padded pages, including Home; bold at the established page size.
- **Section:** section and dialog headings; semibold without ornamental labels.
- **Body:** the global default for prose. Most compact instructions and controls use the smaller control size.
- **Control:** medium-weight button text. Ordinary compact prose uses the same size at regular weight.
- **Data:** table values and result data. SQL uses the mono face at the interface control size with a comfortable code line height.
- **Label / badge:** short metadata, table headings and version annotations. Navigation items use the observed intermediate interface size (13.5px).

The exact role values are normative in the frontmatter. `tabular-nums` is used for row indices, counts and comparable numbers; it does not replace appropriate numeric alignment.

**The Two Text Roles Rule.** Use the sans face for navigation, instructions and column headings; use the mono face for row values, SQL and technical expressions.

## Layout

The shell occupies the viewport and assigns overflow to the working pane. Desktop navigation uses the implemented width clamp (212px–236px, preferred 14.75vw) and can collapse to a narrow rail (52px). Workbench headers use a compact horizontal action row (56px high, 16px side padding). Padded routes instead use the existing centered container (1200px maximum) and desktop gutters (32px).

Spacing is based on the observed quarter-rem scale, with half steps for dense controls. Use small gaps within a control group and larger gaps between separate jobs. Tables keep sticky headers, readable row separators and local scrolling; technical content can scroll horizontally rather than forcing the whole shell wider.

Data sources has its own header and toolbar clamps, expanded controls and dataset tabs. Dataset browsing and metadata open in drawers on that route. These measurements and that composition belong to its surface brief, not to every page. Pipeline Studio, Query Studio and Models retain their own task-specific context panes; Home pairs a recent-data table with a narrow tools area.

The reviewed redesign targets desktop. Existing breakpoint behavior is retained: the sidebar becomes persistent at `lg` (64rem), and smaller layouts use the existing navigation overlay. No mobile visual redesign is established here.

## Elevation & Depth

Structure comes primarily from cool tonal layers and fine borders. Working tables and panes remain flat. Menus and floating panels use the medium or large soft shadow; small selection surfaces and the query composer can use the smallest shadow. Exact shadow and transition values are carried in the sidecar.

**The Flat Workspace Rule.** Keep working panes flat and separated by borders or tone. Reserve larger shadows for menus and dialogs.

Motion is limited to short color transitions and brief overlay entrances. Focus is a visible jade outline or input ring. The existing reduced-motion media query removes animations and transition durations, leaving the state change static.

## Shapes

Use gently squared controls with the medium radius, small version badges with the small radius, and cards or centered dialogs with the large radius. These are the reused radius values in the frontmatter. Preserve the logo's existing silhouette. Side dialogs fill the height and attach to the right edge rather than adopting a floating card shape. One-pixel borders provide most containment; rounded containers should not create unnecessary nested boxes around every section.

## Components

### Buttons

Compact, direct and clearly ranked. The primary variant pairs jade with its semantic foreground; secondary buttons use a surface and divider stroke; ghost buttons use supporting text and a tonal hover. Danger is reserved for destructive actions. Standard buttons share a compact height and medium radius; the small variant reduces height (28px), horizontal padding (8px) and text (12.5px). Source-specific larger controls are scoped to Data sources.

Buttons have short color transitions, a visible keyboard outline and disabled opacity. Icon buttons use the same standard square size and require an accessible label. Avoid introducing a separate component style for a one-off action.

### Cards / Containers

The shared card is a working surface with a border, large radius and established padding. Lists, grids and route panes may use direct dividers instead of cards. The optional card hover changes the border color; it does not lift or translate the content.

### Inputs / Fields

Fields use a working surface, a stronger control stroke, compact horizontal padding and the medium radius. Focus changes the border to jade and adds a quiet ring; disabled controls lower opacity. Place visible labels above fields and hints or error text nearby. Use inline semantic danger text for errors rather than inventing an undocumented error-fill variant.

### Badges

Short, quiet annotations with the small radius, compact padding and the badge type role. The observed latest-version badge uses the cool inset background and supporting ink. These badges are descriptive; their styling does not imply a button.

### Navigation

Preserve the existing Home, Data, Analyze and Machine learning groups and fixed Kadence mark. Navigation has its own slate color scope in both themes, compact rows, consistent line icons and a muted jade active background. The collapse control and keyboard shortcut retain a narrow icon rail with accessible names. Workspace and account menus receive overlay elevation.

### Tabs and data tables

Dataset tabs use medium-weight interface text, a fine active jade underline, and accessible selected/focus states. The table uses interface text in column headers and mono text in values, sticky header surfaces, thin row and column separators, and right-aligned numerical values. Row hover is a quiet cool tint. Preserve a visible footer describing the preview scope rather than implying all rows are loaded.

### Dialogs

Centered dialogs use a bounded width and rounded floating surface; side dialogs are attached full-height panels. Headers, scrollable bodies and optional action footers use consistent separators. Keep the implemented focus trap, focus return, inert background, Escape dismissal and accessible title. The translucent backdrop separates overlay work without introducing blur.

## Do's and Don'ts

### Do:

- **Do** retain the existing Kadence logo and the Home, Data, Analyze and Machine learning navigation groups.
- **Do** use semantic CSS colors so light and dark themes retain their intended foreground pairings.
- **Do** align numbers consistently and use tabular numerals for comparable values.
- **Do** keep controls compact, focus visible and disabled states legible.
- **Do** keep route-specific pane arrangements in the surface brief; adapt composition to the task.
- **Do** communicate loading, error, draft and sample states with readable text.

### Don't:

- **Don't** recolor the fixed logo to match the current action token.
- **Don't** apply white text to the bright dark-theme jade action; use primary-fg.
- **Don't** enlarge navigation or supporting controls at the expense of working data.
- **Don't** treat the Data sources drawer layout as a ban on contextual panes in other routes.
- **Don't** use motion as the only indication of a state change; reduced motion uses static changes.
