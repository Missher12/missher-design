# Style 3 — Apple Structural iOS (Pure Flat Pixel-Order Admin & Workspace)

Use for: Apple-clean admin consoles, configuration/settings dashboards,
operations tools, and multi-view productivity apps where calm clarity, iOS
grouped cards, tactile native controls, and strict geometric precision matter
more than decorative effects.

## Hard Constraints (Do Not Violate)

- **ZERO gradients, ZERO backdrop-filter glass, ZERO 3D drop shadows.**
- **Sizes strictly locked to `{16, 24, 32, 40}px`**:
  - `16px`: Every stroke SVG icon across the entire app (uniform `1.75px` stroke).
  - `24px`: Status pills, compact icon wells, switch knob diameter, heatmap cells.
  - `32px`: Brand logo mark, avatar containers, toolbar icon buttons, corner action
    buttons, compact controls.
  - `40px`: Segmented navigation rail, card header icon containers, primary
    buttons, text inputs, sidebar settings rows.
- **Spacing strictly `4px / 8px` multiples** (`4, 8, 12, 16, 20, 24, 32`).
- **Shared Left Alignment Line + First-Line Icon Centering**:
  - Page title, subtitle, and every row's left card edge share one vertical line.
  - Any row with an icon/dot beside wrapping text MUST use:
    ```css
    .list-row { display: flex; align-items: flex-start; gap: var(--sp-12); }
    .list-row-icon {
      flex: none;
      height: var(--lh-body); /* exact 20px first-line height */
      display: inline-flex;
      align-items: center;
    }
    ```

## Exact Token Blueprint

```css
:root {
  --sz-16: 16px; --sz-24: 24px; --sz-32: 32px; --sz-40: 40px;
  --sp-4: 4px; --sp-8: 8px; --sp-12: 12px; --sp-16: 16px; --sp-20: 20px; --sp-24: 24px; --sp-32: 32px;

  /* Concentric Radii: inner = max(0, outer - padding) */
  --r-card: 24px;  --pad-card: var(--sp-16);
  --r-card-inner: max(0px, calc(var(--r-card) - var(--pad-card)));     /* 24 - 16 = 8px */

  --r-panel: 20px; --pad-panel-tight: var(--sp-8);
  --r-panel-inner: max(0px, calc(var(--r-panel) - var(--pad-panel-tight))); /* 20 - 8 = 12px */

  --r-seg: 12px;   --pad-seg: var(--sp-4);
  --r-seg-thumb: max(0px, calc(var(--r-seg) - var(--pad-seg)));        /* 12 - 4 = 8px */

  --r-switch: 16px; --pad-switch: var(--sp-4);                         /* 32px tall switch track */
  --r-switch-thumb: max(0px, calc(var(--r-switch) - var(--pad-switch))); /* 16 - 4 = 12px (=24px knob) */

  --r-dock: 28px;  --pad-dock: var(--sp-4);                            /* 56px mobile dock */
  --r-dock-item: max(0px, calc(var(--r-dock) - var(--pad-dock)));      /* 28 - 4 = 24px */

  --r-ctrl: 12px;  --r-pill: 9999px;

  /* Pure Apple iOS Light Palette */
  --bg-canvas: #F2F2F7;
  --bg-surface: #FFFFFF;
  --bg-inset: #F2F2F7;
  --bg-fill: #E5E5EA;
  --bg-fill-subtle: #EFEFF4;

  --border-hairline: #E5E5EA;
  --border-control: #D1D1D6;

  --ink-1: #1C1C1E;
  --ink-2: #636366;
  --ink-3: #8E8E93;

  --ios-blue: #007AFF;      --ios-blue-hover: #0066D6; --ios-blue-tint: #EAF3FF;
  --ios-green: #34C759;     --ios-green-tint: #EAF8EE; --ios-green-ink: #1E7E34;
  --ios-orange: #FF9500;    --ios-orange-tint: #FFF3E0; --ios-orange-ink: #9E5600;
  --ios-red: #FF3B30;       --ios-red-tint: #FFECEB;   --ios-red-ink: #C62828;

  --font-ios: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Helvetica Neue", sans-serif;
  --lh-title: 24px; --lh-body: 20px; --lh-caption: 16px;

  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-press: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-switch: cubic-bezier(0.22, 1.12, 0.36, 1);
}
```

## Signature Native iOS Micro-Interactions

1. **Spring Sliding Segmented Nav**: Solid `#E5E5EA` rail (`height: 40px`,
   `padding: 4px`, `radius: 12px`) with an absolutely positioned white thumb
   (`#FFFFFF`, `radius: 8px`) animated via `transform: translateX(...)` over
   `280ms var(--ease-spring)`.
2. **Stretchable iOS Switch (`52×32` track, `24px` knob)**: On `:active`, knob
   elastically widens from `24px` to `28px`, snapping back on release with
   `var(--ease-switch)`.
3. **Grouped Settings Cards**: Left narrow category rail (`20px` radius, `8px`
   padding, active row `12px` radius in `--ios-blue-tint`) + right stacked white
   `24px`-radius cards separated by `1px solid #E5E5EA` inset hairlines.
4. **Tactile Press & Flat Action Sheet**: Primary buttons and tappable rows press
   gently (`transform: scale(0.97)` over `140ms var(--ease-press)`); mobile/quick
   pickers slide up as a crisp flat iOS sheet with a `36×4px` drag handle and a
   plain dimmed scrim (no blur).
