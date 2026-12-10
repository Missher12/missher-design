# Gemini Design Studio — Unified Component, Motion & Dashboard System (181 Components + 24 Dashboard Blocks)

Complete local component, real-time shader, and Dashboard building-block inventory under `/Users/missher/Documents/GeminiDesign/`:

## 1. Flagship Dashboard Suite & 24 Extracted Blocks
- **Flagship Multi-Layout Dashboard Master**: `/Users/missher/Documents/GeminiDesign/masters/23-flagship-dashboard-suite.html`
  - 4 live navigation shells (`80% Top Pill`, `Left Rail`, `Right Rail`, `Hover-Expand Topbar`) × 4 themes (`Warm Paper`, `Obsidian Glass`, `Blue-White Bento`, `Smoked Telemetry Dark`)
  - 4 full views: Overview Dashboard (KPI Bento + Interactive 7d/30d/90d Chart + Heatmap + Quota Bars + Live Approvals), Searchable/Filterable Data Table with Slide-over Detail Drawer, Grouped Settings + API Key Vault, Team & Role Matrix.
- **24 Extracted Dashboard Building Blocks**: `/Users/missher/Documents/GeminiDesign/data/dashboard-blocks.js`
  - Metrics & Analytics (6): KPI Sparkline, Quota Ring, Bento Matrix, Dual Bar Compare, Contrib Heatmap, Cost Pulse Card
  - Tables & Filtering (6): Filter Pill Bar, Tactile Data Table, Bulk Action Dock, Row Detail Drawer, Status/Progress Column, Empty & Skeleton Pack
  - Ops & Collaboration (6): Live Event Timeline, Approval Decision Card, Notification Inbox, Workspace Switcher, `⌘K` Command Palette, Live Log Viewport
  - Settings & Account (6): Grouped Toggle List, API Key Vault, Team Role Matrix, Plan Tier Cards, Security Auth Card, Floating Status Pill

## 2. Unified Native Component & Motion System (181 Components across 6 Collections)
Indexed in `/Users/missher/Documents/GeminiDesign/data/components-catalog.js` with 5 interactive local playgrounds under `/Users/missher/Documents/GeminiDesign/components/`:

1. **实时动效与光影 (`sys-motion` · 28 items)**
   - Playable Lab: `/Users/missher/Documents/GeminiDesign/components/c4-libraries-dev.html` (12 real Canvas 2D / SVG Filter / CSS conic shaders) & `c1-oiloil-ui.html` (16 card choreographies & paper transitions).
   - Official MIT npm packages for React shader parity (use directly in React projects; use `c4-libraries-dev.html` Canvas/SVG source in vanilla HTML — NEVER ship static placeholders):
     - `border-beam`, `thinking-orbs`, `liquid-gooey`, `voice-glow`, `voice-ring`, `distortion-waves`, `bot-avatars`, `metal-fx`, `img-fx three`, optional skill `npx skills add Jakubantalik/Libraries.dev`.
2. **AI 智能体与对话 (`sys-ai` · 26 items)** — 18 core agent/chat/reasoning/approval/tool components + 8 workbench extensions (`Context Meter`, `Generate`, `ASCII Wake`, `Multi-Model Arena`, `Tool Execution Tree`, `Voice Waveform Input`, `Agent Replay Scrubber`, `Streaming AI Reply`).
3. **数据图表与监控 (`sys-charts` · 24 items)** — 10 core charts + 8 smoked-dark telemetry/quota widgets (`c5-quotaview-kit.html`) + 6 analytics cards (`Conversion Funnel`, `Metric Delta Ribbon`, `Live Throughput Stream`, `Anomaly Alert Pulse`, `Rolling Counter`, `Asset Swap`).
4. **业务数据与卡片 (`sys-data` · 34 items)** — 18 structured data display components (`c3-heroui-pro.html`) + 10 media/gallery cards (`c2-bencho-kit.html`) + 6 business/commercial cards (`Pricing Tier Highlight`, `Metric Bento Well`, `Changelog Release Card`, `Profile Identity Card`, `Comparison Spec Matrix`, `Testimonial Editorial Card`).
5. **表单与触感控件 (`sys-forms` · 35 items)** — 11 precision form cells + 14 tactile micro-interaction controls + 10 workflow & advanced inputs (`Date Range Picker`, `Slash Command Menu`, `API Key Masked Input`, `Dual Range Slider`, `Tag Filter Combobox`, etc.).
6. **导航与协作框架 (`sys-nav` · 34 items)** — 13 app layouts & navigation shells (including `Top 80% Floating Pill Nav`, `Hover-Expand Dynamic Topbar`, `Collapsible Icon Rail`, `Right Assistant Split Shell`, `Breadcrumb Trail`) + 21 live collaboration & physics feedback controls.
