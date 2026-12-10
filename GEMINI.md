# GeminiDesign 工作区规范（Antigravity 项目级规则）

本目录是 Missher 的本地前端 UI/UX 旗舰母版工作室、统一前端设计 Skill 与离线参考图库。每次在此工作区开展前端设计、页面复刻或界面评审时，遵循以下规则：

## 1. 核心入口与目录结构

- **统一前端设计 Skill**：`frontend-design-skill/SKILL.md`（已软链至全局 `~/.gemini/config/skills/gemini-design`）。
- **工作室总览入口**：`index.html`（含 52 个编号母版、7 卷 100 种风格百科、5 套组件 Kit / 198 项组件、24 个 Dashboard 积木、420 套配色与 141 条 Oil UI 索引）。
- **Dribbble v1.1.0 离线图库**：`libraries/dribbble-web-styles/`（5,179 件作品、266 件逐件核图、5 个设计参考站 15 案例）。检索命令：
  ```bash
  python3 /Users/missher/Documents/GeminiDesign/libraries/dribbble-web-styles/scripts/atlas.py find "<关键词>" --source dash --reviewed
  ```
- **验收与工艺样板**：
  - `@0xCodila` 11 项资源卡复刻：`frontend-design-skill/examples/codila-design-kit/index.html`
  - 员工排班与缺勤看板：`frontend-design-skill/examples/employee-roster/index.html`
  - 定稿 Dinggao 物理动效实验室：`frontend-design-skill/examples/dinggao-motion-lab/index.html`
  - 个人极简与审美样板：`missher-aesthetic-dna.html`、`missher-skillhub-style.html`、`missher-skillhub-dashboard.html`

## 2. 执行纪律

1. **先选型 / 拆解，再写代码**：看图复刻走 `frontend-design-skill/references/workflows/01-image-tweet-cloning.md`；业务需求选型走 `02-brief-to-master-routing.md`；已有页面精修走 `03-existing-page-audit-fix.md`。
2. **严守 7+5 工艺底线**：数学同心圆角（`R_inner = max(0, R_outer - padding)`）、`16/24/32/40` 离散尺寸、90/7/3 色彩克制、零冗余英文眉毛词、零 AI 紫蓝霓虹塑料感、指针跟随使用指数阻尼、数字统一 `tabular-nums`。
3. **现代 Web 平台优先**：HTML/CSS/DOM 实现前先查询 `modern-web-guidance`（在线插件或 `frontend-design-skill/references/modern-web-guidance-offline/` 214 份离线指南）。
4. **双端真机视口验收**：交付前务必在真实浏览器截取 `1440×900`（桌面）和 `390×844`（手机）并实测主交互闭环，确保零横向溢出、零控制台报错、焦点正确回退。
