# Algorithmic Art, Theme Factory & Gallery Visual Philosophy (Masters 47–49)

本规范补齐 `/Users/missher/Documents/GeminiDesign/masters/` 中 47、48、49 三套独立创意与主题工具母版的精确设计约束。

---

## 1. Master 47 — 生成式算法艺术工作台 (`47-algorithmic-art-studio.html`)

### 适用场景
计算美学实验室、生成式封面/背景生成器、粒子/力场参数调优工具、创意编码作品集。

### 视觉物理与 Token
- **画布底色**：`--bg: #0B0D13`（静谧深空炭黑，零荧光紫底）
- **左侧控制面板**：`330px` 固定宽，`--panel: rgba(19, 23, 33, 0.88)` + `backdrop-filter: blur(24px)` + `1px solid rgba(255,255,255,0.11)` + `border-radius: 26px`
- **内嵌控件槽**：`--well: rgba(255,255,255,0.06)`，悬浮 `0.11`
- **强调色**：单一冷电蓝 `--accent: #4E9BFF`，软底 `rgba(78,155,255,0.18)`
- **字体与数字**：无衬线 UI + 等宽 `ui-monospace, "SF Mono", Menlo, monospace` + `font-variant-numeric: tabular-nums`（种子号、参数滑块读数绝不抖动）

### 交互与工程约束
- 纯原生 HTML5 Canvas 2D + **确定性伪随机种子（PRNG Seed）**，同一种子必然复现同一构图。
- 必须提供：算法引擎切换（如有机湍流 / 量子谐振 / 递归低语 / 力场动力学 / 随机结晶）、Seed 步进/随机、三轴连续调参滑块、光标引力扰动开关、高清 PNG 一键导出。
- 窄屏（`< 960px`）转为单列：上方画布舞台优先展示，下方展开调参面板。

---

## 2. Master 48 — 十色主题换肤工厂 (`48-theme-factory-studio.html`)

### 适用场景
多品牌白标换肤系统、产品配色方案对比评审、PPT/文档/Web 统一色板预览器。

### 核心架构 Token（所有主题共享同一语义槽）
```css
:root {
  --t-bg: #F5F9FF;         /* 页面底幕 */
  --t-surface: #FFFFFF;    /* 卡片表面 */
  --t-well: #E8F1FC;       /* 次级柔和凹槽 */
  --t-ink: #1A2B44;        /* 主文字墨色（确保 AA/AAA 对比度） */
  --t-ink-2: #4E6482;      /* 次要说明字 */
  --t-accent: #4A6FA5;     /* 唯一主强调色 */
  --t-accent-2: #D4E4F7;   /* 强调色浅背景 */
  --t-accent-ink: #FFFFFF; /* 强调按钮前景字 */
  --t-border: rgba(26, 43, 68, 0.12);
}
```

### 10 套内置主题与约束
覆盖浅色与暗色 10 套对比度校验预设（极地霜蓝、深海蓝青、科技电光蓝、林冠森绿、植物温室、沙漠玫瑰、黄金时刻、落日大道、午夜星云、现代极简灰）。
- 切换主题必须使用 `260ms ease` 平滑过渡 `background / color / border-color`，并实时同步输出可一键复制的 `:root` CSS 变量块。
- 可直接联动已安装的 `~/.gemini/config/skills/theme-factory/SKILL.md` 及 `themes/*.md`。

---

## 3. Master 49 — 画廊视觉哲学海报台 (`49-canvas-visual-philosophy.html`)

### 适用场景
品牌宣言页、展览/策展数字海报、杂志级平面构图展示、极高视觉留白作品页。

### 视觉物理与构图纪律
- **90% 构图张力 + 10% 精炼文字**：大面积色域、几何节奏与呼吸留白承担主角，禁止把海报塞满营销列表。
- **画廊底幕**：`--bg: #F3F1EC`（暖石膏纸底）、`--surface: #FFFFFF`、`--well: #ECEAE3`、`--ink: #171716`、`--border: rgba(23,23,22,0.11)`。
- **字体双轨**：中文宋体/衬线（`"Songti SC", "Noto Serif SC", Georgia, serif`）承载宣言标题，无衬线 + 等宽承担编号与元数据。
- 支持实时切换 5 套平面哲学体系（具体诗粗野海报、Albers 色域交互语言、模拟胶片沉思、有机生长系统、瑞士几何静默）与画幅比例编辑。
