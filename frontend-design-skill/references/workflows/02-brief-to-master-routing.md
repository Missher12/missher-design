# 工作流 B · 业务需求选型与图库路由（Brief → Master Selection）

当用户只给一句产品或业务需求（未指定具体视觉参考图）时，按本流程从本地多维图库精准选型并给出有理有据的选型说明。

---

## Step 1. 拆解业务需求（3 个决定性问题）

1. **产品类型与信息密度**：
   - 展示/作品集/个人工具包 → 暖纸触感（`01 / 11–15 / 21`）、油画画纸（`05`）、画廊视觉哲学（`49`）。
   - 数据密集型 SaaS / 排班 / 运营中台 → 晴白纯结构（`50 / 51 / 52`）、蓝白 Bento（`02`）、阿尔卑斯航电蓝白（`42`）、旗舰多形态中台（`23`）+ Dribbble 业务原型检索。
   - 系统监控 / 菜单栏配额 / AI 控制台 → 暗调光学折射玻璃（`24` + `c5-quotaview-kit`）、曜石双框（`06`）、香槟金曜石（`10`）、蓝白光学液态玻璃（`44–46`）。
   - 微交互组件 / 动效展示 / AI 思考态 → 定稿 Dinggao 规范（`references/styles/dinggao-optical-motion.md`）+ `c2-bencho-kit` / `c4-libraries-dev`。
   - 创意文化 / ACG / 潮流活动 → ACG 体系（`16–20`）、汝窑青瓷（`25`）、岩彩国风（`39`）、和纸活字（`28`）。
2. **首屏第一任务**：用户打开后前 3 秒要看什么、操作什么？（禁止把核心工作台挤到营销 Banner 下面）。
3. **明暗调性与品牌倾向**：是否需要遵循特定知名品牌风格？若是，优先从 `awesome-design-md` 的 134 份模板里检索 `DESIGN.md`。

---

## Step 2. 三层本地图库联动检索

| 图库层级 | 怎么查 | 产出什么 |
| :--- | :--- | :--- |
| **1. 52 编号母版 & 100 种风格百科** | 查 `SKILL.md` 路由表与 `/Users/missher/Documents/GeminiDesign/data/styles-catalog.js`、`douyin-40-styles.js` | 锁定 1 个主视觉物理体系与精确 CSS Token |
| **2. Dribbble v1.1.0 离线库（5,179 作品）** | 运行 `python3 /Users/missher/Documents/GeminiDesign/libraries/dribbble-web-styles/scripts/atlas.py find "<关键词>" --source dash --reviewed` | 获取经过逐件核图的真实业务版式、列结构与控件组合 |
| **3. 134 品牌 DESIGN.md & 20+ 参考站** | 查 `~/.gemini/config/skills/awesome-design-md/` 与 `references/catalogs/designer-sites-20.md` | 借用成熟品牌的色板/字阶或微交互参考 |

---

## Step 3. 先亮出「选型理由卡」，再读源码写代码

动工前先向用户简要说明（3–5 行即可）：
- **选定主母版**：编号、名称与路径（例如：`50 号晴白纯结构` 或 `01 号暖纸触感 + Dribbble 排班布局`）。
- **选型理由**：为什么它匹配该业务的信息密度、人群与核心任务。
- **局部借用说明**（如有）：明确说明只从辅助组件库借用哪一个局部交互（例如借用定稿 Dinggao 的指数阻尼滑块），不破坏主母版物理一致性。

随后**必须读取对应 Style Spec + Live HTML Master 源码**再落地，最后完成双端实拍验收。
