# Dark Optical Refractive Liquid Glass (`暗调光学折射液态玻璃`)

Reference Master: `/Users/missher/Documents/GeminiDesign/masters/24-dark-optical-liquid-glass.html`

## Visual Philosophy
A restrained, dark-tinted optical Liquid Glass floating panel that achieves true curved-edge wallpaper refraction without pale gray haze or unreadable low-contrast text:
- **Outer Window Shell**: Continuous squircle (`24–28px`, NEVER custom pointed popover arrows/paths) with true optical clear glass underneath + a 24-step smoothstep charcoal-to-clear vertical feather gradient on top so headers remain razor-sharp while the lower third reveals crisp bent wallpaper highlights.
- **Inner Cards**: Translucent dark fill (`rgba(15,16,22,0.56)` / `Color(white: 0.06, opacity: 0.56)`) + `0.5px` top-edge specular hairline (`rgba(255,255,255,0.14)` → `0.04`). NEVER stack heavy refractive glass inside refractive glass.
- **Top Controls / Capsules**: Separated dark tint + clear glass capsule (`Capsule()` / `Circle()`), 26–28px height, crisp white iconography (`88–94%` opacity).
- **Charts / Bars / Heatmaps**: Pure vector/solid crisp shapes with zero glass or drop shadows; all numeric readouts enforce `tabular-nums` / `.monospacedDigit()`.

## Native macOS 26+ SwiftUI Recipe (for Apps like MacHelper)
1. **Use Analytical Continuous Squircle Only**:
   - `let bodyShape = RoundedRectangle(cornerRadius: 24, style: .continuous)` (avoid custom `Path` arrows that cause WindowServer SDF rasterization artifacts and specular pinpoints).
2. **Use `.glassEffect(.clear)` + Separated Dark Feathering (NEVER `.regular.tint(.black)`)**:
   - Base layer: `Color.clear.glassEffect(.clear, in: bodyShape)` (on `< macOS 26`, fall back to `.regularMaterial`; on `reduceTransparency`, fall back to `Color(white: 0.11)` + `0.5pt` border).
   - Overlay dark feathering: 24-step smoothstep vertical `LinearGradient` from deep charcoal top (`opacity: 0.85–0.92`) down to clear dark floor (`floorOpacity: 0.20–0.32`), clipped to `bodyShape`.
   - Separate dark control tinting: place `outline.fill(Color.black.opacity(0.28))` in `.background` BEFORE `.glassEffect(.clear, in: outline)` to prevent opaque gray compositing on macOS 26/27.
3. **Explicit Foreground Brightness for Nonactivating `NSPanel`**:
   - Lock `.foregroundStyle(.white.opacity(0.90))` so text never dims when the floating panel loses key focus.

## Web CSS/SVG Implementation Recipe
- Backdrop: `backdrop-filter: blur(22px) saturate(185%) brightness(1.06);`
- Edge Optical Caustics: subtle `mix-blend-mode: screen` bottom/side radial rim highlights + continuous `inset 0 1px 0 rgba(255,255,255,0.28)` & `inset 0 -1.5px 2px rgba(215,225,255,0.26)` rim.
- 24-step smoothstep vertical `linear-gradient(180deg, ...)` separating header legibility from lower-edge optical translucency.
- Mandatory `@media (prefers-reduced-transparency: reduce)` / reduced-transparency toggle fallback to solid dark `#14161D`.
