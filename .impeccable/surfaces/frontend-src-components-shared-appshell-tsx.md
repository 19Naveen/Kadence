---
version: 1
slug: "frontend-src-components-shared-appshell-tsx"
primary_target: "frontend/src/components/shared/AppShell.tsx"
related_targets: ["frontend/src/features/data-import/DataImportPage.tsx","frontend/src/features/home/HomePage.tsx"]
---

# Desktop workspace

Mode: Operate. Desktop visual redesign for analysts and pipeline engineers.

## Direction contract

THESIS: The selected data grid leads the screen. Dataset browsing and metadata open on demand rather than taking permanent columns.

OWN-WORLD: White working surfaces, cool neutral dividers, slate navigation and restrained jade actions. Readable compact controls and a deliberate UI type scale. Preserve the existing Kadence logo.

STORY: Choose a dataset, inspect its real rows, then move into transformations or queries. Open Details for its overview, columns, versions or lineage with context intact.

FIRST VIEWPORT: Fluid 212–236px grouped navigation, 56–60px page header and 56–64px dataset toolbar, refined from the measured approved comp. The remaining pane is the table; primary Add data is in the header. User refinements consolidate Columns, Versions and Lineage inside Details alongside Overview, and replace repeated counts/search/context with one Browse datasets action beside the selector. Metadata belongs in Details. No main-workspace tab strip or persistent secondary browser or inspector.

FORM: User-approved revision of candidate 5, Data bench, seed 9bc613c6; approved comp .impeccable/mocks/compact-workspace.png. Retain existing Home, Data, Analyze and Machine learning sidebar groups as the explicit user override.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Finish evidence

Initial desktop review on 2026-10-18: disposition ship, no material fixes.
Verified desktop widths: 1280px, 1440px and the comp's 1586px frame. User explicitly
excluded mobile. The build helper's responsive gate still requires mobile.png and
cannot close for this scope; its remaining mechanical state is not mobile evidence.
See DESIGN.md for the implemented system and the local review directory for captures.

User refinements on 2026-10-18 consolidate inspection tabs inside Details and remove
repeated browsing/count/metadata chrome. Build and desktop checks at 1280px/1440px
pass, including each Details tab, arrow keys, Escape/focus return, search and dataset
switching. Captures: `review/preview-consolidated-1440.png` and
`review/details-consolidated.png`. The existing token system is unchanged.
