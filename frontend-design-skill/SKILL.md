---
name: gemini-design
description: >-
  Missher's unified high-craft frontend design system for Antigravity (Gemini)
  and Codex. Handles three core workflows: (1) deconstructing any reference
  screenshot, website, or X/Douyin post into hero hierarchy, typography,
  surface physics, controls, and interactive states and building a faithful
  replica; (2) routing a business brief to the best master across 52 live HTML
  masters, 7-volume 100-style encyclopedia, 134 brand DESIGN.md templates,
  Dribbble v1.1.0 offline atlas (5,179 shots), 5 component kits, Dinggao 126
  optical motion recipes, and 20+ curated design sites with explicit rationale;
  and (3) auditing an existing page for concrete visual/layout deviations,
  fixing them, and verifying from the same entry at 1440×900 desktop and
  390×844 mobile.
---

# Gemini Design — Missher 统一前端视觉与动效设计系统

拒绝空泛的风格形容词（"高级"、"现代"、"简洁"）。高水准前端来自 **选定单一自洽的视觉物理体系 + 精确几何与材质参数 + 真实物理阻尼动效 + 桌面 `1440×900` 与手机 `390×844` 真机视口验收**。

---

## Step 0. 识别请求类型（三模式入口路由）

收到前端任务后，先判断属于以下哪一种模式，按需读取对应工作流指南：

| 请求类型 | 适用场景 | 必读工作流与执行要点 |
| :--- | :--- | :--- |
| **模式 A · 看图 / 看推文复刻** | 用户发来截图、设计稿、X/抖音原帖或目标网址 | 读 [01-image-tweet-cloning.md](references/workflows/01-image-tweet-cloning.md)。先书面拆解**首屏焦点、信息顺序、字号字阶、材质边缘、主次控件与前后交互状态**，再 1:1 复刻交互流程，并在验收报告中如实列出与原图差异。 |
| **模式 B · 业务需求选型** | 用户给一句产品/业务需求，未指定母版 | 读 [02-brief-to-master-routing.md](references/workflows/02-brief-to-master-routing.md)。从下方 **52 个母版 / 100 种风格 / Dribbble 离线图库 (`atlas.py`) / 134 份品牌 DESIGN.md / 20+ 设计参考站** 中选出最匹配主母版，先说明选型理由，再读其 Spec 与实时 HTML 源码后落地。 |
| **模式 C · 已有页面评审与精修** | 用户给出现有 HTML/项目或线上页面要求挑毛病并修改 | 读 [03-existing-page-audit-fix.md](references/workflows/03-existing-page-audit-fix.md) 与 [pitfalls-ledger.md](references/pitfalls-ledger.md)。先真实渲染并截图，逐项指出具体像素/层级/对比度/交互偏差，在同一入口修改并回归截图确认。 |

> 若需求模糊，可先调用已安装的 `enhance-prompt` 补全布局/状态/视觉描述；若需从现有代码或网站沉淀规范，调用 `extract-design-md`。

---

## Step 1. 全量视觉母版路由表（52 编号母版 + 7 卷 100 风格）

确定主方向后，**写 CSS 前必须先同时读取对应 Style Spec 与本地 Live HTML Master**。严禁混搭冲突物理（例如在零渐变纯结构画布里乱糊 `backdrop-filter` 或紫蓝霓虹发光）。

本地工作室总入口：`/Users/missher/Documents/GeminiDesign/index.html`

| 产品形态与意图 | 主视觉体系 | Style Spec | Canonical Live HTML Master |
| :--- | :--- | :--- | :--- |
| 暖纸浅色 / 暗夜玻璃全套产品（Dashboard + Cards + Settings + Auth + 3D 叠卡） | **Editorial Tactile 全家桶** | [editorial-tactile.md](references/styles/editorial-tactile.md) | `masters/01-editorial-tactile-suite/` & `01-editorial-tactile.html` |
| 数据密集型 SaaS、金融/健康 KPI、零渐变蓝白 Bento 柱图 | **Blue-White Structured Bento** | [blue-white-bento.md](references/styles/blue-white-bento.md) | `masters/02-blue-white-bento.html` |
| 企业后台、系统设置、极简纯结构浅灰 iOS 质感 | **Apple Structural iOS** | [apple-structural-ios.md](references/styles/apple-structural-ios.md) | `masters/03-apple-structural-ios.html` |
| 冰雾柔光消费级仪表盘、Apple 液态毛玻璃卡片 | **Apple Liquid Glass** | [apple-liquid-glass.md](references/styles/apple-liquid-glass.md) | `masters/04-apple-liquid-glass.html` |
| 东方画纸质感艺术画廊 / 作品集 + 配套看板（Oil UI 精神） | **Oil Gallery & Tactile Dashboard** | [cinematic-darkroom.md](references/styles/cinematic-darkroom.md) | `masters/05-cinematic-darkroom.html` |
| 暗夜双框玻璃中台（`#0D0F14` + `28/10/18px` 双框 + `#0A84FF` 电蓝遥测） | **Obsidian Double-Bezel Dashboard** | [linear-obsidian.md](references/styles/linear-obsidian.md) | `masters/06-linear-obsidian.html` |
| 奶白极净圆滑组件看板（双色标题 + 28/20px 同心框 + AI 对话窗） | **HeroUI Porcelain Dashboard** | [swiss-editorial.md](references/styles/swiss-editorial.md) | `masters/07-swiss-editorial.html` |
| 纯白点阵微交互工作台（`28px` 浅灰凹槽 + 居中 `⌘K` + 语音条） | **Bencho Cloud Tactile Dashboard** | [soft-clay.md](references/styles/soft-clay.md) | `masters/08-soft-clay.html` |
| 焦糖暖杏与深焙咖啡圆滑触感看板（`#F8F4EE` + `#1E1714` + `#C96432`） | **Warm Apricot & Espresso Tactile** | [botanical-sage.md](references/styles/botanical-sage.md) | `masters/09-botanical-sage.html` |
| 香槟金与暖曜黑烟熏玻璃 AI 控制台（`#0C0B0A` + `#E5B869`） | **Champagne Gold & Obsidian Glass** | [aurora-prism.md](references/styles/aurora-prism.md) | `masters/10-aurora-prism.html` |
| 暖纸卡片的 6 种导航壳变体（通栏 / 左侧栏 / 右侧栏 / 80% 悬浮 / 悬停展开 / 80×70 等高 N 卡） | **Tactile Navigation Shells (11–15, 21)** | [editorial-tactile.md](references/styles/editorial-tactile.md) | `masters/11-tactile-top-nav.html` … `15`, `21-tactile-80-70-ncards.html` |
| 掌机商店 / 战术极简 / 工业拓荒 / 四向跑马灯波普 / 街潮磁带波普 | **ACG & Kinetic Pop Systems (16–20)** | [acg-game-systems.md](references/styles/acg-game-systems.md) | `masters/16-nintendo-eshop.html` … `20-zzz-street-pop.html` |
| 7 卷 100 种前端视觉风格百科（含抖音城下秋草 8 图 40 种原图精确映射） | **7-Volume 100-Style Encyclopedia** | [SKILL.md](SKILL.md) + `data/douyin-40-styles.js` | `masters/22-style-encyclopedia-40.html` & `style-preview.html?style=<slug>` |
| 4 种导航骨架 × 4 套皮肤 × 总览/表格抽屉/设置/团队全功能中台 | **Flagship Adaptive Dashboard Suite** | [editorial-tactile.md](references/styles/editorial-tactile.md) | `masters/23-flagship-dashboard-suite.html` |
| macOS 26+ 暗调光学折射液态玻璃悬浮窗（24 阶 smoothstep 暗色羽化 + QuotaView / MacHelper） | **Dark Optical Refractive Liquid Glass** | [dark-optical-liquid-glass.md](references/styles/dark-optical-liquid-glass.md) | `masters/24-dark-optical-liquid-glass.html` |
| 22 套 Gemini 原创与蓝白光学液态玻璃体系（汝窑青瓷 `25` … 爱琴海 `43`，蓝白光学液态玻璃 `44–46`） | **Gemini Originals & Blue-White Glass (25–46)** | [gemini-originals-10.md](references/styles/gemini-originals-10.md) | `masters/25-gemini-ceramic-celadon.html` … `46-sapphire-crystal-menubar.html` |
| 确定性种子生成艺术 Canvas / 10 套高对比度主题换肤工厂 / 90% 构图画廊视觉哲学海报 | **Algorithmic Art, Theme Factory & Gallery Poster (47–49)** | [algorithmic-theme-canvas.md](references/styles/algorithmic-theme-canvas.md) | `masters/47-algorithmic-art-studio.html`, `48-theme-factory-studio.html`, `49-canvas-visual-philosophy.html` |
| 零灰感、零渐变、零毛玻璃、思源黑体 + 16/24/32/40 尺寸档位 + 90% 内部内容严格齐线的晴白纯结构中后台 | **Pure Sky-White Structural Suite (50–52)** | [pure-sky-structural.md](references/styles/pure-sky-structural.md) | `masters/50-pure-sky-nav90-suite.html`, `51-pure-sky-horizontal.html`, `52-pure-sky-vertical.html` |
| 60fps 光学折射玻璃、精密刻度尺/仪表、AI 思考/语音球与物理阻尼微交互组件（定稿 Dinggao 体系） | **Dinggao Optical & Physical Motion Craft** | [dinggao-optical-motion.md](references/styles/dinggao-optical-motion.md) | `examples/dinggao-motion-lab/index.html` & `https://dinggao.design/` |

*(所有 `masters/...` 路径均位于 `/Users/missher/Documents/GeminiDesign/` 下；可交互验收样例位于本目录 `examples/` 下。)*

### 精选组件库与外部灵感图库

- **5 套本地交互组件 Kit**（见 [component-libraries.md](references/styles/component-libraries.md)）：`components/c1-oiloil-ui.html`（Oil UI）、`c2-bencho-kit.html`（Bencho）、`c3-heroui-pro.html`（HeroUI Pro）、`c4-libraries-dev.html`（Libraries.dev）、`c5-quotaview-kit.html`（QuotaView）。
- **Dribbble v1.1.0 离线图库（5,179 件作品 / 266 件逐件核图）**：已解压至 `/Users/missher/Documents/GeminiDesign/libraries/dribbble-web-styles/`，直接运行：
  `python3 /Users/missher/Documents/GeminiDesign/libraries/dribbble-web-styles/scripts/atlas.py find "<业务关键词>" --source dash --reviewed`
- **20+ 精选设计师资源站**（含 `@nikosolenne` 14 站 + Dribbble 5 站 + `dinggao.design` + `Oil UI`）：见 [designer-sites-20.md](references/catalogs/designer-sites-20.md)。
- **全量已装 Skill / 归档 Skill / 10 个 GitHub 评估仓库路由**：见 [ecosystem-skills-and-repos.md](references/catalogs/ecosystem-skills-and-repos.md)。

---

## Step 2. 强制执行的 7 条视觉物理定律 + 5 条定稿动效判断

无论选哪套母版，必须同时满足以下基础物理与工艺红线：

### 7 条通用视觉物理定律
1. **数学同心圆角（`R_inner = max(0, R_outer - padding)`）**：所有嵌套表面（卡片→内窗、分段轨→滑块、开关槽→圆钮、Dock→胶囊）必须用 `max(0px, calc(var(--r-outer) - var(--pad)))` 精确推导，禁止随意拼凑不协调圆角。
2. **离散尺寸档位与 4/8px 网格**：图标、徽章、头像与控件高度锁定离散阶梯（`16 / 24 / 32 / 40px`，触控热区可达 `44px`），所有间距严格走 `4/8px` 倍数，兄弟卡片行列间距完全一致。
3. **严格左对齐与首行图标居中**：标题、副标题与主网格共享同一条左基准线；多行文本旁的图标必须对齐**第一行垂直中心**（`align-items: flex-start` + 图标槽 `height: var(--lh-body)`），绝不悬停在两行正中间。
4. **90 / 7 / 3 色彩克制**：约 90% 中性画布/卡片/字墨、7% 柔和次级表面、仅 3% 饱和强调色用于主焦点与关键状态；严禁全屏冷灰蓝糊底或粗糙 `#cbd5e1` 边框。
5. **安静的单语信息层级（拒绝装饰性全大写英文眉毛词）**：不在中文标题上方堆叠 `SYSTEM METRICS / 01 · LIVE` 等冗余英文眉毛；等宽字体 + `font-variant-numeric: tabular-nums` 仅用于真实数字、ID、时间、色值与命令。
6. **首屏真实内容密度（拒绝占位空壳）**：`1440×900` 首屏必须直接露出真实核心业务对象、图表与主操作；不把触感卡片退化成 `1px` 分割线列表，不写 `Lorem ipsum`。
7. **原生现代 Web 语义与无障碍**：优先采用 `<dialog>`、`aria-pressed`、`role="tablist"`、焦点环、键盘导航与 `@media (prefers-reduced-motion: reduce)`；开发前按 `modern-web-guidance`（在线或离线 `references/modern-web-guidance-offline/`）校验原生平台最佳实践。

### 5 条定稿（Dinggao）高级质感与动效判断（来源 `@VaneAILab`）
8. **先找真实世界参照物**：光学玻璃、游标卡尺、腕表表圈、调音台推子——参照物决定比例和手感，但用干净平面矢量或光学着色器表达，不做老气拟物。
9. **颜色收住，把张力留给一件事**：舞台非纯白/冷白（`#FFFFFF / #F8F9FB`）即深黑（`#050608`），唯一强调色走冰蓝到钴蓝点亮单一焦点；**禁止紫蓝渐变、彩虹多巴胺色与廉价霓虹外发光**。
10. **重复元素靠节奏分层级，不靠堆卡片**：刻度逢 5 加长加亮、两端渐隐，视线自然落到中心读数，不随意多套一层边框、标签或装饰卡片。
11. **动效要有物理重量**：鼠标跟随使用**指数阻尼**（`current += (target - current) * (1 - Math.exp(-k * dt))`），快甩不跳；状态切换用微回弹弹簧曲线，不用僵硬线性；无人操作时保持约 5 秒柔和无缝呼吸循环，松手后平滑回位。
12. **动态背景上的文字必须有兜底**：文字压在会动的液体、光效或折射层上时，必须垫一层轻柔暗色光晕或平滑羽化层保住清晰度——好看可以让一步，看不清绝对不行。

---

## Step 3. 强制双端真机视口验收循环（绝不盲交）

交付任何界面前，必须在真实浏览器（优先 `ego-browser`，或 `webapp-testing` Playwright 脚本）中完成 **桌面 `1440×900`** 与 **手机 `390×844`** 实测并打开截图肉眼核验：

1. **首屏构图与溢出检查**：`document.documentElement.scrollWidth <= window.innerWidth`，导航、核心标题/筛选与主工作区首屏可见、无裁切。
2. **表面分离与对比度检查**：卡片与背景分离清晰，暗色表面/玻璃表面文字锐利可读，无廉价塑料模糊感。
3. **同心圆角、对齐与遮挡检查**：核查窄屏 `390px` 折行、底部悬浮 Dock 留白（`padding-bottom >= 104px`）、弹层边界。
4. **完整交互闭环实测**：真实点击执行「进入 → 搜索/筛选/滑块/切换 → 出结果 → 返回」，确认状态切实更新、焦点回到原触发元素、零 console 报错。
5. **修复再验 & 如实汇报差异**：发现任何拥挤、错位、偏色或交互断点，先修再重拍，交付时写明实际点击路径与原图差异。

---

## 本地可直接打开的标杆验收示例

- **@0xCodila 11 项资源卡复刻（含 3D 旋转/拆层与组合提示词）**：[examples/codila-design-kit/index.html](examples/codila-design-kit/index.html)
- **员工排班与缺勤看板（实时多维筛选 + 详情抽屉）**：[examples/employee-roster/index.html](examples/employee-roster/index.html)
- **定稿 Dinggao 物理动效实验室（光学折射 Dock + 游标刻度 + Token 仪表）**：[examples/dinggao-motion-lab/index.html](examples/dinggao-motion-lab/index.html)
- **实测验收记录与差异报告**：[VERIFICATION.md](VERIFICATION.md)
