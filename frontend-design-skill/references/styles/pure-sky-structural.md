# Pure Sky-White Structural System (Masters 50–52)

本规范对应 `/Users/missher/Documents/GeminiDesign/masters/` 中的 **50、51、52** 三套晴白纯结构看板母版，以及同系工作室主页风格。适合追求极度耐看、零视觉噪音、高阅读密度的现代中后台与控制台。

- **50 号**：`50-pure-sky-nav90-suite.html`（90% 真圆悬浮顶栏 A/C/D 三变体自由切换）
- **51 号**：`51-pure-sky-horizontal.html`（100% 横向通栏吸顶极简看板）
- **52 号**：`52-pure-sky-vertical.html`（232px 固定淡天蓝左侧竖栏 + 手机端抽屉）

---

## 1. 铁律：四零纯结构主义

- **零灰感**：页面底幕必须是纯粹的 `#FFFFFF`，卡片采用极净淡天蓝 `#F0F7FF`（严禁发脏的冷灰 `#F3F4F6` 或灰泥边框）。
- **零渐变**：禁止背景氛围雾、卡片线性渐变、彩色炫光。
- **零毛玻璃**：不使用 `backdrop-filter: blur()`，边界完全依赖清澈的色阶差与 `1px` 细线（`#E3EEFC` / `#CEE0FA`）。
- **零 3D 与重阴影**：不堆叠浮夸外投影，主次层级由**白底 / 淡天蓝面 / 单块炭黑锚点卡（`#111827`）**三层阶梯建立。

---

## 2. 精确 Design Tokens

```css
:root {
  color-scheme: light;
  --font-sans: "Source Han Sans SC", "Source Han Sans CN", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", sans-serif;

  /* 离散尺寸档位 */
  --sz-16: 16px;
  --sz-24: 24px;
  --sz-32: 32px;
  --sz-40: 40px;

  /* 4/8px 间距阶梯 */
  --sp-4: 4px; --sp-8: 8px; --sp-12: 12px; --sp-16: 16px;
  --sp-20: 20px; --sp-24: 24px; --sp-32: 32px; --sp-40: 40px;

  /* 数学同心圆角（24 - 16 = 8px） */
  --r-stage: 24px;
  --pad-stage: 16px;
  --r-stage-inner: max(0px, calc(var(--r-stage) - var(--pad-stage))); /* 8px */
  --r-card: 16px;
  --pad-card: 20px;
  --r-icon: 12px;
  --r-ctrl: 8px;
  --r-pill: 9999px;

  /* 晴白与天蓝极净色板 */
  --bg: #FFFFFF;
  --surface: #F0F7FF;
  --surface-hover: #E6F2FF;
  --surface-deep: #DCEBFF;
  --line: #E3EEFC;
  --line-strong: #CEE0FA;

  /* 单块炭黑数据锚点卡 */
  --dark-bg: #111827;
  --dark-row: #1B2436;
  --dark-row-hover: #243046;
  --dark-ink: #FFFFFF;
  --dark-muted: #93A5C0;

  /* 字墨 */
  --ink: #0B1324;
  --ink-body: #1E293B;
  --ink-2: #526480;
}
```

---

## 3. 标志性几何规则

1. **90% 内部内容光学对齐（0px 误差参考线）**：
   - 当外框为淡蓝圆角卡片（`padding: 20px`）时，通过让淡蓝背景适度负边距外扩或统一对齐轨道，确保**卡片内部文字、无框榜单首列、顶栏品牌与右侧动作按钮**严格落在同一条 `90%`（或固定容器）左右参考线上。
2. **真圆胶囊（True Semicircular Pills）**：
   - 顶栏胶囊与筛选药丸统一 `border-radius: 9999px`，杜绝介于方角和圆角之间的暧昧圆弧。
   - 50 号内置三套 90% 顶栏变体：**A（三段居中真圆胶囊）**、**C（纯白细边真圆大胶囊）**、**D（左右双浮岛）**，按信息密度择一使用。
3. **单一炭黑锚点原则**：
   - 全屏至多保留 **1 块** `#111827` 炭黑重点卡（用于核心指标/实时榜单/主控制台），其余模块全部保持白底或 `#F0F7FF` 淡蓝表面，形成克制的高对比重心。
4. **响应式降级**：
   - 52 号 `232px` 左侧淡蓝竖栏在移动端（`<= 900px`）自动收束为顶部轻量条 + iOS 风格侧滑抽屉，保持零横向溢出。
