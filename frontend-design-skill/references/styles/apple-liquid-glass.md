# Style 4 — Apple Liquid Glass (Luminous Pastel Aura + Specular Rim)

Use for: modern Apple-inspired translucent dashboards, consumer workspaces,
creative tools, and showcase portals where depth comes from **refractive glass
surfaces floating over a soft atmospheric pastel aura** while preserving
razor-sharp ink readability.

## Exact Token Blueprint

```css
:root {
  --font-ui: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "PingFang SC", "Microsoft YaHei", sans-serif;

  /* Soft luminous atmospheric canvas — NEVER a harsh neon gradient */
  --canvas: #E5EBF4;
  --aura:
    radial-gradient(48% 46% at 10% 8%, rgba(176, 206, 255, 0.56), rgba(210, 226, 252, 0.22) 52%, transparent 80%),
    radial-gradient(46% 44% at 88% 10%, rgba(254, 232, 194, 0.48), rgba(238, 234, 248, 0.18) 54%, transparent 78%),
    radial-gradient(50% 50% at 82% 88%, rgba(186, 204, 252, 0.52), transparent 78%),
    radial-gradient(44% 46% at 16% 86%, rgba(186, 230, 245, 0.42), transparent 76%),
    linear-gradient(145deg, #E4EAF4, #EEF2F9 50%, #E2E8F3);

  /* Multi-stop translucent glass fills */
  --s-nav: linear-gradient(180deg, rgba(255, 255, 255, 0.68), rgba(246, 249, 255, 0.52));
  --s-card: linear-gradient(156deg, rgba(255, 255, 255, 0.76), rgba(255, 255, 255, 0.48) 54%, rgba(248, 251, 255, 0.68));
  --s-sub: linear-gradient(155deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.66));
  --s-input: linear-gradient(180deg, rgba(255, 255, 255, 0.76), rgba(255, 255, 255, 0.52));
  --pill: linear-gradient(160deg, rgba(255, 255, 255, 0.86), rgba(255, 255, 255, 0.56));
  --pill-active: linear-gradient(155deg, rgba(226, 239, 255, 0.90), rgba(198, 221, 255, 0.64));

  /* High-contrast crisp ink so text NEVER washes out on glass */
  --ink: #141824;
  --ink2: #545E72;
  --ink3: #838DA1;

  --blue: #3274F6;
  --blue-cta: linear-gradient(180deg, #4B8BFF, #2A6DF4);
  --amber: linear-gradient(145deg, rgba(253, 226, 108, 0.90), rgba(248, 210, 74, 0.84));
  --amber-ink: #523B04;

  /* Generous concentric glass curvature */
  --r-card: 26px;
  --r-sub: 19px;
  --r-field: 15px;
  --r-pill: 9999px;

  --ease: cubic-bezier(0.16, 1, 0.3, 1);

  /* Specular top/left glass bevel + soft atmospheric shadow */
  --sh-card:
    0 18px 40px -20px rgba(42, 62, 112, 0.16),
    0 4px 14px -6px rgba(15, 23, 42, 0.05),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.96),
    inset 1px 0 0 rgba(255, 255, 255, 0.72),
    inset 0 -1px 0 rgba(50, 116, 246, 0.07);
  --sh-pill-active:
    inset 0 1.5px 1px rgba(255, 255, 255, 0.96),
    inset 0 -1px 2px rgba(50, 116, 246, 0.14),
    0 6px 16px -6px rgba(50, 116, 246, 0.28),
    0 0 0 1px rgba(59, 130, 246, 0.28);
}
```

## Specular Edge Technique (What Makes It Look Real, Not Cheap Blur)

Every primary glass card pairs `backdrop-filter: blur(24px) saturate(185%)` with
a `::before` masked prismatic rim:

```css
.glass-card {
  position: relative;
  border-radius: var(--r-card);
  background: var(--s-card);
  backdrop-filter: blur(24px) saturate(185%);
  -webkit-backdrop-filter: blur(24px) saturate(185%);
  border: 1px solid rgba(255, 255, 255, 0.86);
  box-shadow: var(--sh-card);
}
.glass-card::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  background: linear-gradient(
    140deg,
    rgba(255, 255, 255, 0.98),
    rgba(255, 255, 255, 0.42) 38%,
    rgba(124, 158, 248, 0.22) 74%,
    rgba(255, 255, 255, 0.78)
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}
```

## Guardrails

- Keep inner `.sub-card` surfaces slightly more opaque (`0.88 -> 0.66`) so dense
  tables, inputs, and metrics remain effortless to scan.
- Use at most **one** warm highlight tile (`--amber`) per screen to anchor focal
  priority; keep the rest luminous frost + cobalt CTA.
- Never place bright neon/rainbow photos behind glass that break WCAG text
  contrast.
