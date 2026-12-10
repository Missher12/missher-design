# Style 2 — Blue-White Structured Bento (Zero Gradient / Zero Glass / Zero Shadow)

Use for: modern light-mode SaaS dashboards, personal health/finance analytics,
ops overview boards, and multi-module management apps where luxury comes purely
from **architectural proportion, large concentric Bento geometry, crisp column
charts, and ultra-clean blue-white color clarity**.

## Hard Constraints (Do Not Violate)

- **ZERO gradients** (`linear-gradient` / `radial-gradient` forbidden on
  surfaces and cards).
- **ZERO backdrop blur / glass effects** (`backdrop-filter` forbidden).
- **ZERO drop shadows / 3D elevation** (separation is achieved cleanly through
  canvas-to-card contrast `#EAF1FC` -> `#FFFFFF` -> `#F3F7FE` and hairline
  `#E3EAF7`).

## Exact Token Blueprint

```css
:root {
  /* 1. Finite Size Tiers — ONLY these 4 slots for icons, avatars, controls */
  --size-16: 16px;
  --size-24: 24px;
  --size-32: 32px;
  --size-40: 40px;

  /* 2. Strict 4 / 8px Spacing Scale */
  --space-4: 4px;
  --space-8: 8px;
  --space-16: 16px;
  --space-24: 24px;
  --space-32: 32px;
  --space-40: 40px;

  /* 3. Three-Level Concentric Radii: inner = max(0, outer - padding) */
  --radius-card: 40px;                                                   /* L1 Bento Card / Modal */
  --pad-card: var(--space-24);                                           /* 24px */
  --radius-inner: max(0px, calc(var(--radius-card) - var(--pad-card)));  /* L2 = 16px */
  --pad-inner: var(--space-8);                                           /* 8px */
  --radius-item: max(0px, calc(var(--radius-inner) - var(--pad-inner))); /* L3 = 8px */

  --radius-nav: 32px;                                                    /* Floating Top Nav */
  --pad-nav: var(--space-8);                                             /* 8px */
  --radius-nav-item: max(0px, calc(var(--radius-nav) - var(--pad-nav))); /* = 24px */

  --pad-seg: var(--space-4);                                             /* 4px */
  --radius-seg-item: max(0px, calc(var(--radius-inner) - var(--pad-seg))); /* = 12px */

  /* 4. Pure Flat Blue-White Palette */
  --bg: #EAF1FC;          /* Cool sky-wash page canvas */
  --surface: #FFFFFF;     /* Primary L1 Bento cards & top nav */
  --surface-2: #F3F7FE;   /* Recessed L2 sub-wells, inputs, ghost buttons */
  --line: #E3EAF7;        /* Crisp subtle dividers */

  --blue: #2F6BFF;        /* Primary active / CTA / highlight bar */
  --blue-hover: #1F58E8;
  --blue-mid: #93B4FB;    /* Secondary chart bars */
  --blue-soft: #C9DAFF;   /* Tertiary bars / avatars */
  --blue-tint: #E3ECFF;   /* Active tab / badge fill */

  --ink: #0E1A33;         /* Primary deep navy ink */
  --ink-2: #51607F;       /* Secondary text */
  --ink-3: #8190AD;       /* Muted metadata / chart axis labels */

  --ok: #0F8A4A;   --ok-bg: #E1F5E9;
  --warn: #A8620A; --warn-bg: #FFF0D3;
  --bad: #D6343B;  --bad-bg: #FDE6E7;

  --font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "PingFang SC", "Microsoft YaHei", sans-serif;
}
```

## Layout & Data-Vis Patterns

- **Top Navigation Bar**: Sticky floating white capsule (`border-radius: 32px`,
  `padding: 8px`, max-width `1440px`) holding `40px` brand icon badge, `40px`
  pill tabs (`radius: 24px`, active fill `--blue-tint` + `--blue` text), and
  `40px` utility icon buttons / circular avatar.
- **12-Column Bento Grid**: `grid-template-columns: repeat(12, 1fr); gap: 16px;`
  with generous `40px`-radius cards (`padding: 24px`) — mix `span-3` / `span-4`
  KPI cards with `span-8` primary column-chart cards and `span-4` breakdown /
  activity cards so the grid has clear visual hierarchy (never 6 identical tiny
  boxes).
- **Signature Column/Bar Visuals**: Favor crisp, generously rounded vertical
  column charts (`border-radius: 8px` or `12px`), stacked progress pills, and
  clean segmented pill controls (`32px` height inside `4px` track) over cluttered
  multi-colored pie charts. Highlight the peak or active column in `--blue` and
  inactive columns in `--blue-soft` / `--surface-2`.
- **Responsive Collapse**: Below `1024px` fold 12-col spans cleanly to 6 or 12
  columns; at `390px` adjust `--radius-card` to `28px` / `--pad-card` to `16px`
  (keeping `28 - 16 = 12px` concentric math intact!).
