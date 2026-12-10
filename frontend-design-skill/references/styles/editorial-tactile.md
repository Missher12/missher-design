# Style 1 — Editorial Tactile (Warm Paper Light + Dark Atmospheric Glass)

Use for: curated showcases, skill kits, portfolios, tactile product decks, and
calm high-craft studio dashboards. If `$editorial-tactile-ui` is installed, you
may also load its full tokens and reference demos directly from
`~/.codex/skills/editorial-tactile-ui/`.

## Non-Negotiable Visual Physics

1. **Canvas & Corner Auras**
   - **Light Paper Mode**: Base `#F2F1EC` (NEVER stark `#FFFFFF` or cold
     `#F9FAFB`). Layer 3 soft corner radial auras (`filter: blur(88px)`):
     - Top-left periwinkle: `rgba(195, 213, 244, 0.72)`
     - Top-right peach: `rgba(244, 206, 198, 0.62)`
     - Bottom-left warm sand: `rgba(238, 229, 196, 0.62)`
   - **Dark Atmospheric Glass Mode**: Base `#090D16`, card surface `#121826`,
     frosted dock `rgba(18, 24, 38, 0.84)`, subtle well `#171F31`, ink `#F3F6FC`
     / `#A2AEC4` / `#6F7C94`, accent `#609BFF`, border `rgba(255,255,255,0.08)`,
     top highlight `inset 0 1px 0 rgba(255,255,255,0.10)`.
2. **Concentric Tactile Shells**
   - Showcase outer card: `border-radius: 30px; padding: 12px;` -> inner preview
     tile: `border-radius: 18px;` (`30 - 12 = 18`).
   - Dashboard outer card: `border-radius: 28px; padding: 12px;` -> inner well:
     `border-radius: 16px;` (`28 - 12 = 16`).
   - Inputs: `14px`; modals: `30px`; pills / bottom dock: `9999px`.
   - Progressive squircle:
     `@supports (corner-shape: squircle) { .tactile-card { corner-shape: squircle; } }`.
3. **Whisper Border + 3-Layer Diffused Shadows (Light Mode)**
   ```css
   --border-subtle: 1px solid rgba(17, 17, 17, 0.055);
   --shadow-card:
     inset 0 1px 0 rgba(255, 255, 255, 0.96),
     0 1px 2px rgba(24, 24, 22, 0.04),
     0 10px 24px -12px rgba(24, 24, 22, 0.08),
     0 28px 56px -24px rgba(24, 24, 22, 0.11);
   ```
   Never replace 3-layer diffused shadows with harsh single-layer drop shadows
   or heavy `#CBD5E1` borders.
4. **Editorial 3-Font Tension**
   - Display serif: `Instrument Serif` (upright dark charcoal `#1C1C1A` on line
     1, italic warm stone `#8F8D86` on line 2, tight `line-height: 0.94`). For
     Chinese display headings, use clean `PingFang SC` / `Noto Serif SC` without
     crushing tracking (never `-0.065em` on CJK).
   - UI sans: `Plus Jakarta Sans`, `"PingFang SC"`, sans-serif.
   - Functional mono: `JetBrains Mono` (`tabular-nums`) for counts, indices,
     timestamps, commands, and metrics only.
5. **Bespoke Pastel + Obsidian Preview Rhythm**
   - Alternate light pastel inner preview tiles (`#DCE5F4`, `#E8E6F5`,
     `#E1ECE6`, `#EFEAE0`) with deep obsidian contrast tiles (`#0D1220`,
     `#13151B`).
   - Keep 90% of the page neutral (`#F2F1EC`, `#FFFFFF`, `#1C1C1A`, `#8F8D86`,
     `#111111`), reserving cobalt `#2B6CE4` for ~3% highlight accents.
6. **Choreography**
   - Asymmetric Dual-Stage Deck (`1.16fr / 0.84fr`) + `Deck | Bento` toggle +
     frosted bottom pill dock (`backdrop-filter: blur(20px)`) with a sliding
     black active indicator (`#111111` light / `#F3F6FC` dark) driven by
     `cubic-bezier(0.22, 1, 0.36, 1)`.
   - Never let the fixed bottom dock obscure card text or actions (reserve ample
     bottom padding `>= 104px` on `<main>`).

## Canonical Navigation & Card Layout Masters

Match the user's preferred navigation ergonomics by reading the exact master
HTML before coding:

- **Full 4-Page Suite (Dashboard + Cards + Settings + Auth)**:
  `/Users/missher/Documents/GeminiDesign/masters/01-editorial-tactile-suite/`
- **100% Full-Width Floating Top Nav + Cards**:
  `/Users/missher/Documents/GeminiDesign/masters/11-tactile-top-nav.html`
- **Floating Left Collapsible Sidebar (`248px -> 80px`) + Cards**:
  `/Users/missher/Documents/GeminiDesign/masters/12-tactile-left-sidebar.html`
- **Floating Right Nav & Live Card Inspector (`276px`) + Cards**:
  `/Users/missher/Documents/GeminiDesign/masters/13-tactile-right-sidebar.html`
- **Centered 80% Width Floating Topbar (`10%` side aura) + Asymmetric Cards**:
  `/Users/missher/Documents/GeminiDesign/masters/14-tactile-top-80.html`
- **Compact Hover-Expand Dynamic Island Topbar (`0fr -> 1fr` zero-shift) + Cards**:
  `/Users/missher/Documents/GeminiDesign/masters/15-tactile-top-hover-expand.html`
