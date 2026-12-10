# Missher 前端技能与开源参考全量路由索引

记录当前 Antigravity（Gemini）已就位的全部前端 Skills、Codex 复刻包里的归档技能与参考，以及评估过的 10 个外部 GitHub 仓库与 8 条社媒原帖证据。

---

## 一、Antigravity 当前已启用的前端与验收 Skills（10 项 + 插件）

均已就位于 `~/.gemini/config/skills/` 与 `~/.gemini/config/plugins/`：

| 技能名 | 职责定位 | 本地入口 |
| :--- | :--- | :--- |
| **gemini-design** | 统一主入口：三模式路由 + 52 母版 + 100 风格 + 定稿动效 + 强制双端 QA | `~/.gemini/config/skills/gemini-design/SKILL.md`（软链至 `GeminiDesign/frontend-design-skill`） |
| **editorial-tactile-ui** | 暖纸浅色 / 暗夜玻璃全家桶、30/12/18 同心圆角、叠卡与滑动 Dock | `~/.gemini/config/skills/editorial-tactile-ui/SKILL.md` |
| **awesome-design-md** | 134 份知名品牌 `DESIGN.md` 本地模板库（VoltAgent `dd50aa8`） | `~/.gemini/config/skills/awesome-design-md/SKILL.md` |
| **theme-factory** | 10 套专业配色与字阶预设 + `theme-showcase.pdf` | `~/.gemini/config/skills/theme-factory/SKILL.md` |
| **modern-web-guidance** | Google Chrome 现代 Web 平台最佳实践（在线插件 + 本 Skill 内 214 份离线备份） | `~/.gemini/config/plugins/modern-web-guidance-plugin/skills/modern-web-guidance/SKILL.md` |
| **dribbble-web-styles** | 本地离线 5,179 件 Dribbble 作品 / 266 核图 / 5 站 15 案例 + `atlas.py` | `~/.gemini/config/skills/dribbble-web-styles/SKILL.md`（实体在 `GeminiDesign/libraries/dribbble-web-styles`） |
| **gemini-frontend-design** | Google DeepMind 原版首屏构图、字体、主视觉与动效指引（`@0xCodila` 00 号） | `~/.gemini/config/skills/gemini-frontend-design/SKILL.md` |
| **extract-design-md** | 从已有代码库或线上 URL 逆向提取 `DESIGN.md`（`@0xCodila` 03 号） | `~/.gemini/config/skills/extract-design-md/SKILL.md` |
| **enhance-prompt** | 把一句话模糊需求扩写为含布局、视觉、组件与状态的完整设计提示词（`@0xCodila` 04 号） | `~/.gemini/config/skills/enhance-prompt/SKILL.md` |
| **a11y-debugging** | 键盘焦点、读屏语义、48px 点击热区与对比度审计（`@0xCodila` 06 号） | `~/.gemini/config/skills/a11y-debugging/SKILL.md` |
| **webapp-testing** | Playwright 自动化浏览器交互测试流程与本地服务脚手架 | `~/.gemini/config/skills/webapp-testing/SKILL.md` |
| **ego-browser** | 默认真人上下文 Chromium 浏览器自动化、截图与交互验收 | `~/.gemini/config/skills/ego-browser/SKILL.md` |

---

## 二、复刻包内归档的 10 项历史技能与深度参考（按需查阅）

位于 `/Users/missher/Documents/Codex/2026-12-07/br-br-br-br-br-br/outputs/Gemini-前端UI复刻资料/archive/` 与 `reference/`：

- **Apple 体系**：`apple-design`（7 文件 SHA-256 核验）、`implement-apple-web-ui`（安全区/系统字/可读玻璃）、`emil-apple-motion`（可打断弹簧手势）、`reference/dickwu-apple-design`、`reference/Apple-Liquid-Glass-历史提示词.md`。
- **通用视觉与评审**：`frontend-design`（Anthropic）、`design-taste-frontend`（Taste Skill 2.5.1）、`impeccable`（信息层级与边界打磨）、`interface-design`（后台工作台）、`ui-ux-pro-max`（行业色板与字阶检索脚本）、`web-design-guidelines`（Vercel 审查）、`web-artifacts-builder`（React 打包原型）。
- **特色流派参考**：`reference/oil-ui`（风格探索与截图评审）、`reference/elaya`（Landing Page & Figma Designer）、`reference/emil`（`emil-animate.md` & `emil-review.md`）。

---

## 三、评估过的 10 个外部开源仓库速查（含已核实定位）

| 仓库 | 定位与在 Gemini 设计工作流里的借用方式 | 链接 / 本地状态 |
| :--- | :--- | :--- |
| **Nutlope / Hallmark** | 反「AI 廉价模板感」的视觉方向与版式去重设计 Skill | https://github.com/Nutlope/hallmark （在线参考） |
| **nextlevelbuilder / UI/UX Pro Max** | 按行业检索配色、字阶、布局与交互建议 | 归档副本：`archive/ui-ux-pro-max/` |
| **Leonxlnx / Taste Skill** | 展示页构图、图文节奏与细节品味控制 | 归档副本：`archive/design-taste-frontend/` |
| **oso95 / Scroll World** | 把品牌故事做成可滚动 3D 世界镜头落地页 | https://github.com/oso95/scroll-world （在线参考） |
| **jakubkrehel / Skills** | 高精微前端细节（字距、间距、柔和投影、交互微反馈）Skill 集合 | https://github.com/jakubkrehel/skills （在线参考） |
| **zarazhangrui / Frontend Slides** | 用纯 Web/HTML 构建杂志级演示文稿与流畅转场 | https://github.com/zarazhangrui/frontend-slides （在线参考） |
| **cathrynlavery / Diagram Design** | 54 种编辑级纯 HTML+SVG 解释图（零阴影、拒绝廉价 Mermaid 风） | https://github.com/cathrynlavery/diagram-design （在线参考） |
| **tt-a1i / Archify** | 把想法、方案或代码库转为 10 类交互式架构图与单页可视化导览 | https://github.com/tt-a1i/archify （在线参考） |
| **JCodesMore / AI Website Cloner** | 一键逆向拆解并复刻目标网站结构与样式的模板工作流 | https://github.com/JCodesMore/ai-website-cloner-template （在线参考） |
| **google-labs-code / Stitch Skills** | Google 官方设计提词与规范提取工具集（`extract-design-md`、`enhance-prompt` 等） | 已装入 `~/.gemini/config/skills/` |

---

## 四、X 与抖音原帖视觉证据汇总

- **X 原帖（6 条）**：
  1. `@0xCodila` Gemini 设计工具包 11 项资源与 3D 拆层：https://x.com/0xCodila/status/2128583831670383051
  2. `@xsmryze` Claude 协作树（并行分支汇合）：https://x.com/xsmryze/status/2122394093972254835
  3. `@mirku21` Codex 多角色流程（独立进度与审核）：https://x.com/mirku21/status/2122797047137092021
  4. `@flohoeller` Agent 状态机（直角路径与历史边高亮）：https://x.com/flohoeller/status/2124893987332837691
  5. `@VaneAILab` 定稿 Dinggao 126 件光学动效与 5 条设计判断：https://x.com/vaneailab/status/2129450720747466978
  6. `@nikosolenne` 14 个设计师与动效资源站：https://x.com/nikosolenne/status/2129697905950720427
- **抖音原帖（4 条）**：城下秋草 8 图 40 种前端风格、Duoasa QuotaView 用量页与开源版更新、UI/UX Pro Max 四步演示（原图与本地映射均在复刻资料包 `posts/` 与 `GeminiDesign/data/douyin-40-styles.js`）。
