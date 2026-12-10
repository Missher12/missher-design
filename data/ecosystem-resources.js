// Unified Frontend Design Ecosystem & Resources Catalog
// Covers @0xCodila 00-10 Google Official Kit, 21 Curated Designer & Motion Sites (@VaneAILab + @nikosolenne + Dribbble 5 + Oil UI),
// Local Offline Libraries & Personal Demos, Installed Antigravity Skills + 10 Open-Source Repos, and X/Douyin Posts & 7+5 Craft Rules.

window.CODILA_FULL_PROMPT = `<prompt>
<credits>
Every link below is an official Google source (00-10): Google DeepMind, Google Labs (Stitch / DESIGN.md), Google Chrome (Modern Web Guidance / DevTools A11y), Google Cloud (Nano Banana / Veo 3.1), Google Design, and web.dev.
</credits>
<design_kit>
00 gemini-frontend-design — https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md
01 DESIGN.md Spec — https://github.com/google-labs-code/design.md/blob/main/docs/spec.md
02 Atmospheric Glass — https://github.com/google-labs-code/design.md/blob/main/examples/atmospheric-glass/DESIGN.md
03 extract-design-md — https://github.com/google-labs-code/stitch-skills/blob/main/plugins/stitch-design/skills/extract-design-md/SKILL.md
04 enhance-prompt — https://github.com/google-labs-code/stitch-skills/blob/main/plugins/stitch-utilities/skills/enhance-prompt/SKILL.md
05 Modern Web Guidance — https://github.com/GoogleChrome/modern-web-guidance
06 a11y-debugging — https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/skills/a11y-debugging/SKILL.md
07 Nano Banana Guide — https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana
08 Veo 3.1 Prompt Guide — https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1
09 Google AI Visual Identity — https://design.google/library/google-ai-era-visual-identity
10 Learn Responsive Design — https://web.dev/learn/design/
</design_kit>
<execution>
Before writing UI code: lock visual direction (00), document tokens in DESIGN.md (01-03), expand vague briefs (04), use modern Web platform primitives (05), verify accessibility and focus return (06), align media & motion language (07-09), and verify 1440x900 desktop + 390x844 mobile viewports (10).
</execution>
</prompt>`;

window.DINGGAO_CONSTRAINTS_PROMPT = `# 定稿 Dinggao 物理与光学动效 AI 复刻硬约束（@VaneAILab）
1. 舞台与收色：仅用纯白 (#FFFFFF / #F8F9FB) 或深黑 (#050608) 舞台 + 冰蓝到钴蓝 (#60A5FA → #2563EB) 单一视觉焦点；严禁 AI 紫蓝渐变、七彩霓虹外发光与多余卡片外框。
2. 真实物理参照：借鉴光学液态玻璃折射、游标卡尺与表圈手感，但坚持极简现代平面矢量与数学光学公式呈现。
3. 节奏造层级：刻度逢 5 加长加亮、两端平滑渐隐，视线自然汇聚中心；全部数字开启 font-variant-numeric: tabular-nums 零抖宽。
4. 帧率无关指数阻尼：指针跟随采用 alpha = 1 - Math.exp(-13 * Math.min(dt, 0.05))，快甩不跳变，闲置平滑回到约 5 秒无缝循环，同时尊重 prefers-reduced-motion。
5. 动态底字兜底：压在动态光效或折射玻璃上的文字必须垫一层柔和暗色径向光晕（rgba(5,6,8,0.84) → transparent），清晰度永远高于炫技。`;

window.GEMINI_ECOSYSTEM_GROUPS = [
  {
    id: 'codila-11',
    num: '01',
    name: '0xCodila · Google 官方 11 项前端资源（00–10）',
    short: '0xCodila 11 项',
    subtitle: '对应 @0xCodila 原帖完整 11 项官方链接，支持单项复制、一键装配组合提示词与 3D 拆层展台预览',
    groupActionLabel: '复制 11 项组合提示词',
    groupActionType: 'copy-codila-all',
    groupPreviewId: '53-codila-design-kit',
    items: [
      {
        id: 'codila-00',
        code: '00',
        badge: 'SKILL',
        name: 'gemini-frontend-design',
        sub: 'Google DeepMind',
        desc: 'Google DeepMind 官方前端设计 Skill，用于确定首屏视觉焦点、构图比例、字体层级、主视觉与动效节奏。',
        url: 'https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md',
        previewId: '53-codila-design-kit',
        prompt: '请加载 gemini-frontend-design 规范，锁定清晰的首屏主视觉、字号梯度与克制色板，为我的产品构建高完成度前端界面。'
      },
      {
        id: 'codila-01',
        code: '01',
        badge: 'DESIGN.MD',
        name: 'DESIGN.md Spec',
        sub: 'Google Labs',
        desc: 'Google Labs 官方 DESIGN.md 规范文档，将颜色、字阶、圆角、间距与组件状态写成 AI 与团队都能直读的单一事实源。',
        url: 'https://github.com/google-labs-code/design.md/blob/main/docs/spec.md',
        previewId: '53-codila-design-kit',
        prompt: '请按照 Google Labs 的 DESIGN.md spec（01）为当前项目生成一份结构化 DESIGN.md，包含色彩角色、字阶、同心圆角与组件状态。'
      },
      {
        id: 'codila-02',
        code: '02',
        badge: 'DESIGN.MD',
        name: 'Atmospheric Glass',
        sub: 'Google Labs',
        desc: 'Google 官方 Atmospheric Glass 范例规范，演示如何在深色大气氛围光之上叠加半透明玻璃卡片并保住前景文字锐度。',
        url: 'https://github.com/google-labs-code/design.md/blob/main/examples/atmospheric-glass/DESIGN.md',
        previewId: '53-codila-design-kit',
        prompt: '参考 Google Atmospheric Glass（02）的 DESIGN.md 范例，构建暗色大气背景上的高可读半透明玻璃界面，并保证文字 AA 对比度。'
      },
      {
        id: 'codila-03',
        code: '03',
        badge: 'SKILL',
        name: 'extract-design-md',
        sub: 'Google Labs · Stitch',
        desc: '从已有项目源码（React/Vue/Svelte/CSS）或线上实时 URL 逆向提取色彩、字体、间距与组件规范，自动生成 DESIGN.md。',
        url: 'https://github.com/google-labs-code/stitch-skills/blob/main/plugins/stitch-design/skills/extract-design-md/SKILL.md',
        previewId: '53-codila-design-kit',
        prompt: '使用 extract-design-md（03）扫描当前工作区的样式与页面结构，提炼一份准确的 DESIGN.md 供后续页面复刻使用。'
      },
      {
        id: 'codila-04',
        code: '04',
        badge: 'PROMPTS',
        name: 'enhance-prompt',
        sub: 'Google Labs · Stitch',
        desc: '在写代码之前，把“帮我做个好看的后台”这类模糊需求扩写为含首屏结构、视觉氛围、具体组件与交互状态的清晰设计指令。',
        url: 'https://github.com/google-labs-code/stitch-skills/blob/main/plugins/stitch-utilities/skills/enhance-prompt/SKILL.md',
        previewId: '53-codila-design-kit',
        prompt: '先用 enhance-prompt（04）把我的一句话需求扩写成包含首屏布局、色彩材质、核心组件与交互状态的完整设计简报，再动工实现。'
      },
      {
        id: 'codila-05',
        code: '05',
        badge: 'WEB',
        name: 'Modern Web Guidance',
        sub: 'Google Chrome',
        desc: 'Google Chrome 团队维护的 214+ 份现代 Web 平台最佳实践：原生 <dialog closedby="any">、Popover、Anchor Positioning、响应式表格与性能。',
        url: 'https://github.com/GoogleChrome/modern-web-guidance',
        previewId: '53-codila-design-kit',
        prompt: '实现 HTML/CSS 与前端交互前，先按 Modern Web Guidance（05）核对原生 <dialog closedby="any">、Popover、无障碍表单与响应式规范。'
      },
      {
        id: 'codila-06',
        code: '06',
        badge: 'SKILL',
        name: 'a11y-debugging',
        sub: 'Chrome DevTools',
        desc: '检查文字对比度、48×48px 触控热区、键盘 Tab 焦点流、关闭弹窗焦点回退与读屏 ARIA 语义，守住交付可用性底线。',
        url: 'https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/skills/a11y-debugging/SKILL.md',
        previewId: '53-codila-design-kit',
        prompt: '交付前按 a11y-debugging（06）核验页面的色彩对比度、键盘 Tab/Esc 操作、弹窗焦点恢复以及 390×844 触控面积。'
      },
      {
        id: 'codila-07',
        code: '07',
        badge: 'GUIDE',
        name: 'Nano Banana Guide',
        sub: 'Google Cloud',
        desc: 'Google 官方图像生成提示词公式：主体 + 动作 + 场景/语境 + 构图 + 风格光线，让页面配图与 UI 视觉高度统一。',
        url: 'https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana',
        previewId: '53-codila-design-kit',
        prompt: '按 Google Nano Banana 提示词指南（07）的五要素公式，为本页面的主视觉与卡片封面编写风格统一的配图提示词。'
      },
      {
        id: 'codila-08',
        code: '08',
        badge: 'GUIDE',
        name: 'Veo 3.1 Prompt Guide',
        sub: 'Google Cloud',
        desc: 'Google 官方 Veo 3.1 视频提示词指南：拆解运镜（Cinematography）、主体动作、场景语境与声景节拍。',
        url: 'https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1',
        previewId: '53-codila-design-kit',
        prompt: '按照 Veo 3.1 提示词指南（08），为我的产品首屏设计一段 6 秒克制微动效循环视频的分镜提示词。'
      },
      {
        id: 'codila-09',
        code: '09',
        badge: 'MEDIA',
        name: 'Google AI Visual Identity',
        sub: 'Google Design',
        desc: 'Google Design 官方文章，阐述 AI 时代的多色光谱微光、动态响应与人机协作品牌识别语言。',
        url: 'https://design.google/library/google-ai-era-visual-identity',
        previewId: '53-codila-design-kit',
        prompt: '参考 Google AI 时代视觉识别（09），为我的 AI 助手模块设计克制的思考态与生成态微光反馈。'
      },
      {
        id: 'codila-10',
        code: '10',
        badge: 'WEB',
        name: 'Learn Responsive Design',
        sub: 'web.dev',
        desc: 'web.dev 权威响应式设计课程：流式网格、容器查询、移动端重排、clamp() 弹性字阶与多视口内容适配。',
        url: 'https://web.dev/learn/design/',
        previewId: '53-codila-design-kit',
        prompt: '按 web.dev Learn Responsive Design（10）原则审查并优化布局，保证 1440×900 与 390×844 均可流畅完成全部主操作。'
      }
    ]
  },
  {
    id: 'designer-sites',
    num: '02',
    name: '21 个精选设计师与动效参考站',
    short: '21 个参考站',
    subtitle: '汇总 @VaneAILab 定稿、@nikosolenne 14 站、Dribbble 五大界面参考站与 Oil UI，按用途直达官网或复制复刻指令',
    groupActionLabel: '复制定稿 5 条光学约束',
    groupActionType: 'copy-dinggao-spec',
    items: [
      {
        id: 'site-dinggao',
        code: '动效',
        badge: '定稿光学',
        name: 'Dinggao · 定稿',
        sub: 'dinggao.design · @VaneAILab',
        desc: '126 件 60fps 零依赖单文件 HTML（WebGL2 液态玻璃、光学折射、游标精密刻度、AI 交互与弹簧物理），附 AI 复刻包与设计师笔记。',
        url: 'https://dinggao.design/',
        previewId: '55-dinggao-optical-motion',
        prompt: window.DINGGAO_CONSTRAINTS_PROMPT
      },
      {
        id: 'site-designbookmark',
        code: '动效',
        badge: 'AI 提词库',
        name: 'DesignBookmark Motion',
        sub: 'designbookmark.com/m · @nikosolenne',
        desc: '免费实时运行的动效 UI 组件库，每件均附可直接粘贴给 Gemini / Codex / Claude 的结构化复刻提示词。',
        url: 'https://designbookmark.com/m',
        prompt: '参考 DesignBookmark Motion 的实时物理微交互标准，为当前界面的核心触发控件补齐克制、帧率稳定且可打断的交互反馈。'
      },
      {
        id: 'site-motionin',
        code: '动效',
        badge: '光标物理',
        name: 'Motion in Design',
        sub: 'motionin.design · @nikosolenne',
        desc: '物理驱动、光标响应的高级交互式网页模块库，主打细腻阻尼跟随与高质量 AI 复刻提示词。',
        url: 'https://motionin.design',
        prompt: '参考 Motion in Design 的光标响应交互范式，为页面主舞台设计指针阻尼跟随与克制微视差，同时兼容 prefers-reduced-motion。'
      },
      {
        id: 'site-scrolltide',
        code: '滚动',
        badge: '电影滚动',
        name: 'Scrolltide',
        sub: 'scrolltide.co · @nikosolenne',
        desc: '电影感滚动驱动（Scroll-driven）网站模板与 AI 提示词合集，适合叙事型产品发布页与节奏转场。',
        url: 'https://scrolltide.co',
        prompt: '参考 Scrolltide 的滚动叙事节奏，使用现代 CSS Scroll-driven Animations 构建分幕推进的官网落地页，不滥用掉帧 JS 监听。'
      },
      {
        id: 'site-libraries',
        code: '光效',
        badge: 'AI 局部光效',
        name: 'Libraries.dev',
        sub: 'libraries.dev · 本地 Kit 01',
        desc: 'AI 界面局部光效、Border Beam 边框流光、3D 思考光球、液态金属按钮与端侧感知 HUD（本地已内置实时实验室）。',
        url: 'https://libraries.dev/',
        previewId: 'c4-libraries-dev',
        prompt: '参考 Libraries.dev 的局部 AI 光效节制用法，只在主输入框或思考态核心位点使用单焦点光影，避免整页过度炫技。'
      },
      {
        id: 'site-bencho',
        code: '微交互',
        badge: '点阵触感',
        name: 'Bencho',
        sub: 'bencho.dev · 本地 Kit 04',
        desc: '极净点阵画布微交互组件：可拖拽分栏、按钮原位反馈与撤销、实时协作语音条与磁吸 Dock（本地已内置实时实验室）。',
        url: 'https://bencho.dev/',
        previewId: 'c2-bencho-kit',
        prompt: '参考 Bencho 的极净触感组件规范，以 28px 柔灰凹槽承托 18px 纯白卡片，并为开关与分段器配备 280ms 弹簧曲线。'
      },
      {
        id: 'site-oiloil',
        code: '纸感',
        badge: '141 套整页',
        name: 'Oil UI',
        sub: 'ui.oiloil.org · 本地 141 套',
        desc: '温润画纸质感与艺术动效作品集，含油画外框内卡、折扇展开与一镜到底交互（本站已收录 141 套整页实景）。',
        url: 'https://ui.oiloil.org/',
        previewId: 'c1-oiloil-ui',
        prompt: '参考 Oil UI 的温润画纸质感（#FAF8F1 + 炭黑 #242422），以柔和阻尼动效与低饱和外框打造具艺术画册气息的界面。'
      },
      {
        id: 'site-godly',
        code: '画廊',
        badge: '顶级官网',
        name: 'Godly',
        sub: 'godly.website · @nikosolenne',
        desc: '互联网顶级视觉与动效网站画廊，寻找旗舰品牌官网首屏构图、字体张力与前沿交互方向的首选参考源。',
        url: 'https://godly.website',
        prompt: '以 Godly 顶级品牌官网水准重构首屏：建立超大标题字体张力、单点主视觉聚焦与呼吸留白，剔除平庸模板感。'
      },
      {
        id: 'site-landdding',
        code: '落地页',
        badge: '每日精选',
        name: 'Landdding',
        sub: 'landdding.com · @nikosolenne',
        desc: '每日更新的社区高赞落地页（Landing Page）视觉灵感画廊，适合拆解 SaaS / AI 工具的首屏叙事与 Bento 结构。',
        url: 'https://landdding.com',
        prompt: '参考 Landdding 高赞落地页的清晰转化结构：首屏一句直击痛点 + 真机产品预览 + 3 步价值拆解 + 克制定价收口。'
      },
      {
        id: 'site-internetdesigns',
        code: '聚合',
        badge: 'X + Pin 精选',
        name: 'The Internet Designs',
        sub: 'theinternetdesigns.com · @nikosolenne',
        desc: '聚合 X 与 Pinterest 精选 UI、落地页、动效、品牌与插画灵感，快速定位当下最前沿视觉趋势。',
        url: 'https://theinternetdesigns.com',
        prompt: '参考当代 X / Pinterest 高完成度界面审美品味，提炼清晰视觉锚点与克制留白，避开过时后台模板与冗余装饰。'
      },
      {
        id: 'site-ctagallery',
        code: '转化区',
        badge: 'CTA 专库',
        name: 'CTA.gallery',
        sub: 'cta.gallery · @nikosolenne',
        desc: '专注于 Call-to-Action 行动转化区（主按钮组合、页面底部转化卡片、定价收口区）的专项设计合集。',
        url: 'https://cta.gallery',
        prompt: '参考 CTA.gallery 的高转化收口区设计：主次按钮明确分层、消除多余表单字段、用一句真实价值说明承接主行动按钮。'
      },
      {
        id: 'site-heroui',
        code: '组件',
        badge: '69+ 生产级',
        name: 'HeroUI Pro',
        sub: 'heroui.pro · 本地 Kit 03',
        desc: '69+ 生产级图表、看板、表单与 AI 对话组件，最适合观察高密度业务页面结构与窄屏响应式重排（本地已内置 Kit）。',
        url: 'https://heroui.pro/',
        previewId: 'c3-heroui-pro',
        prompt: '参考 HeroUI Pro 的生产级信息密度与组件层次，完整实现状态切换、表单校验与窄屏重排。'
      },
      {
        id: 'site-boardui',
        code: '表格',
        badge: '中后台表格',
        name: 'BoardUI',
        sub: 'boardui.com · Dribbble 5 站',
        desc: '企业级业务表格、多条件筛选条、行选择批量操作与分页联动规范参考，避免中后台表格拥挤变形。',
        url: 'https://www.boardui.com/zh-hans',
        previewId: '23-flagship-dashboard-suite',
        prompt: '参考 BoardUI 企业表格规范：固定清晰列宽与右对齐等宽数字，补齐搜索、胶囊多选过滤、状态标签与空状态兜底。'
      },
      {
        id: 'site-getdesign',
        code: '规范',
        badge: '品牌 DESIGN.md',
        name: 'getdesign.md',
        sub: 'getdesign.md · 本地 134 份',
        desc: '按知名科技与消费品牌检索色彩、字体与层级规范，与本地 ~/.gemini/config/skills/awesome-design-md 134 份离线模板互补。',
        url: 'https://getdesign.md/',
        prompt: '先从 awesome-design-md / getdesign.md 选定最贴合气质的品牌设计系统，锁定全部色彩、字阶与圆角 Token 后再生成页面。'
      },
      {
        id: 'site-wonderlist',
        code: 'Figma',
        badge: '127 套设计',
        name: 'Wonderlist',
        sub: 'wonderlist.design · @nikosolenne',
        desc: '127 套精选 Figma 网站设计案例，覆盖 SaaS、设计机构、作品集与咨询品牌整站结构参考。',
        url: 'https://wonderlist.design',
        prompt: '参考 Wonderlist 精选整站的版面网格比例与图文留白节奏，确保模块间视觉重心交替有序、不单调堆叠。'
      },
      {
        id: 'site-wedoflow',
        code: '模板',
        badge: '210+ Webflow',
        name: 'Wedoflow',
        sub: 'wedoflow.com · @nikosolenne',
        desc: '210+ 高质量 Webflow 商业模板，涵盖个人作品集、工作室官网、SaaS 产品站与现代企业门户。',
        url: 'https://wedoflow.com',
        prompt: '参考 Wedoflow 商业官网的模块化分区与清晰的导航/页脚信息架构，快速交付生产级响应式多段页面。'
      },
      {
        id: 'site-modulify',
        code: 'AI 建站',
        badge: 'AI 平台',
        name: 'Modulify',
        sub: 'modulify.ai · @nikosolenne',
        desc: 'AI 网站与 Web 应用设计生成平台，提供结构化页面蓝图与组件化系统拼装思路。',
        url: 'https://modulify.ai',
        prompt: '采用模块化 Section 蓝图拆分页面信息流，每段严格承担单一叙事目标并共用同一套设计变量。'
      },
      {
        id: 'site-modulify-tpl',
        code: '模板',
        badge: '可克隆模板',
        name: 'Modulify Templates',
        sub: 'modulify.ai/templates · @nikosolenne',
        desc: '可直接克隆与改写的生产级现代页面模板合集，适合快速验证商业 SaaS 与工具站信息布局。',
        url: 'https://modulify.ai/templates',
        prompt: '参照生产级 SaaS 模板的清晰首屏、功能 Bento、客户见证与 FAQ 折叠区结构，替换为真实业务文案与可点击交互。'
      },
      {
        id: 'site-neaticons',
        code: '图标',
        badge: '8,586 枚 SVG',
        name: 'Neat Icons',
        sub: 'neaticons.com · @nikosolenne',
        desc: '8,586 枚统一 24px 网格的精致图标（1,431 × 6 种风格：Line / Solid / Duotone / Twotone，圆角与锐角），支持 SVG / React / Figma。',
        url: 'https://neaticons.com',
        prompt: '页面所有图标统一使用 24px 网格、一致 1.75px 线宽与圆角端点的纯矢量 SVG（如 Neat Icons 规范），严禁混用风格冲突的图标或用 Emoji 充数。'
      },
      {
        id: 'site-slidshift',
        code: 'Deck',
        badge: '150+ 品牌规范',
        name: 'Slidshift',
        sub: 'slidshift.com · @nikosolenne',
        desc: '150+ 真实科技与消费品牌 Deck 画廊（Figma、Shopify、Spotify、Netflix 品牌指南、路演与趋势报告），提升编辑排版眼界。',
        url: 'https://slidshift.com',
        prompt: '借鉴 Slidshift 顶级品牌 Deck 的编辑排版张力：大胆的标题与正文尺度对比、留白构图与清晰数据叙事。'
      },
      {
        id: 'site-shotreel',
        code: '演示',
        badge: '163 动效模板',
        name: 'Shotreel',
        sub: 'shotreel.app · @nikosolenne',
        desc: '浏览器内将静态界面截图或操作片段一键转为无缝循环产品展示视频（163 套动效模板，支持 MP4/WebM 导出）。',
        url: 'https://shotreel.app',
        prompt: '为本产品界面设计适合录屏展示的首屏演示路径：打开即见高对比视觉重点，3 秒内可通过单次点击展现最惊艳的状态变化。'
      }
    ]
  },
  {
    id: 'offline-libraries',
    num: '03',
    name: '本地离线图库、品牌 DESIGN.md 与个人样板',
    short: '离线图库与样板',
    subtitle: '无需联网即可直接检索、预览与调用的本地高密度资产，均支持弹窗内实时查看或一键复制命令',
    items: [
      {
        id: 'lib-dribbble',
        code: '5,179 件',
        badge: '离线画廊',
        name: 'Dribbble Web Styles v1.1.0',
        sub: 'libraries/dribbble-web-styles/ · 266 件逐件核图',
        desc: '完整离线 Dribbble 界面图库（5,179 件作品 / 266 核图 / 5 站 15 案例），内置可视化画廊与 atlas.py 命令行检索脚本。',
        previewRel: './libraries/dribbble-web-styles/references/gallery.html',
        previewTitle: 'Dribbble 5,179 离线图库画廊',
        prompt: 'python3 /Users/missher/Documents/GeminiDesign/libraries/dribbble-web-styles/scripts/atlas.py find "排班" --source dash --reviewed'
      },
      {
        id: 'lib-awesome-designmd',
        code: '134 品牌',
        badge: 'DESIGN.md',
        name: 'Awesome DESIGN.md 离线模板库',
        sub: '~/.gemini/config/skills/awesome-design-md/',
        desc: 'VoltAgent 收录的 134 份知名品牌 DESIGN.md（Apple / Linear / Stripe / Vercel / Notion / Airbnb 等），直接读取即可锁死品牌视觉体系。',
        url: 'https://github.com/VoltAgent/awesome-design-md',
        prompt: '请先调用 ~/.gemini/config/skills/awesome-design-md 检索最匹配的知名品牌 DESIGN.md 模板，再结合业务需求落地前端界面。'
      },
      {
        id: 'lib-mwg-offline',
        code: '214 份',
        badge: 'Web 指南',
        name: 'Modern Web Guidance 离线全库',
        sub: 'frontend-design-skill/references/modern-web-guidance-offline/',
        desc: '内置 214 份 Google Chrome 现代 Web 指南离线镜像，涵盖原生 Dialog、Popover、Anchor Positioning、Container Queries、View Transitions 与无障碍表单。',
        url: 'https://github.com/GoogleChrome/modern-web-guidance',
        prompt: '写 HTML/CSS/DOM 前请先查阅 modern-web-guidance（在线插件或 frontend-design-skill/references/modern-web-guidance-offline/ 离线指南），优先使用现代原生 Web API。'
      },
      {
        id: 'lib-missher-dna',
        code: '个人样板',
        badge: '审美 DNA',
        name: 'Missher 个人审美 DNA 档案',
        sub: 'missher-aesthetic-dna.html',
        desc: '系统沉淀个人偏好的克制留白、冷暖纸面材质、字体秩序与色彩比例基准，可作为长期个人项目的视觉锚点。',
        previewRel: './missher-aesthetic-dna.html',
        previewTitle: 'Missher 个人审美 DNA 档案',
        prompt: '请参考 /Users/missher/Documents/GeminiDesign/missher-aesthetic-dna.html 的个人审美基准（克制留白、单点聚焦、零冗余英文眉标）完成界面设计。'
      },
      {
        id: 'lib-missher-white',
        code: '个人样板',
        badge: '极简纯白',
        name: '极简纯白工作台（SkillHub Style）',
        sub: 'missher-skillhub-style.html',
        desc: '极净纯白底与单色阶层级示范，展示零渐变、零灰脏背景、靠留白与字重构建专业产品感的工作台布局。',
        previewRel: './missher-skillhub-style.html',
        previewTitle: '极简纯白工作台样板',
        prompt: '请参考 /Users/missher/Documents/GeminiDesign/missher-skillhub-style.html 的极简纯白工作台结构，保留干净单色层次与高可读排版。'
      },
      {
        id: 'lib-missher-dash',
        code: '个人样板',
        badge: '淡蓝白看板',
        name: '淡蓝白极简 Dashboard（SkillHub）',
        sub: 'missher-skillhub-dashboard.html',
        desc: '晴白画布搭配极净淡天蓝卡片与炭黑主锚点，呈现清爽耐看的多模块工作台与指标卡片比例。',
        previewRel: './missher-skillhub-dashboard.html',
        previewTitle: '淡蓝白 Dashboard 样板',
        prompt: '请参考 /Users/missher/Documents/GeminiDesign/missher-skillhub-dashboard.html 的淡蓝白 Dashboard 比例与纯色层级完成数据看板。'
      },
      {
        id: 'lib-missher-profile',
        code: '个人样板',
        badge: '光晕个人页',
        name: '个人主页 · 冰蓝光晕空气极简（Profile）',
        sub: 'missher-profile.html',
        desc: '采用 ai.missher.cn 同款冰蓝光晕、滚动胶囊顶栏、多 Tab 互动终端与少文字活组件 Bento 打造的 Missher 个人主页，支持亮/暗模式一键切换。',
        previewRel: './missher-profile.html',
        previewTitle: 'Missher 个人主页（光晕空气极简）',
        prompt: '请参考 /Users/missher/Documents/GeminiDesign/missher-profile.html 的冰蓝光晕配色、滚动悬浮胶囊顶栏与低文字活组件 Bento 结构完成个人展示页。'
      }
    ]
  },
  {
    id: 'skills-repos',
    num: '04',
    name: '已装 Antigravity Skills 与 10 个精选开源仓',
    short: 'Skills 与开源仓',
    subtitle: '全局已就位的 12 项前端/浏览器技能（点击即复制调用话术）+ 10 个高星开源前端/视觉参考仓库',
    items: [
      {
        id: 'sk-gemini-design',
        code: '主入口',
        badge: '已安装 Skill',
        name: 'gemini-design（统一前端设计总控）',
        sub: '~/.gemini/config/skills/gemini-design/SKILL.md',
        desc: '统领三模式路由（看图复刻 / 需求选型 / 已有页面审计）、55+ 母版、100 风格、定稿动效与 1440/390 双端验收。',
        prompt: '请按照 ~/.gemini/config/skills/gemini-design/SKILL.md 启动设计流程：先明确路由模式与视觉选型，再落地实现并执行 1440×900 与 390×844 真机验收。'
      },
      {
        id: 'sk-editorial-tactile',
        code: 'Skill',
        badge: '已安装 Skill',
        name: 'editorial-tactile-ui',
        sub: '~/.gemini/config/skills/editorial-tactile-ui/SKILL.md',
        desc: '暖纸浅色 / 暗夜 Atmospheric Glass 全家桶、30/12/18 同心超圆角、三层柔和环境阴影、弹簧叠卡与滑动胶囊 Dock。',
        prompt: '请调用 editorial-tactile-ui Skill 构建暖纸触感浅色 / 暗夜玻璃双模式界面，严守 R_inner = R_outer - padding 同心圆角。'
      },
      {
        id: 'sk-dribbble',
        code: 'Skill',
        badge: '已安装 Skill',
        name: 'dribbble-web-styles',
        sub: '~/.gemini/config/skills/dribbble-web-styles/SKILL.md',
        desc: '优先从本地 5,179 件 Dribbble 作品与 5 大界面参考站中检索最贴切 Dashboard / SaaS 真实界面布局并按图复刻。',
        prompt: '请先调用 dribbble-web-styles 的 atlas.py 检索本地已核图 Dashboard 案例，选定布局参考后再编写高完成度界面。'
      },
      {
        id: 'sk-theme-factory',
        code: 'Skill',
        badge: '已安装 Skill',
        name: 'theme-factory',
        sub: '~/.gemini/config/skills/theme-factory/SKILL.md',
        desc: '内置 10 套专业配色与字阶预设，适合快速为文档、幻灯片、报告与展示型落地页统一视觉主题。',
        prompt: '请使用 theme-factory Skill 为当前页面/文档生成一套协调的高对比色彩与字体主题预设。'
      },
      {
        id: 'sk-webapp-testing',
        code: 'Skill',
        badge: '已安装 Skill',
        name: 'webapp-testing & ego-browser',
        sub: '~/.gemini/config/skills/ego-browser/SKILL.md',
        desc: '默认优先通过 ego-browser（Chromium 真人上下文）与 Playwright 脚本完成双端截屏、点击闭环验证与控制台零错检查。',
        prompt: '完成后请使用 ego-browser 在 1440×900 桌面端与 390×844 移动端实测核心交互、检查零横向溢出与零报错并目视核查截图。'
      },
      {
        id: 'repo-hallmark',
        code: 'GitHub',
        badge: '反 AI 模板感',
        name: 'Nutlope / hallmark',
        sub: 'github.com/Nutlope/hallmark',
        desc: '反「AI 廉价模板感」的视觉方向与版式去重设计 Skill，专门消除千篇一律的紫色渐变与均质小卡片堆砌。',
        url: 'https://github.com/Nutlope/hallmark',
        prompt: '参考 Nutlope/hallmark 反模板味准则：删去无意义的均质圆角小卡片、假指标装饰与泛紫渐变，重塑清晰独到的品牌视觉结构。'
      },
      {
        id: 'repo-scroll-world',
        code: 'GitHub',
        badge: '3D 滚动世界',
        name: 'oso95 / scroll-world',
        sub: 'github.com/oso95/scroll-world',
        desc: '把品牌故事做成随滚动推进的 3D 世界镜头落地页，适合沉浸式产品发布与创意工作室首页。',
        url: 'https://github.com/oso95/scroll-world',
        prompt: '参考 oso95/scroll-world 思路，构建随滚动推进镜头景深的叙事型产品首页，并确保移动端流畅降级。'
      },
      {
        id: 'repo-jakub-skills',
        code: 'GitHub',
        badge: '微精工艺',
        name: 'jakubkrehel / skills',
        sub: 'github.com/jakubkrehel/skills',
        desc: '高精微前端工艺 Skill 集合：专注字距、微间距、柔和多层投影与恰到好处的交互微反馈。',
        url: 'https://github.com/jakubkrehel/skills',
        prompt: '参考 jakubkrehel/skills 的微精前端打磨标准：精调字距、边框透明度、多层柔影与按压反馈微动效。'
      },
      {
        id: 'repo-frontend-slides',
        code: 'GitHub',
        badge: 'Web 幻灯片',
        name: 'zarazhangrui / frontend-slides',
        sub: 'github.com/zarazhangrui/frontend-slides',
        desc: '用纯原生 Web/HTML 打造杂志级演示文稿与流畅转场，支持键盘翻页、高清排版与离线分享。',
        url: 'https://github.com/zarazhangrui/frontend-slides',
        prompt: '参考 zarazhangrui/frontend-slides 做法，用单文件 HTML 输出支持键盘方向键切换的杂志级 Web 演示文稿。'
      },
      {
        id: 'repo-diagram-design',
        code: 'GitHub',
        badge: '54 种解释图',
        name: 'cathrynlavery / diagram-design',
        sub: 'github.com/cathrynlavery/diagram-design',
        desc: '54 种编辑级纯 HTML+SVG 概念解释图规范（零廉价阴影、告别粗糙默认 Mermaid 流程图感）。',
        url: 'https://github.com/cathrynlavery/diagram-design',
        prompt: '参考 cathrynlavery/diagram-design 编辑级图表规范，使用纯净扁平矢量 SVG 绘制清晰克制的结构解释图，拒绝杂乱阴影。'
      },
      {
        id: 'repo-archify',
        code: 'GitHub',
        badge: '10 类架构图',
        name: 'tt-a1i / archify',
        sub: 'github.com/tt-a1i/archify',
        desc: '把想法、技术方案或代码库转为 10 类交互式架构图与单页可视化技术导览。',
        url: 'https://github.com/tt-a1i/archify',
        prompt: '参考 tt-a1i/archify 可视化架构导览思路，将系统模块、数据流与交互说明整合成可点击高亮的交互架构图。'
      },
      {
        id: 'repo-cloner',
        code: 'GitHub',
        badge: '网站复刻流',
        name: 'JCodesMore / ai-website-cloner-template',
        sub: 'github.com/JCodesMore/ai-website-cloner-template',
        desc: '系统化拆解并复刻目标网站结构、排版与样式的工程模板，配合看图拆解工作流高效落地。',
        url: 'https://github.com/JCodesMore/ai-website-cloner-template',
        prompt: '采用分区域拆解（顶栏 / Hero / 核心列表 / 交互弹窗 / 页脚）策略逐块复刻目标网站，并逐屏截屏对比纠偏。'
      },
      {
        id: 'repo-taste-pro',
        code: '归档参考',
        badge: '品味与行业色板',
        name: 'Taste Skill 2.5 & UI/UX Pro Max',
        sub: 'Codex 复刻包 archive/ 归档副本',
        desc: '集合 Leonxlnx/Taste Skill 展示页构图品味控制与 nextlevelbuilder/UI-UX Pro Max 行业色板字阶推荐。',
        url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill',
        prompt: '结合 Taste Skill 图文留白节奏与行业色板约束，保证展示型页面的首屏叙事张力与清晰视觉主次。'
      },
      {
        id: 'repo-stitch',
        code: 'Google Labs',
        badge: '已安装集成',
        name: 'google-labs-code / stitch-skills',
        sub: 'extract-design-md + enhance-prompt 已装入全局',
        desc: 'Google Labs 官方设计规范提取与提示词增强技能仓，已完整同步至本地 ~/.gemini/config/skills/。',
        url: 'https://github.com/google-labs-code/stitch-skills',
        prompt: '先用 enhance-prompt 清晰化需求，再用 extract-design-md 锁定设计 Token，最后按母版规范输出代码。'
      },
      {
        id: 'repo-demolab',
        code: 'DeepMind',
        badge: '已安装集成',
        name: 'google-gemini / demolab',
        sub: 'gemini-frontend-design 已装入全局',
        desc: 'Google DeepMind 官方 Gemini 前端设计示例与主技能源仓库（对应 @0xCodila 00 号资源）。',
        url: 'https://github.com/google-gemini/demolab',
        prompt: '遵循 google-gemini/demolab 中的 gemini-frontend-design 原则：聚焦首屏构图、真实数据与克制微交互。'
      }
    ]
  },
  {
    id: 'posts-rules',
    num: '05',
    name: 'X / 抖音 原帖知识库与 7+5 工艺底线',
    short: '原帖与底线规范',
    subtitle: '沉淀全部 6 篇 X 核心视觉原帖、抖音 40 风格来源及可直接粘贴执行的 7+5 工艺与定稿避坑清单',
    items: [
      {
        id: 'rule-craft-75',
        code: '工艺底线',
        badge: '必守 7+5 条',
        name: '7+5 视觉工艺底线（一键约束）',
        sub: 'references/pitfalls-ledger.md',
        desc: '数学同心圆角（R_内 = R_外 − padding）、16/24/32/40 离散尺寸、90/7/3 色彩克制、零冗余英文眉标、零紫蓝塑料感、tabular-nums 与双端真机零溢出。',
        prompt: `# 7+5 视觉工艺与避坑硬约束\n1. 数学同心圆角：R_inner = max(0, R_outer - padding)，禁止内外圆角随手乱写。\n2. 离散尺寸与 4/8px 网格：控件高度与图标严格落于 16/24/32/40px。\n3. 90/7/3 色彩克制：90% 纯净画布、7% 中性层级、3% 单一主焦点强调；严禁 AI 紫蓝渐变与廉价霓虹发光。\n4. 干净单语文案：中文标题上方严禁堆叠无意义全大写英文装饰眉标与假编号。\n5. 数字等宽与原生交互：指标/时间/金额开启 tabular-nums；弹窗优先原生 <dialog closedby="any"> 且关窗焦点回退。\n6. 真机双端验收：交付前实测 1440×900 与 390×844，保证零横向溢出、零控制台报错。`
      },
      {
        id: 'rule-dinggao-5',
        code: '定稿五条',
        badge: '光学动效规范',
        name: '@VaneAILab 定稿 5 条光学动效判断',
        sub: 'x.com/vaneailab · dinggao.design',
        desc: '1.真实物理参照 2.单焦点收色（纯白/深黑+钴蓝） 3.逢 5 节奏造层级 4.k=13 帧率无关指数阻尼 5.动态底字暗色光晕兜底。',
        url: 'https://x.com/vaneailab/status/2129450720747466978',
        previewId: '55-dinggao-optical-motion',
        prompt: window.DINGGAO_CONSTRAINTS_PROMPT
      },
      {
        id: 'post-codila',
        code: 'X 原帖',
        badge: '资源卡复刻',
        name: '@0xCodila · Gemini 4 Neon 11 项设计套件',
        sub: 'x.com/0xCodila/status/2128583831670383051',
        desc: '暖纸衬线标题 + 弹簧叠卡 + 底部磨砂筛选 Dock + 3D 爆炸拆层滑杆弹窗范本（已完整复刻为 53 号母版）。',
        url: 'https://x.com/0xCodila/status/2128583831670383051',
        previewId: '53-codila-design-kit',
        prompt: window.CODILA_FULL_PROMPT
      },
      {
        id: 'post-niko',
        code: 'X 原帖',
        badge: '14 站精选',
        name: '@nikosolenne · 14 个设计师与动效资源站',
        sub: 'x.com/nikosolenne/status/2129697905950720427',
        desc: '精选涵盖实时动效 AI 提词库、顶级落地页画廊、8,586 枚统一网格图标、品牌 Deck 与产品演示录屏工具（已全量收录至第 02 章）。',
        url: 'https://x.com/nikosolenne/status/2129697905950720427',
        prompt: '结合 @nikosolenne 精选资源思路：以 Godly/Landdding 确立版式张力，用 DesignBookmark/Motion in Design 打磨交互，以 Neat Icons 规范统一 24px SVG 图标。'
      },
      {
        id: 'post-xsmryze',
        code: 'X 原帖',
        badge: '协作树 UI',
        name: '@xsmryze · Claude 并行协作树结构',
        sub: 'x.com/xsmryze/status/2122394093972254835',
        desc: '展示多智能体并行分支执行与汇合节点的清晰树状可视化表达，适合 Agent 编排与工作流监视器界面。',
        url: 'https://x.com/xsmryze/status/2122394093972254835',
        prompt: '参考并行协作树可视化模式：用克制细线连接主干与并行子任务节点，清晰呈现运行中/已完成/汇总状态。'
      },
      {
        id: 'post-mirku21',
        code: 'X 原帖',
        badge: '多角色审核',
        name: '@mirku21 · Codex 多角色流程与进度看板',
        sub: 'x.com/mirku21/status/2122797047137092021',
        desc: '多角色分工进度条、独立产出物与人工审核卡并列呈现，适合多 Agent 协同工作台。',
        url: 'https://x.com/mirku21/status/2122797047137092021',
        prompt: '参考多角色 Agent 协作流程界面：分列展示每个角色的独立进度、实时日志与审批确认按钮，保持信息高扫读性。'
      },
      {
        id: 'post-flohoeller',
        code: 'X 原帖',
        badge: '状态机视图',
        name: '@flohoeller · Agent 直角路径状态机',
        sub: 'x.com/flohoeller/status/2124893987332837691',
        desc: '直角正交连线与历史流转边高亮的精密状态机视图，避免杂乱曲线交叉，清晰还原 Agent 决策路径。',
        url: 'https://x.com/flohoeller/status/2124893987332837691',
        prompt: '参考正交状态机界面：使用直角折线连接节点，高亮当前激活路径与历史流转轨迹，未激活分支保持低对比度。'
      }
    ]
  }
];

window.buildEcosystemPrompt = function (group, item, options = {}) {
  const topic = (options.topic || '').trim();
  const base = item.prompt || `请参考 ${item.name}（${item.sub}）完成前端设计实现：${item.desc}`;
  if (!topic) return base;
  return `【目标项目：${topic}】\n${base}\n\n来源参考：${item.name}${item.url ? ` (${item.url})` : ` (${item.sub})`}`;
};
