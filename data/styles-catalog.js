window.GEMINI_DESIGN_STYLES = [
  {
    "id": "57-ledger-treasury-console",
    "code": "极净财务总账",
    "name": "瑞士极净 · 财务现金流与总账审批看板",
    "enName": "Swiss Editorial Treasury & Cashflow Console",
    "category": "dashboard",
    "categoryLabel": "财务与总账中台",
    "isGeminiOriginal": true,
    "dashboardFeatured": true,
    "summary": "高克制瑞士编辑风财务资金中台：极浅暖白画布（#F8F8F6）配纯白卡片与墨黑主数字，内置本月/本季/全年周期切换、SVG 双柱现金流+净额趋势折线、成本中心预算占用条、可筛选可检索的总账审批队列、行内直接审批放行、侧滑凭证抽屉与原生新建付款单弹窗。",
    "bestFor": [
      "现金流双柱趋势图",
      "总账流水与行内审批",
      "侧滑凭证详情抽屉",
      "新建付款单弹窗"
    ],
    "masterRel": "./masters/57-ledger-treasury-console.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/57-ledger-treasury-console.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/SKILL.md",
    "physics": [
      [
        "瑞士极净财务层次",
        "90% 中性纸白与墨黑字形承托账务可读性，仅以翠绿流入、钴蓝研发与琥珀待审做克制语义区分"
      ],
      [
        "圆零等宽账务数字",
        "金额、凭证号与百分比统一开启 lining-nums tabular-nums 与 zero 0，纵向小数位严格齐平"
      ],
      [
        "单屏完整审批闭环",
        "支持待审批付款直接点击放行，同步刷新应付余额、入账状态与侧滑凭证详情"
      ],
      [
        "全端零溢出适配",
        "桌面左侧固定账务视图栏配主区多栏网格，移动端自动折叠侧栏并保持表格平滑横滚"
      ]
    ],
    "swatches": [
      { "label": "纸白画布", "value": "#F8F8F6" },
      { "label": "纯白卡片", "value": "#FFFFFF" },
      { "label": "财务墨黑", "value": "#111315" },
      { "label": "流入翠绿", "value": "#15803D" },
      { "label": "预算钴蓝", "value": "#2563EB" }
    ],
    "guardrails": [
      "所有财务金额与凭证编号严禁使用带斜线零的编程等宽字体，统一使用系统无衬线等宽数字特性",
      "严禁把状态标签做成高饱和彩色大胶囊，采用克制语义文字与轻底色保持审计级阅读体验",
      "每张 KPI 卡保持严格等高对齐，关键变动指标始终放在主数字正下方形成稳定扫视路径"
    ],
    "cssTokens": ":root {\n  --bg-canvas: #F8F8F6; --bg-surface: #FFFFFF; --ink-primary: #111315;\n  --ink-secondary: #525866; --line-soft: #E6E8EC; --accent-green: #15803D;\n  --accent-blue: #2563EB; --accent-amber: #D97706;\n}"
  },
  {
    "id": "58-llm-observability-deck",
    "code": "深空 AI 遥测",
    "name": "深空石板 · AI 模型网关与算力遥测看板",
    "enName": "Obsidian Slate AI Gateway & Telemetry Deck",
    "category": "dashboard",
    "categoryLabel": "AI 算力与遥测中台",
    "isDark": true,
    "isGeminiOriginal": true,
    "dashboardFeatured": true,
    "summary": "面向大模型推理网关的深空石板暗色可观测性控制台：沉稳深石板底色（#0B0F17）配 1px 微光冷灰边框，内置多模型路由分组切换、P50/P95/P99 分位延迟多曲线 SVG 图表、支持拖动调节且带一键智能均衡的多区域推理集群权重面板，以及可按状态过滤的请求追踪表。",
    "bestFor": [
      "P50/P95/P99 分位延迟图",
      "多区域算力权重滑杆",
      "模型路由实时切换",
      "请求 Trace 诊断队列"
    ],
    "masterRel": "./masters/58-llm-observability-deck.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/58-llm-observability-deck.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/SKILL.md",
    "physics": [
      [
        "深空石板防眩光",
        "摒弃刺眼纯黑与廉价紫粉霓虹，采用 #0B0F17 至 #131A26 分层冷石板承载长时监控阅读"
      ],
      [
        "分位延迟同屏对照",
        "冰蓝 P50、钴蓝 P95 与琥珀 P99 三条采样曲线清晰分层，切换模型分组即时重绘曲线与 KPI"
      ],
      [
        "真实流量权重调度",
        "4 个区域集群滑杆支持实时拖拽并自动归一化计算实际流量占比，一键均衡按延迟反比重新分配"
      ],
      [
        "高密度追踪队列",
        "首字延迟、Token 消耗与状态码采用无斜线圆零等宽排布，支持搜索与异常状态快速聚焦"
      ]
    ],
    "swatches": [
      { "label": "深空石板", "value": "#0B0F17" },
      { "label": "卡片层底", "value": "#111827" },
      { "label": "冰青主色", "value": "#38BDF8" },
      { "label": "路由钴蓝", "value": "#3B82F6" },
      { "label": "尾延迟琥珀", "value": "#F59E0B" }
    ],
    "guardrails": [
      "暗色遥测界面严禁滥用大面积霓虹发光外阴影，保持 1px 柔和冷灰描边与清晰文字对比度",
      "所有吞吐速率、延迟毫秒数与费用统一使用普通圆形 0 等宽数字，禁止编程等宽斜线零",
      "交互式权重调节必须即时反馈真实百分比总和，拒绝静态装饰假滑块"
    ],
    "cssTokens": ":root {\n  --bg-canvas: #0B0F17; --bg-surface: #111827; --bg-elevated: #172033;\n  --ink-primary: #F8FAFC; --ink-secondary: #94A3B8; --line-soft: rgba(148,163,184,0.16);\n  --accent-cyan: #38BDF8; --accent-blue: #3B82F6; --accent-amber: #F59E0B;\n}"
  },
  {
    "id": "59-commerce-pulse-workbench",
    "code": "瓷白跨境履约",
    "name": "瓷白晴青 · 跨境电商运营与履约看板",
    "enName": "Porcelain Teal Commerce & Fulfillment Workbench",
    "category": "dashboard",
    "categoryLabel": "电商运营与供应链看板",
    "isGeminiOriginal": true,
    "dashboardFeatured": true,
    "summary": "瓷白底色（#F5F8FA）与晴青主色（#0D9488）构建的全球零售与仓配运营工作台：支持全渠道/独立站/亚太站/欧洲站联动切换，内置海外仓库容负荷侧栏、4 项经营 KPI、全链路购物转化漏斗、核心品类成交占比，以及支持筛选、一键补货 +200 与跨仓调拨建单的 SKU 库存队列。",
    "bestFor": [
      "多渠道经营实时切换",
      "全链路购物转化漏斗",
      "海外仓库容与履约 SLA",
      "SKU 一键补货与调拨"
    ],
    "masterRel": "./masters/59-commerce-pulse-workbench.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/59-commerce-pulse-workbench.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/SKILL.md",
    "physics": [
      [
        "瓷白晴青高辨识度",
        "冷瓷浅底配晴青转化条与暖橙告急提醒，让高转化指标与库存预警在首屏瞬间分离"
      ],
      [
        "逐级漏斗留存可视化",
        "浏览、加购、结算、支付四级条形漏斗直观呈现单步留存率与整体支付转化率"
      ],
      [
        "库存水位即时闭环",
        "点击任意商品的一键补货或右上角发起调拨单，实时刷新可用库存、可售天数与告急 SKU 计数"
      ],
      [
        "克制状态点表达",
        "摒弃多余胶囊堆叠，以 8px 语义圆点 + 清晰中文状态标示告急、在途与充足水位"
      ]
    ],
    "swatches": [
      { "label": "瓷白画布", "value": "#F5F8FA" },
      { "label": "纯白面板", "value": "#FFFFFF" },
      { "label": "晴青主色", "value": "#0D9488" },
      { "label": "深海墨字", "value": "#0F172A" },
      { "label": "告急暖橙", "value": "#EA580C" }
    ],
    "guardrails": [
      "多渠道切换必须同步更新 KPI、漏斗数值、类目占比与库存表，严禁局部假数据不同步",
      "GMV、订单量、SKU 编码与日期编号严格保持圆零等宽数字对齐",
      "补货与新建调拨操作需提供即时的轻量 Toast 反馈与库存重算"
    ],
    "cssTokens": ":root {\n  --bg-canvas: #F5F8FA; --bg-surface: #FFFFFF; --ink-primary: #0F172A;\n  --teal-600: #0D9488; --teal-50: #F0FDFA; --coral-600: #EA580C;\n  --line-soft: #E2EBF0;\n}"
  },
  {
    "id": "60-sprint-roadmap-studio",
    "code": "暖雾研发排期",
    "name": "暖雾极简 · 产品迭代与研发排期看板",
    "enName": "Warm Mist Product Sprint & Roadmap Studio",
    "category": "dashboard",
    "categoryLabel": "研发协作与迭代看板",
    "isGeminiOriginal": true,
    "dashboardFeatured": true,
    "summary": "暖雾石膏浅底（#F5F4F0）配微沉列槽（#ECEAE3）与纯白任务卡的研发协作看板：内置 Sprint 24/25 迭代切换、看板列视图与 10 天时间线甘特视图双模切换、优先级筛选与检索、任务卡一键推进/退回阶段自动重算故事点完成度，以及新建需求弹窗闭环。",
    "bestFor": [
      "4 列研发看板与阶段推进",
      "看板 / 时间线双视图",
      "故事点完成度实时重算",
      "优先级筛选与新建需求"
    ],
    "masterRel": "./masters/60-sprint-roadmap-studio.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/60-sprint-roadmap-studio.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/SKILL.md",
    "physics": [
      [
        "暖雾双层同心列槽",
        "20px 外圆角暖雾列槽内嵌 12px 纯白任务卡，低噪柔和对比确保长时间敏捷排期不疲惫"
      ],
      [
        "双视图同源数据驱动",
        "看板列推进阶段或新建需求后，切换至 10 日时间线视图立即同步反映最新状态与排期色条"
      ],
      [
        "实时故事点燃尽汇总",
        "顶部交付进度条、WIP 在制数与 P0 剩余项随每次阶段推进自动重新计算并平滑过渡"
      ],
      [
        "轻盈低噪卡片信息",
        "单卡仅保留编号模块、优先级、标题、负责人与故事点，底部提供明确退回与推进动作"
      ]
    ],
    "swatches": [
      { "label": "暖雾画布", "value": "#F5F4F0" },
      { "label": "列槽浅石", "value": "#ECEAE3" },
      { "label": "纯白任务卡", "value": "#FFFFFF" },
      { "label": "动作钴蓝", "value": "#2563EB" },
      { "label": "炭墨正文", "value": "#18181B" }
    ],
    "guardrails": [
      "保持列槽外圆角与内部卡片圆角满足同心数学关系（R_inner ≈ R_outer - padding）",
      "优先级标识仅用精炼 P0/P1/P2 语义文字色，不在每张任务卡上堆砌花哨标签胶囊",
      "移动端下 4 列自动优雅折行为单列流，时间线视图支持横向平滑滚动且页面无全局溢出"
    ],
    "cssTokens": ":root {\n  --bg-canvas: #F5F4F0; --bg-column: #ECEAE3; --bg-surface: #FFFFFF;\n  --ink-primary: #18181B; --cobalt-600: #2563EB; --line-soft: #E4E2DA;\n}"
  },
  {
    "id": "56-airy-aura-gateway",
    "code": "光晕空气极简",
    "name": "冰蓝光晕 · 悬浮胶囊与微动效官网",
    "enName": "Airy Aura Pill-Nav & Live Terminal Style",
    "category": "gemini-original",
    "categoryLabel": "冰蓝光晕空气极简",
    "isBlueWhite": true,
    "isGeminiOriginal": true,
    "summary": "提炼自 ai.missher.cn 的空气感纯白/深炭双主题范式：顶部 26% 透明冰蓝×浅青弥散光晕配 8.5% 极淡底格、滚动 700ms 丝滑收束成居中磨砂胶囊的悬浮顶栏、右侧多 Tab 流式代码终端卡与统一 1px 细线 2×2 活组件 Bento（轮播胶囊 / 呼吸绿盾 / 蓝紫进度导轨 / 重叠圆标），以克制动效代替大段文字。",
    "bestFor": [
      "滚动收束胶囊顶栏",
      "多 Tab 流式终端卡",
      "细线 2×2 活组件 Bento",
      "纯白 / 深炭双主题"
    ],
    "masterRel": "./masters/56-airy-aura-gateway.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/56-airy-aura-gateway.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/SKILL.md",
    "physics": [
      [
        "顶部弥散光晕",
        "纯白 #FFFFFF（暗色 #1E1E1E）画布叠加 26% 冰蓝/浅青径向光晕与 8.5% 56px 极淡网格，向下自然融白"
      ],
      [
        "滚动胶囊变形",
        "首屏全宽透明顶栏，滚动超过 24px 后以 700ms cubic-bezier(0.16,1,0.3,1) 平滑收束为居中磨砂圆胶囊"
      ],
      [
        "流式互动终端",
        "右侧 22px 圆角白卡内置 4 Tab 滑动彩条、200 OK 绿点、逐行流式代码入场与悬停自动暂停轮播"
      ],
      [
        "低噪活组件 Bento",
        "统一 24px 外圆角 + 1px #E8E8E8 内分割 7/5 与 5/7 非对称网格，靠轮播药丸、呼吸绿环与蓝紫进度轨表达信息"
      ]
    ],
    "swatches": [
      { "label": "纯白画布", "value": "#FFFFFF" },
      { "label": "深炭暗底", "value": "#1E1E1E" },
      { "label": "晴空主蓝", "value": "#3EA4EC" },
      { "label": "光晕薰紫", "value": "#8B5CF6" },
      { "label": "状态翡翠", "value": "#009767" }
    ],
    "guardrails": [
      "严禁把顶部光晕拉成刺眼高饱和渐变，严格压低至 25% 透明（暗色 14%）并保持下方大面积纯白呼吸感",
      "主视觉蓝紫渐变仅限 Hero 一处核心词组使用，其余标题、分割线与卡片坚持中性黑白灰秩序",
      "严禁在 Bento 格内堆砌长段文字，每个单元格只保留编号 + 短标题 + 一行副标 + 一枚克制微动效组件",
      "全动画统一使用 cubic-bezier(0.16, 1, 0.3, 1) 并完整兼容 prefers-reduced-motion 与键盘 Tablist 导航"
    ],
    "cssTokens": ":root {\n  --background: #FFFFFF; --foreground: #0A0A0A; --card: #FFFFFF;\n  --muted: #F5F5F5; --muted-foreground: #606060; --border: #E8E8E8;\n  --primary: #3EA4EC; --violet: #8B5CF6; --success: #009767;\n  --accent-grad: linear-gradient(90deg, #60A5FA 0%, #A78BFA 50%, #A855F7 100%);\n  --ease-expo: cubic-bezier(0.16, 1, 0.3, 1);\n}\nhtml.dark {\n  --background: #1E1E1E; --card: #242426; --foreground: #F3F3F3;\n  --border: rgba(255,255,255,0.085); --primary: #4CA9FF; --success: #00BB7F;\n}"
  },
  {
    "id": "53-codila-design-kit",
    "code": "0xCodila 资源卡",
    "name": "Gemini 4 Neon · 11 项资源卡与 3D 拆层展台",
    "enName": "Codila Design Kit 00-10 & 3D Layer Inspector",
    "category": "tactile-layout",
    "categoryLabel": "暖纸触感与 3D 拆层",
    "isGeminiOriginal": true,
    "summary": "复刻 @0xCodila 爆款设计套件展台：暖白纸面（#F3F2EE）配 Instrument Serif 衬线斜体主标、弹簧叠卡与 Bento 网格双视图切换、底部磨砂筛选 Dock，内置 00–10 全部 11 项真实 Google 官方设计资源与原生 <dialog> 3D 四层爆炸拆解滑杆（Rotate / Separate）及一键组合提示词。",
    "bestFor": [
      "11 项 Google 官方资源",
      "3D 爆炸拆层滑杆",
      "弹簧叠卡与 Bento 切换",
      "暖白衬线编辑风"
    ],
    "masterRel": "./frontend-design-skill/examples/codila-design-kit/index.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/frontend-design-skill/examples/codila-design-kit/index.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/workflows/01-image-tweet-cloning.md",
    "physics": [
      [
        "同心纸感叠卡",
        "30px 外圆角 − 14px 内边距 = 16px 内圆角，三层弹簧位移叠卡支持键盘与按钮翻阅"
      ],
      [
        "3D 拆层检查器",
        "原生 <dialog closedby=\"any\"> 内置 preserve-3d 四层舞台，支持鼠标拖拽与 Rotate / Separate 双滑杆实时透视"
      ],
      [
        "底部磨砂 Dock",
        "固定悬浮毛玻璃胶囊按 Everything / Skill / DESIGN.md / Prompts / Web / Media 实时筛选并计数"
      ],
      [
        "真实闭环装配",
        "每卡附真实官方外链、单项提示词终端盒与 11 项完整组合提示词一键复制，关闭弹窗焦点精准回退"
      ]
    ],
    "swatches": [
      { "label": "暖纸画布", "value": "#F3F2EE" },
      { "label": "纯白卡面", "value": "#FFFFFF" },
      { "label": "编辑墨黑", "value": "#141518" },
      { "label": "钴蓝点缀", "value": "#2563EB" },
      { "label": "淡冰蓝窗", "value": "#E8F0FE" }
    ],
    "guardrails": [
      "保留 90% 暖白纸面与深墨单色秩序，严禁堆叠廉价渐变与冗余装饰眉标",
      "所有弹窗使用原生 <dialog> + showModal() + Safari fallback，关闭后焦点必须回退触发元素",
      "移动端叠卡位移严格收口在 390px 视口内，确保零横向溢出"
    ],
    "cssTokens": ":root {\n  --bg: #F3F2EE; --surface: #FFFFFF; --ink: #141518; --blue: #2563EB;\n  --r-card: 30px; --pad-card: 14px; --r-inner: 16px;\n  --font-serif: \"Instrument Serif\", Georgia, serif;\n}"
  },
  {
    "id": "54-employee-roster-dashboard",
    "code": "员工排班看板",
    "name": "浅蓝白 · 员工排班与缺勤审批看板",
    "enName": "Employee Roster & Planned Absences Dashboard",
    "category": "dashboard",
    "categoryLabel": "浅蓝白排班工作台",
    "isBlueWhite": true,
    "dashboardFeatured": true,
    "summary": "基于 Dribbble Outcrowd 排班经典结构打造的真实可交互 HR 工作台：左侧图标轨 + 顶部胶囊导航，首屏直出 Dec 1–17 员工缺勤时间轴、周末斜纹阴影与蓝色今日虚线，支持四类请假胶囊 / 部门 / 状态 / 搜索实时联动、点击缺勤条在线审批、新增排班弹窗与右下 AI 排班助手。",
    "bestFor": [
      "首屏排班时间轴",
      "四类请假实时筛选",
      "点击缺勤条在线审批",
      "浅蓝白现代 SaaS"
    ],
    "masterRel": "./frontend-design-skill/examples/employee-roster/index.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/frontend-design-skill/examples/employee-roster/index.html",
    "skillRef": "~/.gemini/config/skills/dribbble-web-styles/SKILL.md",
    "physics": [
      [
        "首屏高密清晰",
        "一打开即呈现完整 Dec 1–17 排班矩阵与统计条，不浪费半屏放营销 Banner"
      ],
      [
        "四色语义色条",
        "Vacation 翠绿、Paid Leave 紫罗兰、Sick Leave 钴蓝、Remote 石墨黑配高对比状态胶囊"
      ],
      [
        "实时多维联动",
        "点击任意类型胶囊、部门、状态或搜索框同步更新可见行数、今日离岗数与待审批统计"
      ],
      [
        "审批焦点闭环",
        "点击任意员工或缺勤条弹出原生审批 <dialog>，切换 Approved/Pending 重渲染后焦点精准回到原条"
      ]
    ],
    "swatches": [
      { "label": "浅蓝白底", "value": "#F6F8FC" },
      { "label": "纯白卡面", "value": "#FFFFFF" },
      { "label": "今日晴蓝", "value": "#2563EB" },
      { "label": "年假翠绿", "value": "#10B981" },
      { "label": "带薪紫调", "value": "#8B5CF6" }
    ],
    "guardrails": [
      "2 天短缺勤条必须保留状态徽章完整可见，仅对左侧类型文字做省略截断",
      "移动端宽时间轴包裹在独立横向滚动容器内，整页严格零横向溢出",
      "禁止使用假静态筛选项，每个开关和下拉都必须真实重算表格与计数"
    ],
    "cssTokens": ":root {\n  --bg: #F6F8FC; --surface: #FFFFFF; --well: #F0F4FA;\n  --blue: #2563EB; --ink: #0F172A; --r-card: 22px; --r-inner: 14px;\n}"
  },
  {
    "id": "55-dinggao-optical-motion",
    "code": "定稿光学动效",
    "name": "定稿 Dinggao · 光学液态玻璃与物理动效实验室",
    "enName": "Dinggao Optical Liquid Glass & Physics Motion Lab",
    "category": "gemini-original",
    "categoryLabel": "定稿物理与光学动效",
    "isBlueWhite": true,
    "isGeminiOriginal": true,
    "summary": "严格落地 @VaneAILab 与 dinggao.design 五条定稿设计判断的零依赖 Canvas 光学动效实验室：同页集成 01 液态玻璃折射悬浮 Dock（k=13 指数阻尼跟手 + RGB 色散 + 5s 自动巡航）、02 磁力游标精密刻度尺（逢 5 加长加亮 + 两端渐隐 + tabular-nums）与 03 深黑舞台 AI 思考流体环（暗色径向光晕文字兜底）。",
    "bestFor": [
      "定稿 5 条光学判断",
      "k=13 指数阻尼 Dock",
      "逢 5 磁力游标刻度尺",
      "深黑 AI 流体与光晕兜底"
    ],
    "masterRel": "./frontend-design-skill/examples/dinggao-motion-lab/index.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/frontend-design-skill/examples/dinggao-motion-lab/index.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/dinggao-optical-motion.md",
    "physics": [
      [
        "单焦点收色",
        "纯白 (#FFFFFF) 或纯黑 (#050608) 舞台 + 冰蓝到钴蓝 (#60A5FA → #2563EB) 单一视觉焦点，彻底去紫蓝霓虹味"
      ],
      [
        "指数阻尼跟手",
        "帧率无关 alpha = 1 - exp(-13 * dt) 物理跟随，快甩不跳变，闲置平滑回到 5 秒无缝循环"
      ],
      [
        "节奏制造层级",
        "刻度逢 5 加长加亮、两端平滑渐隐，数字统一等宽 tabular-nums 绝不抖宽"
      ],
      [
        "动态底字兜底",
        "压在动态流体与折光玻璃上的文字强制垫一层轻柔暗色径向光晕，清晰度永远高于炫技"
      ]
    ],
    "swatches": [
      { "label": "纯白舞台", "value": "#FFFFFF" },
      { "label": "微冷白面", "value": "#F8F9FB" },
      { "label": "深黑舞台", "value": "#050608" },
      { "label": "主焦点钴蓝", "value": "#2563EB" },
      { "label": "冰蓝高光", "value": "#60A5FA" }
    ],
    "guardrails": [
      "严禁使用 AI 廉价紫蓝渐变、七彩霓虹外发光与多余卡片外框",
      "全动画尊重 prefers-reduced-motion，提供 0.5× / 1× / 1.5× 节奏倍率与一键复制 AI 约束",
      "Canvas 必须按 DPR 高清缩放，禁止拉伸模糊"
    ],
    "cssTokens": ":root {\n  --white: #FFFFFF; --cool: #F8F9FB; --black: #050608;\n  --cobalt: #2563EB; --ice: #60A5FA;\n  --damping: \"1 - Math.exp(-13 * dt)\";\n}"
  },
  {
    "id": "50-pure-sky-nav90-suite",
    "code": "晴白 90% 顶栏",
    "name": "晴白纯结构 · 90% 真圆顶栏看板（A/C/D）",
    "enName": "Pure Sky-White 90% Pill Nav Dashboard",
    "category": "dashboard",
    "categoryLabel": "晴白纯结构看板",
    "isBlueWhite": true,
    "dashboardFeatured": true,
    "summary": "纯白画布（#FFFFFF）× 极净淡天蓝（#F0F7FF）× 炭黑锚点（#111827），零渐变、零毛玻璃、零 3D；统一思源黑体与 16/24/32/40 尺寸档位，内置 A（三段居中真圆胶囊）、C（纯白细边真圆大胶囊）、D（左右双浮岛）三套 90% 顶栏实时切换，卡片内部内容严格对齐 90% 左右参考线。",
    "bestFor": [
      "晴白极简后台",
      "90% 真圆胶囊导航",
      "零渐变纯结构",
      "思源黑体严格对齐"
    ],
    "masterRel": "./masters/50-pure-sky-nav90-suite.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/50-pure-sky-nav90-suite.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/pure-sky-structural.md",
    "physics": [
      [
        "纯结构零特效",
        "100% 平涂纯色分层（#FFFFFF / #F0F7FF / #111827），严禁渐变、毛玻璃与 3D 阴影"
      ],
      [
        "真半圆胶囊",
        "矩形卡保留 squircle，所有 9999px 胶囊与 90% 顶栏强制 corner-shape: round 保持真半圆"
      ],
      [
        "同心与对齐",
        "24px 外圆角 − 16px 内边距 = 8px 内圆角；顶栏与下方所有卡片内部文字严格共用 90% 左右参考线"
      ],
      [
        "去方框文字",
        "全部图标采用 40×40px 纯矢量 SVG，状态与增幅改用色点加纯净文字，杜绝方框套字"
      ]
    ],
    "swatches": [
      { "label": "纯白画布", "value": "#FFFFFF" },
      { "label": "淡天蓝面", "value": "#F0F7FF" },
      { "label": "主晴蓝", "value": "#2563EB" },
      { "label": "天蓝中阶", "value": "#7BB6FC" },
      { "label": "深炭黑锚", "value": "#111827" }
    ],
    "guardrails": [
      "严禁添加任何 linear-gradient / radial-gradient / backdrop-filter 或灰脏底色",
      "禁止使用方框套字母或方框套状态文字，全部以纯矢量图标与色点文字替代",
      "所有尺寸收敛在 16/24/32/40px，间距严守 4/8px 倍数，统一思源黑体与 tabular-nums"
    ],
    "cssTokens": ":root {\n  --font-sans: \"Source Han Sans SC\", \"Noto Sans SC\", sans-serif;\n  --bg: #FFFFFF; --surface: #F0F7FF; --line: #E3EEFC;\n  --accent: #2563EB; --dark-bg: #111827;\n  --r-stage: 24px; --pad-stage: 16px; --r-stage-inner: 8px;\n}"
  },
  {
    "id": "51-pure-sky-horizontal",
    "code": "晴白横向通栏",
    "name": "晴白纯结构 · 横向通栏极简看板",
    "enName": "Pure Sky-White Horizontal Dashboard",
    "category": "dashboard",
    "categoryLabel": "晴白纯结构看板",
    "isBlueWhite": true,
    "dashboardFeatured": true,
    "summary": "100% 全宽纯白吸顶横栏配晴白纯结构内容区：卡片通过负边距光学对齐让内部文字与顶栏、无框榜单严格共用 0px 误差左右参考线，单色阶蓝白数据条与单块炭黑锚点撑起极致耐看的专业后台感。",
    "bestFor": [
      "100% 全宽横向导航",
      "内部内容光学对齐",
      "淡蓝白极简 SaaS",
      "无框细线榜单"
    ],
    "masterRel": "./masters/51-pure-sky-horizontal.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/51-pure-sky-horizontal.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/pure-sky-structural.md",
    "physics": [
      [
        "内部内容对齐",
        "卡片外框外溢 --pad-card，让卡片内部首字与顶栏品牌、无框榜单完全落于同一条左右参考线"
      ],
      [
        "单色阶克制",
        "摒弃五彩杂色与灰底，仅用纯白、#F0F7FF 淡天蓝、四阶晴蓝与炭黑锚点"
      ],
      [
        "同心与等高",
        "24/16/8px 严格同心嵌套，KPI 四卡与主分析区两卡像素级等高"
      ],
      [
        "iOS 弹簧交互",
        "弹簧滑动分段器、按压微缩、移动端底部圆角拉起原生 <dialog> 详情页"
      ]
    ],
    "swatches": [
      { "label": "纯白画布", "value": "#FFFFFF" },
      { "label": "淡天蓝面", "value": "#F0F7FF" },
      { "label": "主晴蓝", "value": "#2563EB" },
      { "label": "浅天蓝线", "value": "#E3EEFC" },
      { "label": "深炭黑锚", "value": "#111827" }
    ],
    "guardrails": [
      "导航已标明位置时绝不堆砌冗余页面大标题与全大写英文眉标",
      "零渐变、零毛玻璃、零 3D 阴影，依靠留白、字重与纯色明度差分层",
      "行内 16px 图标按首行行高公式严格垂直居中对齐首行文字"
    ],
    "cssTokens": ":root {\n  --font-sans: \"Source Han Sans SC\", \"Noto Sans SC\", sans-serif;\n  --bg: #FFFFFF; --surface: #F0F7FF; --line: #E3EEFC;\n  --accent: #2563EB; --dark-bg: #111827;\n  --sz-16: 16px; --sz-24: 24px; --sz-32: 32px; --sz-40: 40px;\n}"
  },
  {
    "id": "52-pure-sky-vertical",
    "code": "晴白左侧竖栏",
    "name": "晴白纯结构 · 左侧淡蓝竖栏看板",
    "enName": "Pure Sky-White Vertical Sidebar Dashboard",
    "category": "dashboard",
    "categoryLabel": "晴白纯结构看板",
    "isBlueWhite": true,
    "dashboardFeatured": true,
    "summary": "232px 固定淡天蓝左侧竖栏（手机端收起为 iOS 侧滑抽屉）× 右侧纯白高利用率工作台：纯白高亮当前菜单，右侧所有淡蓝卡片内部严格共用左右参考线，适合多模块中后台与桌面控制中心。",
    "bestFor": [
      "左侧淡蓝固定竖栏",
      "多模块管理后台",
      "响应式侧滑抽屉",
      "思源黑体纯结构"
    ],
    "masterRel": "./masters/52-pure-sky-vertical.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/52-pure-sky-vertical.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/pure-sky-structural.md",
    "physics": [
      [
        "淡蓝竖向轨道",
        "232px 固定 #F0F7FF 侧栏 + 1px #E3EEFC 细线分隔，选中项以纯白圆角承托"
      ],
      [
        "光学参考线",
        "右侧舞台全区块内部文字对齐至同一条左右垂直参考线（0px 误差）"
      ],
      [
        "零灰底杂色",
        "全站统一纯白 + 淡天蓝 + 晴蓝单色阶 + 炭黑锚点，彻底告别沉闷灰底"
      ],
      [
        "双端原生手感",
        "960px 以下自动转为顶部极简条 + iOS 侧滑抽屉，全视口零横向溢出"
      ]
    ],
    "swatches": [
      { "label": "纯白画布", "value": "#FFFFFF" },
      { "label": "淡天蓝侧栏", "value": "#F0F7FF" },
      { "label": "主晴蓝", "value": "#2563EB" },
      { "label": "浅蓝高亮", "value": "#DCEBFF" },
      { "label": "深炭黑锚", "value": "#111827" }
    ],
    "guardrails": [
      "侧栏与卡片严禁使用发脏的灰底、渐变或毛玻璃模糊",
      "所有导航项与插件列表使用纯矢量 SVG 图标，拒绝方框内嵌单字",
      "严格遵守 4/8px 间距倍数、16/24/32/40px 尺寸档位与 24/16/8px 同心圆角"
    ],
    "cssTokens": ":root {\n  --font-sans: \"Source Han Sans SC\", \"Noto Sans SC\", sans-serif;\n  --bg: #FFFFFF; --surface: #F0F7FF; --line: #E3EEFC;\n  --accent: #2563EB; --dark-bg: #111827;\n  --r-stage: 24px; --pad-stage: 16px; --r-stage-inner: 8px;\n}"
  },
  {
    "id": "44-blue-white-optical-liquid-glass",
    "code": "蓝白液态玻璃",
    "name": "蓝白光学折射液态玻璃",
    "enName": "Blue-White Optical Liquid Glass",
    "category": "gemini-original",
    "categoryLabel": "蓝白液态玻璃",
    "isBlueWhite": true,
    "dashboardFeatured": true,
    "summary": "白天蓝白色系的真实光学折射液态玻璃：连续超圆角通透壳体叠加 24 阶 smoothstep 乳白羽化层，顶部稳住深海蓝文字锐度、底部真实弯折晴空钴蓝光带，内置 AI 额度与桌面系统监控双场景。",
    "bestFor": [
      "蓝白光学液态玻璃",
      "白天桌面悬浮监控",
      "Web + SwiftUI 双端",
      "减少透明度降级"
    ],
    "masterRel": "./masters/44-blue-white-optical-liquid-glass.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/44-blue-white-optical-liquid-glass.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "光学折光",
        "连续超圆角 30px + 底部钴蓝青光带折光边缘与纯白顶光边"
      ],
      [
        "乳白羽化",
        "24 阶 smoothstep 顶部乳白稳字、底部高透折光的纵向渐变"
      ],
      [
        "纯净图表",
        "数据柱条与 64 日蓝白热力格零玻璃叠加，保证数字极度锐利"
      ],
      [
        "交互控制",
        "AI / 桌面监控双视图 + 3 套蓝白光带壁纸 + 通透度滑块"
      ]
    ],
    "swatches": [
      {
        "label": "晴空浅底",
        "value": "#DFECFF"
      },
      {
        "label": "乳白羽化",
        "value": "#FFFFFF"
      },
      {
        "label": "折射钴蓝",
        "value": "#0A6CFF"
      },
      {
        "label": "冰蓝青光",
        "value": "#38BDF8"
      },
      {
        "label": "深海蓝墨",
        "value": "#0B1B3A"
      }
    ],
    "guardrails": [
      "必须保持顶部乳白羽化不透明度 ≥ 0.84，确保 #0B1B3A 深海蓝文字清晰无灰雾",
      "外框严禁使用尖角弹窗箭头 Path，必须用标准连续超圆角才能呈现自然折光",
      "内部柱状图与热力矩阵绝不套用模糊玻璃，保留纯净矢量对比度"
    ],
    "cssTokens": ":root {\n  --ink: #0B1B3A; --azure: #0A6CFF; --cyan: #38BDF8;\n  --feather: 0.72; --blur: 22px;\n}"
  },
  {
    "id": "45-azure-water-drop-glass",
    "code": "晴海凝露",
    "name": "晴海凝露液态玻璃工作台",
    "enName": "Azure Water-Drop Liquid Glass",
    "category": "gemini-original",
    "categoryLabel": "蓝白液态玻璃",
    "isBlueWhite": true,
    "dashboardFeatured": true,
    "summary": "水滴曲面高光与蓝白立体折射透镜融合：顶部 2px 镜面白边 + 底部淡蓝内折射、32/20px 同心圆角胶囊、圆拱晴海蓝微控面板及「轻雾 / 凝露 / 水晶厚镜」三档实时切换。",
    "bestFor": [
      "蓝白液态玻璃工作台",
      "水滴曲面高光",
      "三档玻璃厚度",
      "现代消费级面板"
    ],
    "masterRel": "./masters/45-azure-water-drop-glass.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/45-azure-water-drop-glass.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "水滴内折",
        "inset 0 2px #FFF 顶聚光 + inset 0 -3px 10px 淡蓝底内折光"
      ],
      [
        "三档厚镜",
        "轻雾 14px / 凝露 24px / 水晶厚镜 32px 一键切换玻璃通透感"
      ],
      [
        "圆拱焦点",
        "晴海蓝立体圆拱卡片承载触感开关，85% 画面保持晶透纯白"
      ],
      [
        "同心弧度",
        "外卡 32px 包裹内卡 20px，视觉柔和饱满"
      ]
    ],
    "swatches": [
      {
        "label": "晴海浅雾",
        "value": "#E3F0FF"
      },
      {
        "label": "凝露透白",
        "value": "#FFFFFF"
      },
      {
        "label": "晴海主蓝",
        "value": "#0D74FF"
      },
      {
        "label": "水滴冰青",
        "value": "#38BDF8"
      },
      {
        "label": "深蓝墨字",
        "value": "#0B1F42"
      }
    ],
    "guardrails": [
      "阴影采用通透海蓝弥散影，彻底告别发脏的灰黑阴影",
      "玻璃卡片背景保持高亮度蓝白，切忌叠加过深灰底导致画面浑浊",
      "内卡边框使用纯白 1px 细描边强化水滴剔透边界"
    ],
    "cssTokens": ":root {\n  --ink: #0B1F42; --blue: #0D74FF; --sky: #38BDF8; --blur: 24px;\n}"
  },
  {
    "id": "46-sapphire-crystal-menubar",
    "code": "晶钻蓝白",
    "name": "蓝白晶钻悬浮中台",
    "enName": "Sapphire Crystal Liquid Glass Dashboard",
    "category": "gemini-original",
    "categoryLabel": "蓝白液态玻璃",
    "isBlueWhite": true,
    "dashboardFeatured": true,
    "summary": "专为完整 Web 中台打造的 80% 居中液态玻璃顶栏 × 蓝白晶钻 Bento 看板：高通透白蓝玻璃承载纯矢量蓝青柱图与实时审批节点流，支持总览 / 算力 / 审计三态无缝切换。",
    "bestFor": [
      "蓝白玻璃全屏中台",
      "80% 悬浮液态顶栏",
      "纯矢量数据看板",
      "多视图实时切换"
    ],
    "masterRel": "./masters/46-sapphire-crystal-menubar.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/46-sapphire-crystal-menubar.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "80% 悬浮栏",
        "居中 80% 液态玻璃胶囊顶栏，双侧留出蓝白柔光呼吸感"
      ],
      [
        "晶钻 Bento",
        "26px 晶钻玻璃卡 + 1.5px 纯白亮边 + 淡蓝内折射底光"
      ],
      [
        "纯矢量图表",
        "图表内槽采用高对比纯白微透基底，柱条渐变锐利可读"
      ],
      [
        "三态中台",
        "核心总览 / 算力调度 / 安全审计实时刷新指标与趋势"
      ]
    ],
    "swatches": [
      {
        "label": "冰蓝画布",
        "value": "#EDF4FF"
      },
      {
        "label": "晶钻白透",
        "value": "#FFFFFF"
      },
      {
        "label": "宝石主蓝",
        "value": "#155EEF"
      },
      {
        "label": "晴空亮青",
        "value": "#0EA5E9"
      },
      {
        "label": "深海蓝墨",
        "value": "#0A1D3D"
      }
    ],
    "guardrails": [
      "数据指标卡片同排严格等高对齐，数值强制等宽 tabular-nums",
      "80% 居中顶栏在手机端自动舒展为 100% 宽度并保持零横向溢出",
      "玻璃背景与内部图表清晰分层，避免视觉粘连"
    ],
    "cssTokens": ":root {\n  --ink: #0A1D3D; --sapphire: #155EEF; --cyan: #0EA5E9;\n}"
  },
  {
    "id": "47-algorithmic-art-studio",
    "code": "算法艺术",
    "name": "生成式算法艺术工作台",
    "enName": "Algorithmic Generative Art Studio",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "isDark": true,
    "isGeminiOriginal": true,
    "summary": "纯原生 HTML5 Canvas 确定性伪随机种子驱动的实时计算美学实验室：内置有机湍流、量子谐振、递归低语、力场动力学与随机结晶 5 种数学引擎，支持 Seed 步进、三轴滑块调参、光标引力扰动与高清 PNG 导出。",
    "bestFor": [
      "生成式视觉主视觉",
      "参数化算法艺术实验室",
      "可交互 Canvas 作品集"
    ],
    "masterRel": "./masters/47-algorithmic-art-studio.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/47-algorithmic-art-studio.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/algorithmic-theme-canvas.md",
    "physics": [
      ["确定性随机", "mulberry32 种子发生器，任意 Seed 可 100% 复现画面"],
      ["五套算法", "噪声流场 / 量子相位干涉 / 黄金分形 / 偶极力场 / 松弛晶格"],
      ["实时调制", "密度、频率、流速与 4 套光谱色板即时响应指针引力"],
      ["原生输出", "零外部依赖纯 Canvas 2D 渲染 + 一键导出高清 PNG"]
    ],
    "swatches": [
      { "label": "深空画布", "value": "#060B17" },
      { "label": "磨砂侧栏", "value": "#131721" },
      { "label": "冰蓝高光", "value": "#38BDF8" },
      { "label": "钴蓝主光", "value": "#0A6CFF" },
      { "label": "星光纯白", "value": "#EAF4FF" }
    ],
    "guardrails": [
      "必须使用真实数学方程与 Canvas 实时演化，严禁放静态图片假装生成艺术",
      "保持左侧参数控制台克制深沉，让 16:10 实时画布占据绝对视觉主角"
    ],
    "cssTokens": ":root {\n  --bg: #0B0D13; --panel: rgba(19,23,33,0.88); --accent: #4E9BFF; --ink: #F5F7FA;\n}"
  },
  {
    "id": "48-theme-factory-studio",
    "code": "十色换肤",
    "name": "十色主题换肤工厂",
    "enName": "10-Theme Live Token Workbench",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "isGeminiOriginal": true,
    "summary": "内置 10 套经过视觉对比度校验的专业配色与字阶预设（极地霜蓝、深海蓝青、科技电光蓝、林冠森绿、植物温室、沙漠玫瑰、黄金时刻、落日大道、午夜星云、现代极简灰），点击即刻全页换肤并同步输出 :root CSS 变量。",
    "bestFor": [
      "多品牌主题设计系统",
      "演示与产品一键换肤",
      "高对比度色板变量台"
    ],
    "masterRel": "./masters/48-theme-factory-studio.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/48-theme-factory-studio.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/algorithmic-theme-canvas.md",
    "physics": [
      ["十套色系", "覆盖极地霜蓝、深海蓝青、森绿、沙漠玫瑰与午夜星云等 10 组预设"],
      ["实时换肤", "CSS 自定义属性驱动全页背景、卡片、柱图与按钮 260ms 平滑过渡"],
      ["色板直取", "每组 4 枚语义色块支持单击即复制 Hex 与整段 :root 变量"],
      ["对比保障", "全部 10 组主题均通过高可读性文本对比度校验"]
    ],
    "swatches": [
      { "label": "极地冰蓝", "value": "#D4E4F7" },
      { "label": "钢蓝主色", "value": "#4A6FA5" },
      { "label": "深海蓝青", "value": "#2D8B8B" },
      { "label": "林冠森绿", "value": "#2D4A2B" },
      { "label": "落日焦橙", "value": "#E76F51" }
    ],
    "guardrails": [
      "每次只锁定一套完整主题色板，绝不把多套色系的强调色混拼在同一界面",
      "保持语义变量命名清晰（--bg / --surface / --well / --ink / --accent）便于全站一键换肤"
    ],
    "cssTokens": ":root {\n  --t-bg: #FAFAFA; --t-surface: #FFFFFF; --t-ink: #1A2B44; --t-accent: #4A6FA5;\n}"
  },
  {
    "id": "49-canvas-visual-philosophy",
    "code": "画廊哲学",
    "name": "画廊视觉哲学海报台",
    "enName": "Gallery Visual Philosophy Studio",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "isGeminiOriginal": true,
    "summary": "遵循“90% 空间构图张力 + 10% 精炼文字”的博物馆级平面视觉工作台：支持具体诗粗野海报、Albers 色域交互语言、模拟胶片沉思、有机生长系统与瑞士几何静默 5 套视觉宣言实时切换与画幅编辑。",
    "bestFor": [
      "品牌宣言与主视觉海报",
      "展览与画册级官网首屏",
      "非模板化空间排版实验"
    ],
    "masterRel": "./masters/49-canvas-visual-philosophy.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/49-canvas-visual-philosophy.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/algorithmic-theme-canvas.md",
    "physics": [
      ["视觉占比", "90% 空间形式、色域与负空间 + 10% 极简精炼文字"],
      ["五大哲学", "具体诗 / 色域交互 / 胶片沉思 / 有机系统 / 瑞士几何静默"],
      ["画幅切换", "支持 3:4 竖版海报、16:10 宽屏首屏与 1:1 社交方卡实时编辑"],
      ["克制排版", "拒绝长段说明与堆砌小卡片，靠构图重量与对齐传递信息"]
    ],
    "swatches": [
      { "label": "画廊暖纸", "value": "#F4EFE6" },
      { "label": "具体诗朱红", "value": "#D9381E" },
      { "label": "色域深蓝", "value": "#1B3B5A" },
      { "label": "色域暖金", "value": "#F4D35E" },
      { "label": "瑞士纯墨", "value": "#111110" }
    ],
    "guardrails": [
      "严禁将画面切碎成均等的 SaaS 圆角小卡片，必须保留大块负空间与主视觉张力",
      "文字作为精炼视觉锚点存在，绝不堆砌冗长营销段落或无意义装饰标签"
    ],
    "cssTokens": ":root {\n  --paper: #F4EFE6; --vermilion: #D9381E; --albers-blue: #1B3B5A; --ink: #111110;\n}"
  },
  {
    "id": "24-dark-optical-liquid-glass",
    "code": "液态玻璃",
    "name": "暗调光学折射液态玻璃",
    "enName": "Dark Optical Refractive Liquid Glass",
    "category": "dark",
    "categoryLabel": "光学液态玻璃",
    "dashboardFeatured": true,
    "summary": "macOS 26+ 解析级连续超圆角 .glassEffect(.clear) 光学折射液态玻璃：底部边缘真实弯折壁纸光带，上方叠加 24 阶 smoothstep 暗色羽化层稳住文字与图表锐度，内置 AI 额度监控与 MacHelper 系统监控双场景实景。",
    "bestFor": [
      "桌面悬浮监控面板",
      "暗调光学折射液态玻璃",
      "Web + SwiftUI 双端复刻",
      "减少透明度无障碍降级"
    ],
    "masterRel": "./masters/24-dark-optical-liquid-glass.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/24-dark-optical-liquid-glass.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/dark-optical-liquid-glass.md",
    "physics": [
      [
        "原生折射",
        "RoundedRectangle(24, .continuous) + .glassEffect(.clear)（禁用尖角 Path 与 .regular）"
      ],
      [
        "暗色羽化",
        "24 阶 smoothstep 纵向暗透渐变，顶部稳字、底部透光折射"
      ],
      [
        "分层克制",
        "内卡 56% 暗透 + 0.5pt 顶高光边，图表柱条与热力格纯净无玻璃"
      ],
      [
        "双端配方",
        "同时支持 Web 光学磨砂折射与 macOS 26+ SwiftUI 原生落地"
      ]
    ],
    "swatches": [
      {
        "label": "深空壁纸底",
        "value": "#07080F"
      },
      {
        "label": "羽化深炭顶",
        "value": "#0A0B10"
      },
      {
        "label": "暗透内卡层",
        "value": "#151720"
      },
      {
        "label": "折光银蓝高光",
        "value": "#C7D2FE"
      },
      {
        "label": "状态翠绿",
        "value": "#22E556"
      }
    ],
    "guardrails": [
      "严禁使用带尖角箭头的自定义 Path 套原生液态玻璃，必须用标准连续超圆角 RoundedRectangle",
      "SwiftUI 中用 .glassEffect(.clear) 搭配独立底层暗色填充，避免 .regular.tint(.black) 变灰发闷",
      "内部数据柱条与热力小格绝不叠加玻璃特效，且完整支持减少透明度无障碍降级"
    ],
    "cssTokens": ":root {\n  --glass-blur: blur(22px) saturate(185%) brightness(1.06);\n  --card-bg: rgba(15, 16, 22, 0.56); --rim-top: rgba(255,255,255,0.28);\n  --r-shell: 28px; --r-card: 16px;\n}",
    "isGeminiOriginal": true
  },
  {
    "id": "41-gemini-porcelain-cobalt",
    "code": "青花蓝白",
    "name": "青花瓷钴蓝釉白",
    "enName": "Qinghua Cobalt Porcelain",
    "category": "gemini-original",
    "categoryLabel": "蓝白纯净系",
    "isBlueWhite": true,
    "summary": "白釉如雪、钴蓝如墨的高级东方蓝白：纯白瓷面配双圈钴蓝微边、苏麻离青/深霁蓝/淡描青花三档蓝度切换与深钴蓝数据锚点卡，彻底告别廉价互联网蓝白。",
    "bestFor": [
      "高端蓝白品牌官网",
      "知识与文化工作台",
      "艺韵蓝白看板",
      "三档青花色温"
    ],
    "masterRel": "./masters/41-gemini-porcelain-cobalt.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/41-gemini-porcelain-cobalt.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "瓷釉双边",
        "1.5px 钴蓝细框内嵌 3px 淡蓝弦纹内环，层次精致耐看"
      ],
      [
        "矿物蓝阶",
        "#F5F8FD 雪白胎底 + #FFFFFF 纯白釉面 + #163E9C 苏麻离钴蓝"
      ],
      [
        "明暗锚点",
        "纯白浅卡与深钴蓝图表槽交替，主视觉一眼聚焦"
      ],
      [
        "字体搭配",
        "典雅中文衬线大标题 + tabular-nums 等宽数据读数"
      ]
    ],
    "swatches": [
      {
        "label": "雪白瓷底",
        "value": "#F5F8FD"
      },
      {
        "label": "纯白釉面",
        "value": "#FFFFFF"
      },
      {
        "label": "水洗淡蓝",
        "value": "#E7EFFB"
      },
      {
        "label": "苏麻离青",
        "value": "#163E9C"
      },
      {
        "label": "钴蓝墨字",
        "value": "#0F1E42"
      }
    ],
    "guardrails": [
      "严禁使用刺眼电光蓝或高饱和渐变背景，坚守矿物钴蓝沉稳发色",
      "深钴蓝大色块仅保留 1 处核心视觉锚点，整页 85%+ 维持洁净白釉呼吸感",
      "双圈瓷边内环透明度控制在 8% 以内，避免显得繁杂"
    ],
    "cssTokens": ":root {\n  --porcelain: #F5F8FD; --glaze: #FFFFFF; --wash: #E7EFFB;\n  --cobalt: #163E9C; --ink: #0F1E42;\n}"
  },
  {
    "id": "42-gemini-alpine-aerospace",
    "code": "航空蓝白",
    "name": "阿尔卑斯航空精密蓝白",
    "enName": "Alpine Aero Blue-White",
    "category": "gemini-original",
    "categoryLabel": "蓝白纯净系",
    "isBlueWhite": true,
    "dashboardFeatured": true,
    "summary": "高海拔雪白画布 × 精密 1px 瑞士细线 × #0062FF 航电遥测蓝：零模糊、零塑料重影，内置全球骨干网/亚太/欧洲三区实时曲线、四格指标条与节点航线表。",
    "bestFor": [
      "云基建与算力中台",
      "旗舰科技 SaaS 看板",
      "高频实时监控",
      "精准白天蓝白"
    ],
    "masterRel": "./masters/42-gemini-alpine-aerospace.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/42-gemini-alpine-aerospace.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "零噪雪白",
        "#F4F7FC 极净雪白画布 + 纯白卡片 + 9.5% 极细结构边线"
      ],
      [
        "焦点蓝卡",
        "4 格指标中仅第 1 格使用 #0062FF 实心主蓝锚定视线"
      ],
      [
        "精密航电",
        "超大等宽数字、平滑蓝线面积图与区域航线状态胶囊"
      ],
      [
        "多区切换",
        "全球骨干网 / 亚太算力区 / 欧洲瑞士区实时联动曲线与 SLA"
      ]
    ],
    "swatches": [
      {
        "label": "雪白底幕",
        "value": "#F4F7FC"
      },
      {
        "label": "纯白面板",
        "value": "#FFFFFF"
      },
      {
        "label": "航电主蓝",
        "value": "#0062FF"
      },
      {
        "label": "晴空天蓝",
        "value": "#0EA5E9"
      },
      {
        "label": "深海蓝墨",
        "value": "#0B1B36"
      }
    ],
    "guardrails": [
      "严格杜绝厚重灰阴影与多余毛玻璃，纯靠结构细线与字体层级显高级",
      "所有延迟、吞吐、百分比数字强制等宽对齐且带清晰趋势正负标记",
      "主蓝 #0062FF 严控面积占比，确保长时间盯屏清晰不刺眼"
    ],
    "cssTokens": ":root {\n  --snow: #F4F7FC; --panel: #FFFFFF; --aero: #0062FF;\n  --sky: #0EA5E9; --ink: #0B1B36;\n}"
  },
  {
    "id": "43-gemini-mediterranean-aegean",
    "code": "晴空蓝白",
    "name": "爱琴海晴空白墙蓝",
    "enName": "Aegean Sunlit Blue-White",
    "category": "gemini-original",
    "categoryLabel": "蓝白纯净系",
    "isBlueWhite": true,
    "dashboardFeatured": true,
    "summary": "圣托里尼白墙与爱琴海晴空般的轻盈蓝白：32px 饱满圆润白卡、海蓝渐变焦点番茄钟横幅、清透冰沫浅蓝标签与可点击打卡轻清单，清爽治愈自带好心情。",
    "bestFor": [
      "个人效率与日程 App",
      "消费级蓝白产品",
      "专注计时与习惯打卡",
      "轻盈生活仪表盘"
    ],
    "masterRel": "./masters/43-gemini-mediterranean-aegean.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/43-gemini-mediterranean-aegean.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "白墙晴空",
        "#EEF6FF 浅晴空底场 + #FFFFFF 32px 饱满圆角白卡"
      ],
      [
        "海蓝焦点",
        "22px 晴海渐变焦点卡承载可真实运行/暂停的番茄钟计时"
      ],
      [
        "轻盈交互",
        "点击任务行即时完成打卡并同步更新右上角计数"
      ],
      [
        "三档天色",
        "晴空上午 / 湛蓝午后 / 海风清蓝一键调节画面清凉度"
      ]
    ],
    "swatches": [
      {
        "label": "晴空浅底",
        "value": "#EEF6FF"
      },
      {
        "label": "白墙纯白",
        "value": "#FFFFFF"
      },
      {
        "label": "海沫浅蓝",
        "value": "#DFEEFF"
      },
      {
        "label": "爱琴海蓝",
        "value": "#1677FF"
      },
      {
        "label": "海蓝深墨",
        "value": "#0F2342"
      }
    ],
    "guardrails": [
      "卡片留白充足、圆角饱满（26–32px），传递轻松愉悦而非沉重后台感",
      "阴影采用极轻淡蓝色弥散投影（rgba(22,119,255,0.22)），禁止脏灰黑影",
      "文字一律采用深海蓝墨 #0F2342 替代纯黑，保持整体通透和谐"
    ],
    "cssTokens": ":root {\n  --sky-bg: #EEF6FF; --whitewash: #FFFFFF;\n  --foam: #DFEEFF; --aegean: #1677FF; --ink: #0F2342;\n}"
  },
  {
    "id": "37-gemini-glacier-prism",
    "code": "冰川蓝白",
    "name": "极地冰川晶体折射",
    "enName": "Glacier Ice Prism",
    "category": "gemini-original",
    "categoryLabel": "蓝白纯净系",
    "isBlueWhite": true,
    "summary": "区别于苹果柔和毛玻璃的冷感极地冰川蓝白：115° 晶体棱镜斜光带、纯白霜边叠加冰蓝内线、深海冰蓝暗槽柱图与三档极地色温切换。",
    "bestFor": [
      "高科技冷感蓝白官网",
      "云存储与边缘计算",
      "通透霜雾卡片台",
      "未来感产品落地页"
    ],
    "masterRel": "./masters/37-gemini-glacier-prism.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/37-gemini-glacier-prism.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "棱镜扫光",
        "115° 晶体反光斜带叠加 blur(24px) 霜雾玻璃卡片"
      ],
      [
        "双层冰边",
        "外层 1.5px 纯白霜边 + 内层 8% 冰蓝细线，浅底依然锐利"
      ],
      [
        "冷冽对比",
        "#E5F1FA 冰川底 + #093257 深海冰蓝图表槽 + #0C223A 墨字"
      ],
      [
        "极地色温",
        "冰川晴蓝 / 北极冰雾 / 极光青冰实时切换"
      ]
    ],
    "swatches": [
      {
        "label": "冰川底场",
        "value": "#E5F1FA"
      },
      {
        "label": "冰霜透白",
        "value": "#FFFFFF"
      },
      {
        "label": "极地冰青",
        "value": "#0094C6"
      },
      {
        "label": "深海冰蓝",
        "value": "#0B4A7D"
      },
      {
        "label": "冷调蓝黑",
        "value": "#0C223A"
      }
    ],
    "guardrails": [
      "晶体斜光保持低透明柔和质感，切忌遮挡标题与指标可读性",
      "保持冷色调纯净统一，避免混入暖橙/暖黄破坏极地氛围",
      "外卡圆角维持 22–24px 略带切面锐度，区别于软萌圆泡"
    ],
    "cssTokens": ":root {\n  --bg: #E5F1FA; --ice: rgba(255,255,255,0.72);\n  --cyan: #0094C6; --deep: #0B4A7D; --ink: #0C223A;\n}"
  },
  {
    "id": "35-gemini-eink-daylight",
    "code": "墨水屏",
    "name": "电子墨水屏专注纸感",
    "enName": "E-Ink Daylight Paper",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "summary": "极致克制的漫反射灰阶电子纸美学：微颗粒纸纹、1.5px 铅笔墨线、零蓝光零阴影零渐变，支持日光灰纸 / 护眼暖前光 / 反色夜读三档与点击摘录切换正文。",
    "bestFor": [
      "长文阅读与知识库",
      "极客文档与笔记台",
      "专注写作工具",
      "护眼零干扰仪表"
    ],
    "masterRel": "./masters/35-gemini-eink-daylight.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/35-gemini-eink-daylight.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "电子纸纹",
        "#EAEAE5 漫反射灰纸底 + 6px 极细微粒纸感纹理"
      ],
      [
        "纯墨结构",
        "1.5px 实心炭墨边框与清晰分割线，完全零阴影零渐变"
      ],
      [
        "三档阅读光",
        "日光灰纸 / 暖色前光 / 反色夜读一键无闪烁切换"
      ],
      [
        "书刊行距",
        "正文 1.9 舒展衬线行距 + 等宽页码与实时进度条"
      ]
    ],
    "swatches": [
      {
        "label": "日光灰纸",
        "value": "#EAEAE5"
      },
      {
        "label": "暖纸前光",
        "value": "#EDE5D4"
      },
      {
        "label": "内页素纸",
        "value": "#F3F3EE"
      },
      {
        "label": "炭黑铅墨",
        "value": "#161614"
      },
      {
        "label": "次级灰墨",
        "value": "#585852"
      }
    ],
    "guardrails": [
      "严禁出现任何彩色装饰、玻璃模糊或柔光投影，守住纯灰阶电子纸灵魂",
      "一切交互状态使用边框加粗或黑白反相呈现，模仿真实墨水屏刷新",
      "行宽控制在 48–60 汉字区间以保证极佳长文阅读体验"
    ],
    "cssTokens": ":root {\n  --paper: #EAEAE5; --sheet: #F3F3EE;\n  --ink: #161614; --muted: #585852;\n}"
  },
  {
    "id": "36-gemini-avionics-horology",
    "code": "航空表盘",
    "name": "精密航空仪表与机械表盘",
    "enName": "Avionics & Horology HUD",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "isDark": true,
    "dashboardFeatured": true,
    "summary": "哑光航空驾驶舱炭黑配瑞士钟表级辐射细刻度环、翡翠绿/琥珀黄双色动态指针表盘与子系统遥测矩阵，支持巡航常态 / 峰值满载 / 静默低功耗实时联动。",
    "bestFor": [
      "MacHelper 硬件探针",
      "服务器与机房运维",
      "量化交易监控",
      "精密仪器面板"
    ],
    "masterRel": "./masters/36-gemini-avionics-horology.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/36-gemini-avionics-horology.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "机械刻度",
        "CSS repeating-conic-gradient 精确绘制 15° 辐射表盘细刻度"
      ],
      [
        "动态指针",
        "弹簧缓动旋转指针 + 表盘中心大字等宽读数实时联动"
      ],
      [
        "航电色码",
        "哑光炭黑 #0A0C0F + 正常翡翠绿 #2CE684 + 负载琥珀 #FFB020"
      ],
      [
        "遥测矩阵",
        "GPU/RAM/NVMe/风扇转速四轨进度条 + 航前自检绿灯"
      ]
    ],
    "swatches": [
      {
        "label": "驾驶舱黑",
        "value": "#0A0C0F"
      },
      {
        "label": "仪表框灰",
        "value": "#14181E"
      },
      {
        "label": "常态翡翠",
        "value": "#2CE684"
      },
      {
        "label": "警示琥珀",
        "value": "#FFB020"
      },
      {
        "label": "刻度银白",
        "value": "#EEF2F7"
      }
    ],
    "guardrails": [
      "表盘刻度与指针保持高锐度，严禁廉价霓虹外发光模糊文字",
      "色码具备真实语义：绿=正常、琥珀=负载关注、红=告警",
      "全部数据读数强制等宽数字防止刷新抖动"
    ],
    "cssTokens": ":root {\n  --bg: #0A0C0F; --bezel: #14181E;\n  --emerald: #2CE684; --amber: #FFB020; --ink: #EEF2F7;\n}"
  },
  {
    "id": "38-gemini-phosphor-scope",
    "code": "示波器",
    "name": "荧光示波器与电子管实验室",
    "enName": "Phosphor Oscilloscope Lab",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "isDark": true,
    "summary": "硬核极客 CRT 示波器实验台：40px 校准坐标格、60fps Canvas 实时渲染磷光余晖波形（正弦/方波/调幅波），可自由调节频率、振幅与切换 P31 荧光绿 / P3 琥珀暖管。",
    "bestFor": [
      "音频与信号分析工具",
      "开发者极客项目官网",
      "硬件协议调试台",
      "实时波形可视化"
    ],
    "masterRel": "./masters/38-gemini-phosphor-scope.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/38-gemini-phosphor-scope.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "真实磷光",
        "Canvas shadowBlur 渲染真实荧光电子束辉光 + 4px 扫描线"
      ],
      [
        "双色显像管",
        "一键切换 P31 荧光绿管 (#3CFF7B) 与 P3 琥珀暖管 (#FFB830)"
      ],
      [
        "实时波形",
        "正弦波 / 方波 / 调幅波 + 频率与振幅滑块 60fps 实时响应"
      ],
      [
        "仪器机壳",
        "#181B18 哑光军绿黑机壳 + 内凹显像管边框"
      ]
    ],
    "swatches": [
      {
        "label": "仪器机壳",
        "value": "#181B18"
      },
      {
        "label": "显像暗屏",
        "value": "#06110A"
      },
      {
        "label": "P31 荧光绿",
        "value": "#3CFF7B"
      },
      {
        "label": "P3 琥珀光",
        "value": "#FFB830"
      },
      {
        "label": "刻度浅绿",
        "value": "#D8FFE5"
      }
    ],
    "guardrails": [
      "波形发光克制自然，确保底格坐标与底部等宽参数清晰可读",
      "全站统一使用等宽字体强化精密实验室仪器真实感",
      "尊重 prefers-reduced-motion 在弱动效环境下可静态显示"
    ],
    "cssTokens": ":root {\n  --case: #181B18; --crt: #06110A;\n  --phos: #3CFF7B; --ink: #D8FFE5;\n}"
  },
  {
    "id": "39-gemini-mineral-scroll",
    "code": "岩彩画卷",
    "name": "矿物岩彩与泥金国风画卷",
    "enName": "Mineral Pigment & Gold Leaf",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "summary": "相比素雅青瓷更华贵浓烈的东方矿物岩彩美学：宣纸绢底配天然石青、正红朱砂、孔雀石绿与泥金双细框，内置青绿山水 / 朱砂泥金 / 松烟宣纸三境切换。",
    "bestFor": [
      "国风游戏与文创大展",
      "非遗与艺术出版官网",
      "高端文化品牌首页",
      "东方叙事画册"
    ],
    "masterRel": "./masters/39-gemini-mineral-scroll.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/39-gemini-mineral-scroll.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "矿物色谱",
        "天然石青 #1B4B72 × 正红朱砂 #B83A28 × 石绿 #26604E × 泥金 #C6953B"
      ],
      [
        "泥金装裱",
        "1.5px 泥金细框内嵌 5px 淡金装裱衬边，如真丝卷轴"
      ],
      [
        "层峦画幅",
        "矢量青绿山峦配金线勾勒与暖金日轮，零外部图片依赖"
      ],
      [
        "三境切换",
        "青绿山水 / 朱砂泥金 / 松烟宣纸一键重绘视觉情绪"
      ]
    ],
    "swatches": [
      {
        "label": "绢本宣底",
        "value": "#F5EEDD"
      },
      {
        "label": "天然石青",
        "value": "#1B4B72"
      },
      {
        "label": "正红朱砂",
        "value": "#B83A28"
      },
      {
        "label": "孔雀石绿",
        "value": "#26604E"
      },
      {
        "label": "泥金细线",
        "value": "#C6953B"
      }
    ],
    "guardrails": [
      "高浓度矿物色集中在主画幅与印章，正文卡片保持温润绢底高可读",
      "泥金线保持 1–1.5px 纤细优雅，忌粗大俗艳金色块",
      "中文字体搭配典雅宋体标题与清晰无衬线正文"
    ],
    "cssTokens": ":root {\n  --silk: #F5EEDD; --azurite: #1B4B72;\n  --cinnabar: #B83A28; --malachite: #26604E; --gold: #C6953B;\n}"
  },
  {
    "id": "40-gemini-isometric-blocks",
    "code": "立体积木",
    "name": "2.5D 轴测立体积木工作台",
    "enName": "Isometric Micro-City",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "summary": "零 WebGL 负担的纯 CSS 2.5D 轴测立体积木沙盘：6 块可点击弹起的哑光彩色立体服务积木，点击任意方块即时联动右侧微服务/工作流详情面板。",
    "bestFor": [
      "云原生架构可视化",
      "互动工作流与编排台",
      "游戏化成长路线图",
      "趣味 SaaS 官网"
    ],
    "masterRel": "./masters/40-gemini-isometric-blocks.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/40-gemini-isometric-blocks.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "纯 CSS 轴测",
        "rotateX(54deg) rotateZ(-42deg) 构建轻快零卡顿 2.5D 棋盘"
      ],
      [
        "挤压实体影",
        "-8px 8px 0 实心深色底影 + 悬停弹起至 -14px 立体反馈"
      ],
      [
        "积木色彩",
        "冷白蓝底 #EEF2FA 衬托蓝/薄荷/珊瑚/琥珀哑光积木色"
      ],
      [
        "节点联动",
        "点击 6 个服务积木实时切换右侧延迟与 RPS 遥测卡片"
      ]
    ],
    "swatches": [
      {
        "label": "沙盘浅底",
        "value": "#EEF2FA"
      },
      {
        "label": "网关积木蓝",
        "value": "#3B7BFF"
      },
      {
        "label": "引擎薄荷绿",
        "value": "#12B886"
      },
      {
        "label": "事件珊瑚橙",
        "value": "#FF6B57"
      },
      {
        "label": "缓存琥珀黄",
        "value": "#F59F00"
      }
    ],
    "guardrails": [
      "轴测沙盘在 390px 手机端等比缩小块体尺寸（66px），严格防止横向溢出",
      "积木色采用哑光质感而非刺眼霓虹，右侧详情保持清爽纯白可读",
      "弹起过渡使用 220ms 弹簧曲线，交互干脆利落"
    ],
    "cssTokens": ":root {\n  --bg: #EEF2FA; --surface: #FFFFFF;\n  --blue: #3B7BFF; --mint: #12B886; --coral: #FF6B57;\n}"
  },
  {
    "id": "25-gemini-ceramic-celadon",
    "code": "青瓷",
    "name": "天青汝窑青瓷美学",
    "enName": "Ceramic Celadon",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "summary": "雨过天青灰绿画纸、象牙瓷白同心卡片（30−14=16px）、松烟青釉强调与开片细金微线，内置天青/月白/影青三釉色温与釉面柔光实时模拟。",
    "bestFor": [
      "东方数字策展",
      "高端消费与茶器",
      "静气内容工作台",
      "三釉色温切换"
    ],
    "masterRel": "./masters/25-gemini-ceramic-celadon.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/25-gemini-ceramic-celadon.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "釉面几何",
        "外卡 30px − 内垫 14px = 内槽 16px，微弱白釉高光顶边"
      ],
      [
        "矿物色阶",
        "#ECF1EE 天青灰底 + #FAFBF9 瓷白 + #2C5E50 松青 + #B69257 开片金"
      ],
      [
        "字体韵律",
        "典雅中文宋体标题配等宽数字，克制零躁动"
      ],
      [
        "实时互动",
        "天青 / 月白 / 影青三釉切换 + 窑温柔光强弱滑块"
      ]
    ],
    "swatches": [
      {
        "label": "天青画纸",
        "value": "#ECF1EE"
      },
      {
        "label": "象牙瓷白",
        "value": "#FAFBF9"
      },
      {
        "label": "松烟青釉",
        "value": "#2C5E50"
      },
      {
        "label": "开片细金",
        "value": "#B69257"
      },
      {
        "label": "青墨主字",
        "value": "#1D2B26"
      }
    ],
    "guardrails": [
      "保持温润哑光瓷面质感，严禁加入高饱和霓虹或生硬重投影",
      "开片细金 #B69257 仅用于微点缀与边框圆弧，不超过整页 3%",
      "大段正文仍使用高可读系统无衬线体，衬线仅用于主标题与印章"
    ],
    "cssTokens": ":root {\n  --bg: #ECF1EE; --surface: #FAFBF9; --well: #E3EBE6;\n  --accent: #2C5E50; --gold: #B69257; --r-out: 30px; --r-in: 16px;\n}"
  },
  {
    "id": "26-gemini-teenage-synth",
    "code": "硬件",
    "name": "精密硬件合成器控制台",
    "enName": "Tactile Hardware Console",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "summary": "致敬精密工业硬件与合成器美学：喷砂阳极氧化铝机身、内嵌扫描线 OLED 黑窗、国际橙实体旋钮与机械微动键帽，每次点击旋钮实时驱动电平与参数。",
    "bestFor": [
      "AI 音频与参数控制台",
      "开发者硬件工具",
      "桌面设备监控台",
      "实体触感交互"
    ],
    "masterRel": "./masters/26-gemini-teenage-synth.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/26-gemini-teenage-synth.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "机身材质",
        "#E4E6E9 喷砂铝外壳 + 内凹 10px 暗黑 OLED 屏幕框"
      ],
      [
        "实体按压",
        "键帽 3px 立体底边，按下真实下沉 2px 反馈"
      ],
      [
        "配色纪律",
        "工业冷灰机身 × 国际橙 #FF4D00 × OLED 琥珀青光"
      ],
      [
        "精密细节",
        "机加工一字螺钉、点阵扬声器网孔与可旋转物理旋钮"
      ]
    ],
    "swatches": [
      {
        "label": "喷砂铝壳",
        "value": "#E4E6E9"
      },
      {
        "label": "OLED 暗屏",
        "value": "#101215"
      },
      {
        "label": "国际橙键",
        "value": "#FF4D00"
      },
      {
        "label": "屏幕电青",
        "value": "#38D9FF"
      },
      {
        "label": "屏幕琥珀",
        "value": "#FF9F1C"
      }
    ],
    "guardrails": [
      "OLED 信息必须收纳在内嵌黑色视窗内，机身外部只保留极简等宽丝印标注",
      "所有实体按钮与旋钮需提供明确按压位移或旋转角度状态反馈",
      "严禁混入软萌马卡龙渐变或玻璃模糊"
    ],
    "cssTokens": ":root {\n  --chassis: #E4E6E9; --plate: #F0F2F4; --oled: #101215;\n  --orange: #FF4D00; --oled-cyan: #38D9FF; --oled-amber: #FF9F1C;\n}"
  },
  {
    "id": "27-gemini-starlight-nebula",
    "code": "星云",
    "name": "深空星云光谱玻璃",
    "enName": "Spectral Nebula HUD",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "isDark": true,
    "summary": "标志性蓝紫双光谱大气光晕叠加深空坐标星网与 1.2px 棱镜光学描边，内置多模态推理星图曲线与可点击思维链追踪节点。",
    "bestFor": [
      "AI 深度推理工作台",
      "知识星图与向量检索",
      "科研级数据面板",
      "暗夜光谱官网"
    ],
    "masterRel": "./masters/27-gemini-starlight-nebula.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/27-gemini-starlight-nebula.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "双光谱场",
        "#04060D 深空底 + #4C8DFF 蓝宝石与 #9B7BFF 紫罗兰柔和漫光"
      ],
      [
        "棱镜微边",
        "1.2px 渐变光学外框包覆 blur(26px) 暗透内卡，清晰不发灰"
      ],
      [
        "星图秩序",
        "56px 极细坐标星网与 SVG 光谱推理曲线"
      ],
      [
        "实时追踪",
        "深度推理 / 多模态视觉 / 架构生成三模式曲线与节点联动"
      ]
    ],
    "swatches": [
      {
        "label": "深空底幕",
        "value": "#04060D"
      },
      {
        "label": "玻璃内层",
        "value": "#0F1424"
      },
      {
        "label": "星云蓝",
        "value": "#4C8DFF"
      },
      {
        "label": "星云紫",
        "value": "#9B7BFF"
      },
      {
        "label": "棱镜青",
        "value": "#38D9F5"
      }
    ],
    "guardrails": [
      "卡片正文保持 #F2F6FF 高对比度，不可让背景星云光斑干扰文字清晰度",
      "棱镜光边保持 1–1.5px 细腻质感，严禁厚重发光外描边",
      "数字与耗时严格采用 tabular-nums 等宽对齐"
    ],
    "cssTokens": ":root {\n  --bg: #04060D; --glass: rgba(15,20,36,0.66);\n  --blue: #4C8DFF; --violet: #9B7BFF; --cyan: #38D9F5;\n}"
  },
  {
    "id": "28-gemini-kyoto-matcha-print",
    "code": "活字",
    "name": "活字印刷与和纸手账",
    "enName": "Risograph Washi Atelier",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "summary": "将孔版双色套印与日式点阵和纸手账搬进浏览器：宇治墨绿 × 朱砂印泥双色油墨体系、硬边轻偏移套印影与可点击盖章打卡任务清单。",
    "bestFor": [
      "个人知识库与笔记",
      "阅读写作手账",
      "独立出版物博客",
      "打卡热力面板"
    ],
    "masterRel": "./masters/28-gemini-kyoto-matcha-print.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/28-gemini-kyoto-matcha-print.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "双色油墨",
        "严格锁定和纸 #F7F2E6 + 宇治绿 #1B4D3E + 朱砂红 #D64B2F"
      ],
      [
        "套印投影",
        "4px 4px 0 轻墨绿偏移阴影，模拟实体印刷微错位触感"
      ],
      [
        "点阵纸感",
        "20px 细微点阵手账底纹 + 1.5px 炭黑纸框"
      ],
      [
        "印章交互",
        "点击任务条即时加盖「已阅」朱砂印章并更新统计"
      ]
    ],
    "swatches": [
      {
        "label": "暖调和纸",
        "value": "#F7F2E6"
      },
      {
        "label": "素白稿纸",
        "value": "#FFFDF7"
      },
      {
        "label": "宇治墨绿",
        "value": "#1B4D3E"
      },
      {
        "label": "朱砂印泥",
        "value": "#D64B2F"
      },
      {
        "label": "活字炭墨",
        "value": "#1D1E1B"
      }
    ],
    "guardrails": [
      "严禁使用毛玻璃模糊或高饱和多色渐变，严格守住双色印刷纪律",
      "印章与朱砂红仅用于核心徽标、里程碑格子与盖章状态",
      "保留充足行高（1.7+）呈现纸质书刊阅读舒适感"
    ],
    "cssTokens": ":root {\n  --paper: #F7F2E6; --card: #FFFDF7; --uji: #1B4D3E;\n  --vermilion: #D64B2F; --ink: #1D1E1B;\n}"
  },
  {
    "id": "29-gemini-sunlit-terracotta",
    "code": "陶土",
    "name": "地中海日光陶土建筑",
    "enName": "Sunlit Limestone & Terracotta",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "summary": "石灰岩暖灰底色配雕塑感建筑圆拱视窗、烘焙陶土橘红与深橄榄墨绿，支持晨光 / 正午 / 落日三档切换，真实偏移整页自然日照投影方向。",
    "bestFor": [
      "空间建筑与旅居预约",
      "生活方式品牌官网",
      "温暖松弛数据台",
      "精品工作室展示"
    ],
    "masterRel": "./masters/29-gemini-sunlit-terracotta.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/29-gemini-sunlit-terracotta.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "建筑圆拱",
        "标志性 110px 110px 18px 18px 拱门视窗几何"
      ],
      [
        "日光阴影",
        "随晨光/正午/落日变量动态偏移 --sun-x / --sun-y 投影角"
      ],
      [
        "大地色阶",
        "#F3EBE0 石灰岩 + #FBF7F1 灰泥白 + #C85A32 陶土 + #29362C 橄榄"
      ],
      [
        "舒缓韵律",
        "30px 大圆角灰泥卡片与大字衬线留白"
      ]
    ],
    "swatches": [
      {
        "label": "石灰岩底",
        "value": "#F3EBE0"
      },
      {
        "label": "灰泥纯白",
        "value": "#FBF7F1"
      },
      {
        "label": "烘焙陶土",
        "value": "#C85A32"
      },
      {
        "label": "橄榄墨绿",
        "value": "#29362C"
      },
      {
        "label": "暖沙衬底",
        "value": "#E8DCCB"
      }
    ],
    "guardrails": [
      "自然投影必须柔和扩散且统一光源方向，严禁黑灰死板阴影",
      "拱门圆角仅用于主视觉或特色展示位，普通业务卡保持稳重 26–30px 圆角",
      "移动端单列时保证拱门视窗比例舒展无挤压"
    ],
    "cssTokens": ":root {\n  --stone: #F3EBE0; --plaster: #FBF7F1;\n  --clay: #C85A32; --olive: #29362C;\n}"
  },
  {
    "id": "30-gemini-cobalt-blueprint",
    "code": "蓝图",
    "name": "瑞士建筑蓝图工程台",
    "enName": "Architectural Blueprint",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "isDark": true,
    "summary": "零阴影、零模糊、0px 锐利直角：以 24/96px 双层工程制图网格、尺寸标尺与十字对位准星构建极高工程信赖感，支持「深蓝晒图 / 白纸工程图」一键反相。",
    "bestFor": [
      "系统架构与拓扑监控",
      "工业与工程软件",
      "API 与云基建面板",
      "技术规格官网"
    ],
    "masterRel": "./masters/30-gemini-cobalt-blueprint.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/30-gemini-cobalt-blueprint.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "双模晒图",
        "一键切换 #0A2A66 深钴蓝晒图与 #F3F7FC 白纸工程图"
      ],
      [
        "制图网格",
        "24px 细格 + 96px 主格叠加 1px 细线框与十字角标"
      ],
      [
        "零圆角纪律",
        "全站锁定 0px 建筑直角，纯靠比例与标尺显高级"
      ],
      [
        "拓扑交互",
        "点击边缘网关 / 调度内核 / 审计库实时切换右侧参数表"
      ]
    ],
    "swatches": [
      {
        "label": "钴蓝晒图",
        "value": "#0A2A66"
      },
      {
        "label": "白纸工程",
        "value": "#F3F7FC"
      },
      {
        "label": "制图青线",
        "value": "#67E8F9"
      },
      {
        "label": "工程深蓝",
        "value": "#1D4ED8"
      },
      {
        "label": "图纸纯白",
        "value": "#F2F8FF"
      }
    ],
    "guardrails": [
      "严格 0px 直角与 0 软阴影，禁止混入圆润胶囊按钮破坏建筑图纸气质",
      "全部数据表、标尺、SLA 指标强制使用等宽字体与右对齐数值",
      "保证白纸工程图与深蓝晒图两种模式下文字对比度均 ≥ 7:1"
    ],
    "cssTokens": ":root {\n  --bg: #0A2A66; --panel: rgba(8,34,84,0.84);\n  --cyan: #67E8F9; --ink: #F2F8FF;\n}",
    "isBlueWhite": true
  },
  {
    "id": "31-gemini-velvet-cinema",
    "code": "胶片",
    "name": "暗房胶片酒红奢影",
    "enName": "Velvet Cinema Atelier",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "isDark": true,
    "summary": "深邃勃艮第酒红暗房底幕配钨丝暖金时间码、35mm 电影胶片齿孔画幅与可交互剪辑时间轴，一键切换「酒红暗房 / 钨丝暖胶片 / 高反差黑白」LUT 氛围。",
    "bestFor": [
      "影视后期与审片平台",
      "高端创意画册",
      "播客与音乐创作者",
      "私享品牌官网"
    ],
    "masterRel": "./masters/31-gemini-velvet-cinema.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/31-gemini-velvet-cinema.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "暗房色彩",
        "#0C080A 酒红黑丝绒底 + #E0B776 钨丝金 + #C93545 安全灯红"
      ],
      [
        "胶片画幅",
        "上下 35mm 齿孔装饰条 + 24fps 等宽时间码读数"
      ],
      [
        "实时 LUT",
        "三档电影调色氛围滤镜实时作用于主监视窗"
      ],
      [
        "渲染队列",
        "双色进度条与 ACEScct 专业色彩空间遥测"
      ]
    ],
    "swatches": [
      {
        "label": "丝绒暗底",
        "value": "#0C080A"
      },
      {
        "label": "酒红面板",
        "value": "#171014"
      },
      {
        "label": "钨丝暖金",
        "value": "#E0B776"
      },
      {
        "label": "暗房猩红",
        "value": "#C93545"
      },
      {
        "label": "象牙字幕",
        "value": "#F8F1EC"
      }
    ],
    "guardrails": [
      "猩红 #C93545 严格限定在录制状态与柔和氛围微光，避免刺眼大面积红块",
      "正文与标题采用微暖象牙白 #F8F1EC，禁止惨白 #FFFFFF 割裂暗房质感",
      "时间码与渲染百分比必须等宽对齐防跳动"
    ],
    "cssTokens": ":root {\n  --bg: #0C080A; --surface: #171014;\n  --brass: #E0B776; --crimson: #C93545; --ink: #F8F1EC;\n}"
  },
  {
    "id": "32-gemini-botanical-glasshouse",
    "code": "温室",
    "name": "晨雾温室玻璃房",
    "enName": "Botanical Conservatory",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "summary": "自带自然生命力与呼吸感的清新浅色体系：晨雾浅绿画布、纤细铁艺深绿窗格边框、通透毛玻璃窗片与叶绿/花粉黄双色环形生态仪表。",
    "bestFor": [
      "健康习惯与疗愈 App",
      "生态与智能家居仪表",
      "可持续品牌网站",
      "清爽浅色看板"
    ],
    "masterRel": "./masters/32-gemini-botanical-glasshouse.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/32-gemini-botanical-glasshouse.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "玻璃窗格",
        "rgba(255,255,255,0.84) 晨露玻璃 + 1.5px 铁艺深绿窗框"
      ],
      [
        "自然配色",
        "#EAF2EC 晨雾绿 + #188B57 叶绿 + #E5B222 日光花粉"
      ],
      [
        "环形表盘",
        "CSS conic-gradient 零依赖实时湿度/光照/空气仪表"
      ],
      [
        "环境调节",
        "分区预设切换 + 滑块实时驱动环形进度与打卡状态"
      ]
    ],
    "swatches": [
      {
        "label": "晨雾浅绿",
        "value": "#EAF2EC"
      },
      {
        "label": "玻璃白片",
        "value": "#FFFFFF"
      },
      {
        "label": "铁艺深绿",
        "value": "#1F392E"
      },
      {
        "label": "叶绿强调",
        "value": "#188B57"
      },
      {
        "label": "花粉暖黄",
        "value": "#E5B222"
      }
    ],
    "guardrails": [
      "保持清透留白与浅色轻盈感，边框维持 1–1.5px 纤细铁艺质感",
      "花粉暖黄作为白底文字使用时必须加深至 #8A6500 确保可读对比度",
      "环形仪表圆心读数与标签保持居中对称"
    ],
    "cssTokens": ":root {\n  --mist: #EAF2EC; --pane: rgba(255,255,255,0.84);\n  --iron: #1F392E; --leaf: #188B57; --pollen: #E5B222;\n}"
  },
  {
    "id": "33-gemini-mercury-prism",
    "code": "水银",
    "name": "液态水银全息金属",
    "enName": "Liquid Mercury Foil",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "summary": "拉丝钛银浅色工作室画布搭配 1.5px 可调角度珍珠全息金属外框、深石墨主视觉水银球资产卡与硬件冷签保险库开关，冷峻克制极具旗舰硬件气场。",
    "bestFor": [
      "高净值金融与资产台",
      "旗舰数码硬件官网",
      "加密钱包与冷签控制台",
      "工业级仪表盘"
    ],
    "masterRel": "./masters/33-gemini-mercury-prism.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/33-gemini-mercury-prism.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "全息金属边",
        "1.5px 珍珠银紫青渐变外框，支持 128° / 225° / 42° 实时旋光"
      ],
      [
        "明暗反差",
        "#E8ECF2 钛银浅场内嵌 #0C0E14 液态水银暗核主卡"
      ],
      [
        "精密排版",
        "高对比 #11141B 石墨主墨配大字等宽金融资产净值"
      ],
      [
        "安全交互",
        "硬件多重冷签保险库实时锁定状态切换"
      ]
    ],
    "swatches": [
      {
        "label": "钛银底场",
        "value": "#E8ECF2"
      },
      {
        "label": "拉丝银白",
        "value": "#F6F8FC"
      },
      {
        "label": "石墨深墨",
        "value": "#11141B"
      },
      {
        "label": "珍珠虹紫",
        "value": "#D8C7F7"
      },
      {
        "label": "冰蓝折射",
        "value": "#99D9F2"
      }
    ],
    "guardrails": [
      "虹彩仅存在于 1.5px 金属倒角边缘与局部反光，卡片内部保持纯净银白高可读",
      "资产数字、收益率、仓位占比严格使用等宽数字",
      "避免大面积塑料亮紫渐变，坚守精密钛金属基调"
    ],
    "cssTokens": ":root {\n  --bg: #E8ECF2; --ink: #11141B;\n  --foil-angle: 128deg; --muted: #5A6272;\n}"
  },
  {
    "id": "34-gemini-twilight-silk",
    "code": "暮光",
    "name": "暮光丝绸极光画布",
    "enName": "Twilight Silk Canvas",
    "category": "gemini-original",
    "categoryLabel": "原创旗舰",
    "isDark": true,
    "summary": "告别刺眼霓虹的温柔暗色创作空间：深暮紫底幕流淌珊瑚桃与薰衣草丝绸微光，配合玫瑰金细边、护眼象牙白衬线与可切换暮色色温手稿工作台。",
    "bestFor": [
      "AI 创意写作与笔记",
      "情绪疗愈与播客 App",
      "深夜沉浸创作工具",
      "美学品牌官网"
    ],
    "masterRel": "./masters/34-gemini-twilight-silk.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/34-gemini-twilight-silk.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md",
    "physics": [
      [
        "丝绸暗场",
        "#120F1B 暮紫底 + 珊瑚 #FF8E77 与薰衣草 #B89EFF 柔和漫光"
      ],
      [
        "玫瑰金边",
        "rgba(255,214,198,0.18) 极细暖色边线 + 顶缘微高光"
      ],
      [
        "三档暮色",
        "一键切换珊瑚暮紫 / 玫瑰晚霞 / 靛蓝月光氛围"
      ],
      [
        "手稿心流",
        "可点击章节大纲无缝切换沉浸手稿正文与专注读数"
      ]
    ],
    "swatches": [
      {
        "label": "暮紫夜幕",
        "value": "#120F1B"
      },
      {
        "label": "丝绸卡片",
        "value": "#1D182B"
      },
      {
        "label": "珊瑚暖光",
        "value": "#FF8E77"
      },
      {
        "label": "薰衣草紫",
        "value": "#B89EFF"
      },
      {
        "label": "象牙正文",
        "value": "#FAF5F0"
      }
    ],
    "guardrails": [
      "暗底光晕透明度严格克制在 28% 以下，像隔着薄纱的晚霞而非霓虹灯",
      "所有正文采用暖象牙白 #FAF5F0，确保深夜久读柔和不刺眼",
      "卡片圆角保持 28 / 18px 丝滑大曲率，忌生硬直角"
    ],
    "cssTokens": ":root {\n  --bg: #120F1B; --silk: rgba(29,24,43,0.72);\n  --coral: #FF8E77; --lavender: #B89EFF; --ink: #FAF5F0;\n}"
  },
  {
    "id": "23-flagship-dashboard-suite",
    "code": "旗舰",
    "name": "多形态旗舰 Dashboard 中台套件",
    "enName": "Flagship Adaptive Dashboard Suite",
    "category": "dashboard",
    "categoryLabel": "旗舰看板套件",
    "hasSuite": true,
    "dashboardFeatured": true,
    "summary": "一套搞定 4 种导航骨架（80% 顶栏 / 左侧栏 / 右侧栏 / 悬停顶栏）× 4 套高质感皮肤（暖纸 / 暗夜玻璃 / 冰雾蓝白 / 暗黑监控），内置总览看板、可搜索表格与侧滑抽屉、系统设置及团队权限 4 大完整视图。",
    "bestFor": [
      "多导航自由切换后台",
      "数据表 + 侧滑抽屉",
      "系统设置与密钥管理",
      "四皮肤实时预览"
    ],
    "masterRel": "./masters/23-flagship-dashboard-suite.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/23-flagship-dashboard-suite.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/editorial-tactile.md",
    "physics": [
      [
        "四态导航",
        "80% 悬浮顶栏 / 左侧栏 / 右侧栏 / 悬停展开顶栏实时切换"
      ],
      [
        "四套皮肤",
        "暖纸触感 / 暗夜玻璃 / 冰雾蓝白 / 原生暗黑监控无缝换肤"
      ],
      [
        "同心几何",
        "外卡 26px − 内垫 10px = 内槽 16px，严格等高对齐"
      ],
      [
        "完整闭环",
        "总览指标 + 动态图表热力 + 表格抽屉 + 审批与密钥保险箱"
      ]
    ],
    "swatches": [
      {
        "label": "暖纸底色",
        "value": "#F6F4EF"
      },
      {
        "label": "暗夜曜石",
        "value": "#0A0C12"
      },
      {
        "label": "冰雾主蓝",
        "value": "#2563EB"
      },
      {
        "label": "监控翡翠",
        "value": "#10B981"
      },
      {
        "label": "炭黑主墨",
        "value": "#181715"
      }
    ],
    "guardrails": [
      "全部指标卡片行强制 grid-auto-rows: 1fr，保证底部严丝合缝零高低差",
      "所有数值、金额、延迟与百分比严格开启 font-variant-numeric: tabular-nums",
      "业务视图间共享同一套圆角与配色变量，切视图、切主题、切导航均保持丝滑稳定"
    ],
    "cssTokens": ":root {\n  --bg: #F6F4EF; --surface: #FFFFFF; --well: #EFECE5;\n  --accent: #2563EB; --ok: #10B981; --r-outer: 26px; --r-inner: 16px;\n}"
  },
  {
    "id": "01-editorial-tactile",
    "code": "暖纸",
    "name": "暖纸圆滑触感 · 全家桶",
    "enName": "Editorial Tactile Full Suite",
    "category": "showcase",
    "categoryLabel": "全家桶与展示",
    "hasSuite": true,
    "dashboardFeatured": true,
    "summary": "五页一体暖纸触感套件：总览 Dashboard、圆滑卡片、表单设置、登录认证与 3D 堆叠卡组，暖画廊纸底与暗夜玻璃跨页同步。",
    "bestFor": [
      "全套 Dashboard + 展示页",
      "表单与设置页",
      "登录页",
      "暗夜玻璃双模式"
    ],
    "masterRel": "./masters/01-editorial-tactile-suite/index.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/01-editorial-tactile-suite/index.html",
    "suiteDirAbs": "/Users/missher/Documents/GeminiDesign/masters/01-editorial-tactile-suite/",
    "pages": [
      {
        "id": "dashboard",
        "label": "总览 Dashboard",
        "rel": "./masters/01-editorial-tactile-suite/index.html",
        "abs": "/Users/missher/Documents/GeminiDesign/masters/01-editorial-tactile-suite/index.html"
      },
      {
        "id": "cards",
        "label": "圆滑卡片",
        "rel": "./masters/01-editorial-tactile-suite/cards.html",
        "abs": "/Users/missher/Documents/GeminiDesign/masters/01-editorial-tactile-suite/cards.html"
      },
      {
        "id": "settings",
        "label": "表单设置",
        "rel": "./masters/01-editorial-tactile-suite/settings.html",
        "abs": "/Users/missher/Documents/GeminiDesign/masters/01-editorial-tactile-suite/settings.html"
      },
      {
        "id": "auth",
        "label": "登录认证",
        "rel": "./masters/01-editorial-tactile-suite/auth.html",
        "abs": "/Users/missher/Documents/GeminiDesign/masters/01-editorial-tactile-suite/auth.html"
      },
      {
        "id": "deck",
        "label": "3D 堆叠卡组",
        "rel": "./masters/01-editorial-tactile.html",
        "abs": "/Users/missher/Documents/GeminiDesign/masters/01-editorial-tactile.html"
      }
    ],
    "skillRef": "~/.gemini/config/skills/editorial-tactile-ui/SKILL.md",
    "physics": [
      [
        "圆角公式",
        "展示 30−12=18 / 面板 28−12=16"
      ],
      [
        "表面物理",
        "1px 极细微边 + 顶光 + 三层柔影"
      ],
      [
        "色彩比例",
        "90% 暖中性 + 7% 柔彩 + 3% 钴蓝"
      ],
      [
        "整套页面",
        "Dashboard / 卡片 / 设置 / 登录 4 合 1"
      ]
    ],
    "swatches": [
      {
        "label": "暖画廊纸底",
        "value": "#F2F1EC"
      },
      {
        "label": "纯白卡壳",
        "value": "#FFFFFF"
      },
      {
        "label": "暖炭主字",
        "value": "#1C1C1A"
      },
      {
        "label": "深海对比窗",
        "value": "#0D1220"
      },
      {
        "label": "钴蓝点睛",
        "value": "#2B6CE4"
      },
      {
        "label": "暗夜玻璃底",
        "value": "#090D16"
      }
    ],
    "guardrails": [
      "彻底去掉叠在中文标题上的全大写英文装饰眉标（如 THROUGHPUT CURVE、RECENT EXECUTIONS、01 · LIVE）",
      "禁用冷白 #F9FAFB 或企业蓝边框；必须保留暖纸底 #F2F1EC（暗色 #090D16）与三层柔光扩散影",
      "禁止把圆滑卡片降级成 1px 横线列表，KPI 与趋势卡交替使用浅莫兰迪与深海黑 #0D1220 内窗",
      "底部磨砂悬浮导航栏下方必须预留 >= 108px 安全留白，支持跨页明暗主题同步"
    ],
    "cssTokens": ":root {\n  --canvas: #F2F1EC;\n  --surface: #FFFFFF;\n  --surface-frosted: rgba(253, 253, 253, 0.86);\n  --well: #F7F6F1;\n  --ink-1: #1C1C1A;\n  --ink-2: #62605A;\n  --ink-3: #8F8D86;\n  --pill-bg: #111111;\n  --accent: #2B6CE4;\n  --tile-obsidian: #0D1220;\n  --r-outer: 28px;\n  --pad-card: 12px;\n  --r-inner: max(0px, calc(var(--r-outer) - var(--pad-card))); /* 16px */\n  --shadow-card:\n    inset 0 1px 0 rgba(255, 255, 255, 0.96),\n    0 1px 2px rgba(24, 24, 22, 0.04),\n    0 10px 24px -12px rgba(24, 24, 22, 0.08),\n    0 28px 56px -24px rgba(24, 24, 22, 0.11);\n  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);\n}"
  },
  {
    "id": "02-blue-white-bento",
    "code": "02",
    "name": "蓝白结构化 Bento",
    "enName": "Blue-White Bento",
    "category": "dashboard",
    "categoryLabel": "数据面板",
    "summary": "零渐变、零玻璃、零阴影。纯靠 40/24/16/8 三级同心大圆角、16/24/32/40 尺寸秩序与清透蓝白柱状图撑起高级感。",
    "bestFor": [
      "SaaS 数据看板",
      "健康/财务统计",
      "柱状趋势 Dashboard"
    ],
    "masterRel": "./masters/02-blue-white-bento.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/02-blue-white-bento.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/blue-white-bento.md",
    "physics": [
      [
        "圆角公式",
        "L1 40px − 24 = 16px − 8 = 8px"
      ],
      [
        "尺寸锁死",
        "仅允许 16 / 24 / 32 / 40px"
      ],
      [
        "表面物理",
        "零渐变 / 零玻璃 / 零阴影平涂"
      ],
      [
        "图标对齐",
        "行内图标严格居中于首行文字"
      ]
    ],
    "swatches": [
      {
        "label": "浅蓝画布",
        "value": "#EAF1FC"
      },
      {
        "label": "纯白 Bento",
        "value": "#FFFFFF"
      },
      {
        "label": "浅蓝内槽",
        "value": "#F3F7FE"
      },
      {
        "label": "结构细线",
        "value": "#E3EAF7"
      },
      {
        "label": "主亮蓝",
        "value": "#2F6BFF"
      },
      {
        "label": "深藏青字",
        "value": "#0E1A33"
      }
    ],
    "guardrails": [
      "严禁添加任何 linear-gradient、backdrop-filter 或 box-shadow",
      "所有图标、头像与控件高度严格落入 16 / 24 / 32 / 40px 档位",
      "间距必须为 4px 或 8px 的整数倍，同级卡片网格横纵等距",
      "列表折行时左侧圆点/图标必须用 flex-start + 首行行高槽居中于第一行"
    ],
    "cssTokens": ":root {\n  --size-16: 16px; --size-24: 24px; --size-32: 32px; --size-40: 40px;\n  --space-4: 4px; --space-8: 8px; --space-16: 16px; --space-24: 24px;\n  --radius-card: 40px;\n  --pad-card: var(--space-24);\n  --radius-inner: max(0px, calc(var(--radius-card) - var(--pad-card))); /* 16px */\n  --radius-item: max(0px, calc(var(--radius-inner) - var(--space-8)));   /* 8px */\n  --bg: #EAF1FC; --surface: #FFFFFF; --surface-2: #F3F7FE; --line: #E3EAF7;\n  --blue: #2F6BFF; --blue-soft: #C9DAFF; --blue-tint: #E3ECFF; --ink: #0E1A33;\n}",
    "isBlueWhite": true
  },
  {
    "id": "03-apple-structural-ios",
    "code": "03",
    "name": "极简纯结构浅色后台",
    "enName": "Apple Structural iOS",
    "category": "admin",
    "categoryLabel": "后台与设置",
    "summary": "极致克制的纯平浅灰系统设置美学：#F2F2F7 浅灰底 + 1px 细线分组卡 + 弹簧滑动分段栏 + 按压弹性拉伸开关。",
    "bestFor": [
      "管理后台",
      "系统配置/设置页",
      "企业控制台"
    ],
    "masterRel": "./masters/03-apple-structural-ios.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/03-apple-structural-ios.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/apple-structural-ios.md",
    "physics": [
      [
        "圆角公式",
        "卡片 24−16=8 / 侧栏 20−8=12"
      ],
      [
        "开关公式",
        "52×32 轨道 − 4 = 24px 拉伸球"
      ],
      [
        "色彩纪律",
        "纯白 + #F2F2F7 + #007AFF 零杂色"
      ],
      [
        "对齐规范",
        "全页共用一条垂直左对齐基准线"
      ]
    ],
    "swatches": [
      {
        "label": "iOS 浅灰底",
        "value": "#F2F2F7"
      },
      {
        "label": "纯白分组卡",
        "value": "#FFFFFF"
      },
      {
        "label": "1px 细线",
        "value": "#E5E5EA"
      },
      {
        "label": "iOS 系统蓝",
        "value": "#007AFF"
      },
      {
        "label": "iOS 开关绿",
        "value": "#34C759"
      },
      {
        "label": "系统炭黑",
        "value": "#1C1C1E"
      }
    ],
    "guardrails": [
      "不要添加多余的装饰配色、渐变背景或毛玻璃阴影，只遵循 Apple 克制灰白蓝",
      "顶栏分段导航用绝对定位纯白滑块做 280ms 弹簧平移，不做生硬跳变",
      "iOS 开关按住（:active）时圆球横向弹性拉伸至 28px",
      "标题、副标题、所有行卡片左侧边缘严格共用一条左对齐基准线"
    ],
    "cssTokens": ":root {\n  --sz-16: 16px; --sz-24: 24px; --sz-32: 32px; --sz-40: 40px;\n  --r-card: 24px; --pad-card: 16px;\n  --r-card-inner: max(0px, calc(var(--r-card) - var(--pad-card))); /* 8px */\n  --r-panel: 20px; --pad-panel: 8px;\n  --r-panel-inner: max(0px, calc(var(--r-panel) - var(--pad-panel))); /* 12px */\n  --bg-canvas: #F2F2F7; --bg-surface: #FFFFFF; --hairline: #E5E5EA;\n  --ink-1: #1C1C1E; --ios-blue: #007AFF; --ios-green: #34C759;\n}",
    "isBlueWhite": true
  },
  {
    "id": "04-apple-liquid-glass",
    "code": "04",
    "name": "冰雾透光液态玻璃",
    "enName": "Apple Liquid Glass",
    "category": "dashboard",
    "categoryLabel": "数据面板",
    "summary": "清透冰蓝暖桃柔光大气底，配 24px 高饱和毛玻璃、棱镜高光描边与高对比深墨字，通透但不刺眼。",
    "bestFor": [
      "苹果风现代仪表盘",
      "云端控制台",
      "消费级工作台"
    ],
    "masterRel": "./masters/04-apple-liquid-glass.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/04-apple-liquid-glass.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/apple-liquid-glass.md",
    "physics": [
      [
        "折射物理",
        "blur(24px) saturate(185%) + 顶光"
      ],
      [
        "棱镜描边",
        "::before mask-composite 渐变细边"
      ],
      [
        "对比保障",
        "内嵌子卡提至 0.90 不透明度 + #141824"
      ],
      [
        "焦点克制",
        "整屏最多 1 张暖琥珀焦点高亮卡"
      ]
    ],
    "swatches": [
      {
        "label": "冰雾画布",
        "value": "#DCE5F4"
      },
      {
        "label": "玻璃主卡",
        "value": "rgba(255,255,255,0.72)"
      },
      {
        "label": "高对比墨字",
        "value": "#141824"
      },
      {
        "label": "清透行动蓝",
        "value": "#3274F6"
      },
      {
        "label": "暖琥珀焦点",
        "value": "#F8D24A"
      },
      {
        "label": "辅助石板灰",
        "value": "#545E72"
      }
    ],
    "guardrails": [
      "背景请用 background-color 与 background-image 分开书写，确保多层柔光径向渐变正确生效",
      "每张主玻璃卡必须配顶部 1.5px 白色内折射高光和 ::before 棱镜描边",
      "表单与列表放在更不透明的内嵌 .sub-card 中保证扫描清晰度",
      "每屏最多只用 1 张暖琥珀焦点卡锚定视线，其余保持清透冰雾与纯蓝行动钮"
    ],
    "cssTokens": ":root {\n  --canvas: #DCE5F4;\n  --s-card: linear-gradient(156deg, rgba(255,255,255,0.78), rgba(255,255,255,0.48) 54%, rgba(248,251,255,0.70));\n  --s-sub: linear-gradient(155deg, rgba(255,255,255,0.90), rgba(255,255,255,0.68));\n  --ink: #141824; --ink2: #545E72; --blue: #3274F6;\n  --r-card: 26px; --r-sub: 19px;\n}",
    "isBlueWhite": true
  },
  {
    "id": "05-cinematic-darkroom",
    "code": "05",
    "name": "油画纸感艺术工作台",
    "enName": "Gallery Paper & Tactile Dashboard",
    "category": "showcase",
    "categoryLabel": "画廊与看板",
    "summary": "东方温润画纸美学：#FAF8F1 米白画纸底、柔和油画外框包裹 18px 纯白圆角内卡，内置艺术画廊与配套 Dashboard 双视图。",
    "bestFor": [
      "艺术感官网与画廊",
      "作品展示空间",
      "温润纸感 Dashboard"
    ],
    "masterRel": "./masters/05-cinematic-darkroom.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/05-cinematic-darkroom.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/cinematic-darkroom.md",
    "physics": [
      [
        "圆角公式",
        "油画外框 26px − 垫 16px → 内纸卡 18px"
      ],
      [
        "色彩基调",
        "画纸 #FAF8F1 + 炭黑 #242422 + 松绿 #3F5A4A"
      ],
      [
        "排版气质",
        "中文衬线主标题 + 干净无衬线说明"
      ],
      [
        "配套视图",
        "艺术看板 Dashboard 与油画框画廊互切"
      ]
    ],
    "swatches": [
      {
        "label": "温润画纸底",
        "value": "#FAF8F1"
      },
      {
        "label": "纯白内卡",
        "value": "#FFFFFF"
      },
      {
        "label": "炭黑主钮",
        "value": "#242422"
      },
      {
        "label": "莫兰迪松绿",
        "value": "#3F5A4A"
      },
      {
        "label": "画框灰蓝",
        "value": "#B5C5D6"
      },
      {
        "label": "画框暖沙",
        "value": "#D8C5B8"
      }
    ],
    "guardrails": [
      "用柔和莫兰迪油画渐变外框包裹干净纯白圆角内卡，绝不堆叠生硬深灰边框",
      "顶栏保持极简下划线激活条，避免笨重表单大框破坏纸感呼吸",
      "配套 Dashboard 保留一张炭黑 #242422 核心指标卡拉出画面对比"
    ],
    "cssTokens": ":root {\n  --canvas: #FAF8F1; --surface: #FFFFFF; --well: #F3F0E6;\n  --ink-1: #1F1E1B; --charcoal: #242422; --sage: #3F5A4A;\n  --r-frame: 26px; --r-inner: 18px;\n}"
  },
  {
    "id": "06-linear-obsidian",
    "code": "06",
    "name": "曜石双框暗夜玻璃面板",
    "enName": "Obsidian Double-Bezel Dashboard",
    "category": "dark",
    "categoryLabel": "暗黑体系",
    "summary": "双框暗夜玻璃体系：#0D0F14 静谧深底 + 28/10/18 同心双框圆滑暗卡 + #0A84FF 电蓝焦点柱状 Dashboard。",
    "bestFor": [
      "暗黑高质感 Dashboard",
      "AI 与研发监控控制台",
      "Mac / Pro 暗色后台"
    ],
    "masterRel": "./masters/06-linear-obsidian.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/06-linear-obsidian.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/linear-obsidian.md",
    "physics": [
      [
        "双框公式",
        "外框 28px − 垫 10px = 内槽 18px"
      ],
      [
        "暗面层级",
        "#0D0F14 底 → #13161E 框 → #181C26 槽"
      ],
      [
        "顶光物理",
        "inset 0 1px 0 rgba(255,255,255,0.09)"
      ],
      [
        "焦点色彩",
        "Apple 电蓝 #0A84FF + 状态翡翠绿"
      ]
    ],
    "swatches": [
      {
        "label": "静谧曜石底",
        "value": "#0D0F14"
      },
      {
        "label": "双框外壳",
        "value": "#13161E"
      },
      {
        "label": "圆滑内槽",
        "value": "#181C26"
      },
      {
        "label": "Apple 电蓝",
        "value": "#0A84FF"
      },
      {
        "label": "在线翡翠绿",
        "value": "#32D74B"
      },
      {
        "label": "柔和前景白",
        "value": "#F3F6FC"
      }
    ],
    "guardrails": [
      "采用 28/10/18 同心双框圆滑卡片替代生硬平面表格，边缘仅留 7.5% 极细高光线",
      "避免大面积霓虹溢光，仅在主按钮与激活柱条使用克制电蓝投影",
      "实时节点队列支持点击切状态，全部数值使用等宽对齐"
    ],
    "cssTokens": ":root {\n  --bg: #0D0F14; --bezel: #13161E; --surface: #181C26;\n  --blue: #0A84FF; --green: #32D74B; --ink-1: #F3F6FC;\n  --r-outer: 28px; --pad-bezel: 10px; --r-inner: 18px;\n}"
  },
  {
    "id": "07-swiss-editorial",
    "code": "07",
    "name": "奶白圆滑组件看板",
    "enName": "Porcelain Bento Dashboard",
    "category": "dashboard",
    "categoryLabel": "数据面板",
    "summary": "极净奶白圆滑组件体系：双色标题、28px 柔灰应用外框包裹 20px 纯白同心内卡与流畅 AI 对话面板。",
    "bestFor": [
      "现代 SaaS 产品看板",
      "AI 助手与媒体组件面板",
      "清爽苹果浅色工作台"
    ],
    "masterRel": "./masters/07-swiss-editorial.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/07-swiss-editorial.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/swiss-editorial.md",
    "physics": [
      [
        "圆角嵌套",
        "柔灰大画框 28px + 内嵌纯白卡 20px"
      ],
      [
        "标题反差",
        "深炭黑首行 + 柔和石灰色副行双色排版"
      ],
      [
        "组件融合",
        "KPI 指标 + 柱状分布 + AI 对话微窗"
      ],
      [
        "强调克制",
        "92% 奶白与柔灰 + 单一清透蓝 #006FEE"
      ]
    ],
    "swatches": [
      {
        "label": "奶白画布",
        "value": "#F7F8FA"
      },
      {
        "label": "柔灰外画框",
        "value": "#EFF1F5"
      },
      {
        "label": "纯白圆滑卡",
        "value": "#FFFFFF"
      },
      {
        "label": "清透主蓝",
        "value": "#006FEE"
      },
      {
        "label": "成功亮绿",
        "value": "#17C964"
      },
      {
        "label": "炭黑主字",
        "value": "#111318"
      }
    ],
    "guardrails": [
      "用一整块 28px 柔灰画框统一收纳多张 20px 纯白圆角卡片，消除零散漂浮感",
      "保留标志性的双色大标题（首行黑、次行浅灰），清爽不吵闹",
      "保持每个微组件卡片真实可交互（柱状图切换、对话发送、模块点选）"
    ],
    "cssTokens": ":root {\n  --canvas: #F7F8FA; --frame: #EFF1F5; --surface: #FFFFFF;\n  --ink-1: #111318; --ink-3: #9CA3AF; --blue: #006FEE;\n  --r-frame: 28px; --r-card: 20px;\n}",
    "isBlueWhite": true
  },
  {
    "id": "08-soft-clay",
    "code": "08",
    "name": "极简微交互画布看板",
    "enName": "Cloud Tactile Dashboard",
    "category": "dashboard",
    "categoryLabel": "数据面板",
    "summary": "纯白点阵画布与 28px 浅灰凹槽设计：居中 ⌘K 搜索胶囊、实时语音协作条、弹簧开关与极黑圆润交互钮。",
    "bestFor": [
      "AI Agent 协作工作台",
      "现代微交互组件看板",
      "极简黑白质感产品"
    ],
    "masterRel": "./masters/08-soft-clay.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/08-soft-clay.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/soft-clay.md",
    "physics": [
      [
        "凹槽公式",
        "28px 柔灰凹槽壳 + 12px 垫 + 18px 纯白卡"
      ],
      [
        "色彩极简",
        "纯白点阵底 + 极黑 #111113 胶囊 + 翡翠绿点缀"
      ],
      [
        "顶栏布局",
        "居中 ⌘K 胶囊搜索条 + 三段均衡顶栏"
      ],
      [
        "微交互",
        "实时语音 Huddle 胶囊 + 弹簧开关 + 柱状趋势"
      ]
    ],
    "swatches": [
      {
        "label": "纯白点阵底",
        "value": "#FFFFFF"
      },
      {
        "label": "浅灰凹槽壳",
        "value": "#F4F4F6"
      },
      {
        "label": "极黑胶囊",
        "value": "#111113"
      },
      {
        "label": "靛蓝点缀",
        "value": "#4F46E5"
      },
      {
        "label": "在线翡翠绿",
        "value": "#10B981"
      },
      {
        "label": "次级灰字",
        "value": "#666670"
      }
    ],
    "guardrails": [
      "纯白底配合极淡 22px 间距点阵背景，卡片外部套一层 28px #F4F4F6 柔灰凹槽提升触感",
      "避免大面积花哨渐变，靠纯白、柔灰、极黑与一点翠绿/靛蓝建立高级感",
      "内置 Huddle 胶囊、⌘K 搜索与弹簧开关等真实微交互"
    ],
    "cssTokens": ":root {\n  --canvas: #FFFFFF; --well: #F4F4F6; --black: #111113;\n  --accent: #4F46E5; --ok: #10B981;\n  --r-well: 28px; --r-card: 18px;\n}"
  },
  {
    "id": "09-botanical-sage",
    "code": "09",
    "name": "焦糖暖杏圆滑触感看板",
    "enName": "Warm Apricot & Espresso Tactile",
    "category": "admin",
    "categoryLabel": "后台与设置",
    "summary": "温柔耐看的暖杏奶油色系：#F8F4EE 暖杏纸底配柔和蜜桃极光、28/12/16 同心圆滑卡、深烘焙咖啡 #1E1714 锚点卡与焦糖柱状看板。",
    "bestFor": [
      "暖调治愈效率工作台",
      "创作与阅读 Dashboard",
      "温和奶油质感管理后台"
    ],
    "masterRel": "./masters/09-botanical-sage.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/09-botanical-sage.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/botanical-sage.md",
    "physics": [
      [
        "圆角公式",
        "外卡 28px − 垫 12px = 内窗 16px"
      ],
      [
        "明暗节律",
        "暖杏 #F9E9DC / 拿铁 #F2EAE0 与深咖 #1E1714 交替"
      ],
      [
        "环境柔光",
        "左上蜜桃暖光 + 右上蜂蜜柔光"
      ],
      [
        "主强调色",
        "焦糖陶土橙 #C96432 克制聚焦"
      ]
    ],
    "swatches": [
      {
        "label": "暖杏纸底",
        "value": "#F8F4EE"
      },
      {
        "label": "纯白卡壳",
        "value": "#FFFFFF"
      },
      {
        "label": "柔杏内窗",
        "value": "#F9E9DC"
      },
      {
        "label": "深烘焙咖啡",
        "value": "#1E1714"
      },
      {
        "label": "焦糖主橙",
        "value": "#C96432"
      },
      {
        "label": "拿铁辅助窗",
        "value": "#F2EAE0"
      }
    ],
    "guardrails": [
      "用暖杏、拿铁与蜂蜜沙三种低饱和暖中性色做呼吸层次，配合单张深咖啡 #1E1714 锚点卡稳住重心",
      "严格保持 28/12/16 同心曲率与悬浮胶囊顶栏，杜绝浑浊黄褐感"
    ],
    "cssTokens": ":root {\n  --canvas: #F8F4EE; --surface: #FFFFFF; --latte: #F2EAE0;\n  --apricot: #F9E9DC; --espresso: #1E1714; --amber: #C96432;\n  --r-card: 28px; --pad-card: 12px; --r-tile: 16px;\n}"
  },
  {
    "id": "10-aurora-prism",
    "code": "10",
    "name": "黑金香槟曜石玻璃控制台",
    "enName": "Champagne Gold & Obsidian Glass",
    "category": "dark",
    "categoryLabel": "暗黑体系",
    "summary": "告别千篇一律的蓝紫暗色：#0C0B0A 暖曜黑火山底配微弱香槟金极光、28/12/16 同心烟熏玻璃暗卡与流金模型评测 Dashboard。",
    "bestFor": [
      "高端黑金 AI 控制台",
      "黑胶/工作室质感看板",
      "钛金暗色数据面板"
    ],
    "masterRel": "./masters/10-aurora-prism.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/10-aurora-prism.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/aurora-prism.md",
    "physics": [
      [
        "圆角公式",
        "外卡 28px − 垫 12px = 内窗 16px"
      ],
      [
        "暗金内窗",
        "暖古铜 #1F1A14 / 烟熏铜 #231916 / 火山炭 #181715"
      ],
      [
        "玻璃高光",
        "blur(22px) + 暖香槟 9.5% 极细描边"
      ],
      [
        "强调色彩",
        "柔和香槟流金 #E5B869 + 象牙暖白字"
      ]
    ],
    "swatches": [
      {
        "label": "暖曜石底",
        "value": "#0C0B0A"
      },
      {
        "label": "烟熏玻璃壳",
        "value": "#181512"
      },
      {
        "label": "暖古铜窗",
        "value": "#1F1A14"
      },
      {
        "label": "烟熏铜窗",
        "value": "#231916"
      },
      {
        "label": "香槟流金",
        "value": "#E5B869"
      },
      {
        "label": "象牙主字",
        "value": "#F7F1E8"
      }
    ],
    "guardrails": [
      "全部暗面色温偏暖炭黑与古铜，严禁掺入廉价蓝紫或刺眼土豪亮金",
      "香槟金 #E5B869 仅用于行动胶囊、聚焦柱条与微弱角标，保持静谧高级感"
    ],
    "cssTokens": ":root {\n  --canvas: #0C0B0A; --surface: rgba(24,21,18,0.88);\n  --gold: #E5B869; --ink-1: #F7F1E8;\n  --r-card: 28px; --pad-card: 12px; --r-tile: 16px;\n}"
  },
  {
    "id": "11-tactile-top-nav",
    "code": "11",
    "name": "暖纸顶部通栏 · 圆滑卡片",
    "enName": "Tactile Full Top-Nav",
    "category": "tactile-layout",
    "categoryLabel": "暖纸导航布局",
    "summary": "100% 满宽磨砂悬浮顶栏配弹簧滑动黑胶囊，下方承接 28/12/16 同心圆滑卡片网格与浅彩/深海黑交替 KPI。",
    "bestFor": [
      "通用暖纸工作台",
      "多标签 SaaS 面板",
      "卡片项目总览"
    ],
    "masterRel": "./masters/11-tactile-top-nav.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/11-tactile-top-nav.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/editorial-tactile.md",
    "physics": [
      [
        "导航形态",
        "100% 通栏悬浮胶囊 + 弹簧滑块"
      ],
      [
        "圆角公式",
        "外卡 28px − 垫 12px = 内窗 16px"
      ],
      [
        "明暗双模",
        "暖纸 #F2F1EC / 暗夜玻璃 #090D16"
      ],
      [
        "色彩比例",
        "90% 暖中性 + 浅莫兰迪/深海黑交替"
      ]
    ],
    "swatches": [
      {
        "label": "暖画廊纸底",
        "value": "#F2F1EC"
      },
      {
        "label": "纯白卡壳",
        "value": "#FFFFFF"
      },
      {
        "label": "深海对比窗",
        "value": "#0D1220"
      },
      {
        "label": "莫兰迪浅蓝",
        "value": "#DCE5F4"
      },
      {
        "label": "钴蓝点睛",
        "value": "#2B6CE4"
      },
      {
        "label": "暗夜玻璃底",
        "value": "#090D16"
      }
    ],
    "guardrails": [
      "顶部通栏导航必须保持磨砂悬浮圆润胶囊（9999px），不贴死顶部直角灰条",
      "激活态使用绝对定位滑块做 320ms cubic-bezier(0.22, 1, 0.36, 1) 阻尼平移",
      "KPI 与下方卡片必须穿插 1~2 张深海黑 #0D1220 内窗，禁止全屏苍白无重点"
    ],
    "cssTokens": ":root {\n  --canvas: #F2F1EC; --surface: #FFFFFF; --frosted: rgba(253,253,253,0.86);\n  --well: #F7F6F1; --ink-1: #1C1C1A; --pill-bg: #111111; --accent: #2B6CE4;\n  --tile-dark: #0D1220; --r-card: 28px; --pad-card: 12px;\n  --r-tile: max(0px, calc(var(--r-card) - var(--pad-card))); /* 16px */\n}"
  },
  {
    "id": "12-tactile-left-sidebar",
    "code": "12",
    "name": "暖纸左侧悬浮导航 · 卡片台",
    "enName": "Tactile Left Sidebar",
    "category": "tactile-layout",
    "categoryLabel": "暖纸导航布局",
    "summary": "左侧 248px 独立悬浮圆角导航卡，支持一键折叠为 80px 图标轨，底部内置深海黑配额卡，右侧专注大圆角卡片流。",
    "bestFor": [
      "多模块后台工作台",
      "高频切换侧栏应用",
      "可折叠桌面端系统"
    ],
    "masterRel": "./masters/12-tactile-left-sidebar.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/12-tactile-left-sidebar.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/editorial-tactile.md",
    "physics": [
      [
        "导航形态",
        "左侧 248px 独立圆角卡（可缩至 80px）"
      ],
      [
        "圆角公式",
        "侧栏与主卡统一 28px / 内嵌 16px"
      ],
      [
        "底部锚点",
        "侧栏底部深海黑状态卡 + 暗夜切换"
      ],
      [
        "移动端",
        "760px 以下自动转为顶部横向滑动胶囊"
      ]
    ],
    "swatches": [
      {
        "label": "暖画廊纸底",
        "value": "#F2F1EC"
      },
      {
        "label": "纯白侧栏/卡",
        "value": "#FFFFFF"
      },
      {
        "label": "极黑激活胶囊",
        "value": "#111111"
      },
      {
        "label": "深海状态窗",
        "value": "#0D1220"
      },
      {
        "label": "柔雾鼠尾草",
        "value": "#E1ECE6"
      },
      {
        "label": "钴蓝高亮",
        "value": "#2B6CE4"
      }
    ],
    "guardrails": [
      "左侧导航做成漂浮在暖纸画布上的 28px 大圆角卡片，禁止做成死板贴边直角深灰栏",
      "必须保留平滑折叠/展开轨道过渡（grid-template-columns 280ms 弹簧曲线）",
      "右侧首卡支持 span-2 非对称跨列与深海黑单卡形成视觉层次"
    ],
    "cssTokens": ".app-frame {\n  display: grid;\n  grid-template-columns: 248px minmax(0, 1fr);\n  gap: 20px;\n  transition: grid-template-columns 280ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n.app-frame.collapsed { grid-template-columns: 80px minmax(0, 1fr); }"
  },
  {
    "id": "13-tactile-right-sidebar",
    "code": "13",
    "name": "暖纸右侧悬浮导航 · 策展台",
    "enName": "Tactile Right Sidebar",
    "category": "tactile-layout",
    "categoryLabel": "暖纸导航布局",
    "summary": "左侧第一时间呈现高质感圆滑卡片主舞台，右侧 276px 悬浮导视卡整合分区切换与当前选中卡片实时摘要。",
    "bestFor": [
      "视觉策展与作品台",
      "右手顺手操作面板",
      "带实时侧栏摘要的卡片页"
    ],
    "masterRel": "./masters/13-tactile-right-sidebar.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/13-tactile-right-sidebar.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/editorial-tactile.md",
    "physics": [
      [
        "导航形态",
        "右侧 276px 悬浮导视卡 + 实时摘要"
      ],
      [
        "主次关系",
        "左侧视觉卡片优先，右侧手边控制"
      ],
      [
        "联动体验",
        "点击左侧任意卡片即时刷新右侧详情"
      ],
      [
        "移动端",
        "960px 以下右栏自动置顶成横向胶囊"
      ]
    ],
    "swatches": [
      {
        "label": "暖画廊纸底",
        "value": "#F2F1EC"
      },
      {
        "label": "纯白卡片",
        "value": "#FFFFFF"
      },
      {
        "label": "莫兰迪浅蓝",
        "value": "#DCE5F4"
      },
      {
        "label": "柔薰衣草",
        "value": "#E8E6F5"
      },
      {
        "label": "深海对比窗",
        "value": "#0D1220"
      },
      {
        "label": "选中高亮蓝",
        "value": "#2B6CE4"
      }
    ],
    "guardrails": [
      "右侧栏不仅仅是死导航，底部应配一块随左侧点击实时联动的摘要卡或快捷操作区",
      "点击深海黑卡片时，右侧实时摘要卡同步切换为深海黑质感以增强反馈",
      "保持左侧卡片网格宽松留白（18px 间距），不要把右侧栏挤得过窄"
    ],
    "cssTokens": ".layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 276px;\n  gap: 22px;\n  align-items: start;\n}\n.right-rail { position: sticky; top: 20px; border-radius: 28px; }"
  },
  {
    "id": "14-tactile-top-80",
    "code": "14",
    "name": "80% 宽悬浮顶栏 · 圆滑卡片",
    "enName": "Tactile 80% Floating Topbar",
    "category": "tactile-layout",
    "categoryLabel": "暖纸导航布局",
    "summary": "顶部悬浮导航与主画幅精准锁定 80% 视口宽度居中漂浮，左右各留 10% 暖纸极光呼吸区，配非对称 12 列触感卡片。",
    "bestFor": [
      "宽屏 1K/2K 精品站",
      "呼吸感产品展示与看板",
      "居中画廊式应用"
    ],
    "masterRel": "./masters/14-tactile-top-80.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/14-tactile-top-80.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/editorial-tactile.md",
    "physics": [
      [
        "宽屏比例",
        "顶栏与主体严格 width: min(80vw, 1152px)"
      ],
      [
        "双侧留白",
        "左右各留 10% 暖纸极光呼吸区"
      ],
      [
        "三段均衡",
        "左侧标识 · 中央弹簧滑块 · 右侧操作"
      ],
      [
        "卡片圆角",
        "外 30px − 垫 12px = 内 18px 同心圆角"
      ]
    ],
    "swatches": [
      {
        "label": "暖画廊纸底",
        "value": "#F2F1EC"
      },
      {
        "label": "磨砂 80% 顶栏",
        "value": "rgba(253,253,253,0.85)"
      },
      {
        "label": "深海主卡",
        "value": "#0D1220"
      },
      {
        "label": "柔蓝副卡",
        "value": "#DCE5F4"
      },
      {
        "label": "暖沙卡片",
        "value": "#EFEAE0"
      },
      {
        "label": "钴蓝点睛",
        "value": "#2B6CE4"
      }
    ],
    "guardrails": [
      "桌面端必须严格保持 80% 居中宽度，让左右两侧露出清晰的暖画廊纸底与柔和极光",
      "顶栏三列布局采用 grid-template-columns: 1fr auto 1fr 确保中间胶囊导航绝对视觉居中",
      "下方采用 7+5 + 4+4+4 非对称 Bento 卡片排布，支持一键切换舒展/紧凑间距"
    ],
    "cssTokens": ".nav-80, .stage {\n  width: min(80vw, 1152px);\n  margin-inline: auto;\n}\n.nav-80 {\n  border-radius: 9999px;\n  display: grid;\n  grid-template-columns: 1fr auto 1fr;\n  backdrop-filter: blur(24px);\n}"
  },
  {
    "id": "15-tactile-top-hover-expand",
    "code": "15",
    "name": "灵动缩略悬停展开顶栏 · 卡片",
    "enName": "Tactile Dynamic Island Topbar",
    "category": "tactile-layout",
    "categoryLabel": "暖纸导航布局",
    "summary": "默认收束为顶部极简小药丸（仅显当前页与在线点），鼠标放上去或聚焦时用 CSS Grid 0fr→1fr 弹簧丝滑展开完整导航与搜索，下方卡片零抖动。",
    "bestFor": [
      "极致沉浸式画廊与卡片台",
      "灵动岛交互创意站",
      "极低视觉干扰工作台"
    ],
    "masterRel": "./masters/15-tactile-top-hover-expand.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/15-tactile-top-hover-expand.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/editorial-tactile.md",
    "physics": [
      [
        "静息缩略",
        "顶部居中极简药丸（~224px），零视觉噪音"
      ],
      [
        "悬停展开",
        "hover / focus-within / 点击固定 0fr→1fr 弹簧展开"
      ],
      [
        "零抖动",
        "fixed 悬浮 + ::after 10px 防误触悬停热区"
      ],
      [
        "双端兼容",
        "桌面悬停即展开，移动端轻触圆标一键展开/收起"
      ]
    ],
    "swatches": [
      {
        "label": "暖画廊纸底",
        "value": "#F2F1EC"
      },
      {
        "label": "灵动磨砂胶囊",
        "value": "rgba(253,253,253,0.88)"
      },
      {
        "label": "极黑核心圆标",
        "value": "#111111"
      },
      {
        "label": "在线绿点",
        "value": "#16A34A"
      },
      {
        "label": "深海对比窗",
        "value": "#0D1220"
      },
      {
        "label": "固定强调蓝",
        "value": "#2B6CE4"
      }
    ],
    "guardrails": [
      "严禁用笨重会挤压正文的静态导航，必须 position: fixed 顶部居中悬浮并预留 >= 92px 顶部安全距",
      "展开动画必须使用 CSS Grid 0fr -> 1fr + white-space: nowrap，彻底避免展开中途文字折行跳闪",
      "必须给药丸加 10px 透明 ::after 缓冲热区，并提供「固定」与移动端点击展开能力保证触屏可用"
    ],
    "cssTokens": ".expand-wing {\n  display: grid;\n  grid-template-columns: 0fr;\n  opacity: 0;\n  transition: grid-template-columns 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease;\n}\n.island-pill:hover .expand-wing,\n.island-pill:focus-within .expand-wing,\n.island-pill.expanded .expand-wing {\n  grid-template-columns: 1fr;\n  opacity: 1;\n}"
  },
  {
    "id": "16-nintendo-eshop",
    "code": "16",
    "name": "掌机商店鲜明磁贴",
    "enName": "Nintendo eShop Storefront",
    "category": "acg",
    "categoryLabel": "游戏与潮酷次元",
    "summary": "高辨识度掌机数字商店布局：活力橙左侧主轨、纯白高可读磁贴网格与青蓝焦点呼吸边框。",
    "bestFor": [
      "数字商店与软件市场",
      "游戏/插件聚合商城",
      "遥控器与键盘焦距界面"
    ],
    "masterRel": "./masters/16-nintendo-eshop.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/16-nintendo-eshop.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/acg-game-systems.md",
    "physics": [
      [
        "左侧主栏",
        "亮橙渐变竖轨 (#FF6B00→#E65600) + 纯白激活卡"
      ],
      [
        "焦点物理",
        "3px 亮青呼吸光环 (#00C3E3) + 轻上浮 1.015x"
      ],
      [
        "卡片圆角",
        "克制 8~10px 掌机磁贴 + 红色折扣标签"
      ],
      [
        "底部交互",
        "Joy-Con 风格按键提示栏 + 方向键切卡"
      ]
    ],
    "swatches": [
      {
        "label": "eShop 活力橙",
        "value": "#FF6B00"
      },
      {
        "label": "折扣亮红",
        "value": "#E60012"
      },
      {
        "label": "Switch 焦点青",
        "value": "#00C3E3"
      },
      {
        "label": "浅灰货架底",
        "value": "#F5F5F7"
      },
      {
        "label": "纯白磁贴",
        "value": "#FFFFFF"
      },
      {
        "label": "深炭文字",
        "value": "#222226"
      }
    ],
    "guardrails": [
      "保留左侧高饱和橙色主分类栏与右侧清爽浅灰白磁贴区的强烈分区对比",
      "选中/悬停磁贴必须具备亮青色 #00C3E3 呼吸焦点框，这是 NS 商店最核心的交互辨识度",
      "价格、折扣（-34%）与平台徽标必须一眼扫清，支持键盘左右方向键切换焦点"
    ],
    "cssTokens": ":root {\n  --eshop-orange: #FF6B00; --eshop-orange-deep: #E65600;\n  --eshop-red: #E60012; --focus-cyan: #00C3E3;\n  --canvas: #F5F5F7; --surface: #FFFFFF; --ink-1: #222226;\n}"
  },
  {
    "id": "17-arknights-tactical",
    "code": "17",
    "name": "冷峻战术极简风",
    "enName": "Arknights Tactical Minimal",
    "category": "acg",
    "categoryLabel": "游戏与潮酷次元",
    "summary": "纯黑顶栏、混凝灰蓝图底纹、高对比青蓝几何色块与右侧极细竖向操作栏，呈现精密战术终端感。",
    "bestFor": [
      "硬核二次元与科幻官网",
      "战术感开发者工具站",
      "模块化档案与情报站"
    ],
    "masterRel": "./masters/17-arknights-tactical.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/17-arknights-tactical.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/acg-game-systems.md",
    "physics": [
      [
        "界面几何",
        "0~2px 极锐直角 + 右侧通顶 1px 竖线分割"
      ],
      [
        "视觉层次",
        "冷灰混凝土底 + 乘片泰拉青色块 + 巨字裁切"
      ],
      [
        "高亮纪律",
        "黑白灰占 92%，泰拉青 #22BBFF 仅用于焦点与声波"
      ],
      [
        "行动列",
        "右侧垂直锐角按钮叠列（炭黑/橄榄绿/电蓝）"
      ]
    ],
    "swatches": [
      {
        "label": "纯黑顶底栏",
        "value": "#0A0B0D"
      },
      {
        "label": "建筑冷灰底",
        "value": "#CFD4DA"
      },
      {
        "label": "泰拉青高亮",
        "value": "#22BBFF"
      },
      {
        "label": "战术橄榄绿",
        "value": "#8CC63F"
      },
      {
        "label": "行动电光蓝",
        "value": "#2F7DFF"
      },
      {
        "label": "锐白主字",
        "value": "#F5F7FA"
      }
    ],
    "guardrails": [
      "严禁混入大圆角泡泡或柔和暖色投影，必须坚持 0~2px 冷峻锐角与 1px 精密蓝图线",
      "右侧保留通顶 1px 竖线划分主画布与垂直行动按钮列，强化官网级空间感",
      "顶部导航激活态用泰拉青 #22BBFF 点亮，并配动态音频均衡条增加生命力"
    ],
    "cssTokens": ":root {\n  --black: #0A0B0D; --surface: #14161A; --concrete: #D6D8DC;\n  --cyan: #22BBFF; --olive: #8CC63F; --blue-btn: #2F7DFF;\n  --hairline: rgba(255, 255, 255, 0.18);\n}"
  },
  {
    "id": "18-endfield-industrial",
    "code": "18",
    "name": "工业先锋拓荒协议",
    "enName": "Endfield Industrial Protocol",
    "category": "acg",
    "categoryLabel": "游戏与潮酷次元",
    "summary": "左侧警示荧光黄竖条、哑光碳灰面板、45° 工业切角卡片与等宽坐标标尺，硬核机能秩序拉满。",
    "bestFor": [
      "硬核工业科幻官网",
      "自动化/能源/算力监控台",
      "极客工程与硬件控制台"
    ],
    "masterRel": "./masters/18-endfield-industrial.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/18-endfield-industrial.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/acg-game-systems.md",
    "physics": [
      [
        "核心标识",
        "最左侧 10px 工程警戒黄 #F7E600 通顶竖条"
      ],
      [
        "切角形态",
        "clip-path 45° 右上斜切倒角卡片"
      ],
      [
        "背景纹理",
        "低不透明度 SVG 等高线地形图"
      ],
      [
        "双模切换",
        "支持暗黑碳灰与浅灰工业混凝土一键切换"
      ]
    ],
    "swatches": [
      {
        "label": "碳灰工业底",
        "value": "#161719"
      },
      {
        "label": "面板深灰",
        "value": "#1F2124"
      },
      {
        "label": "工程警戒黄",
        "value": "#F7E600"
      },
      {
        "label": "浅灰混凝土",
        "value": "#EEEEEC"
      },
      {
        "label": "精密细线",
        "value": "rgba(255,255,255,0.12)"
      },
      {
        "label": "锐白主字",
        "value": "#F3F4F6"
      }
    ],
    "guardrails": [
      "标志性的左侧 10px 警戒黄竖条与卡片右上 45° 斜切角必须完整保留",
      "工业黄 #F7E600 上方的文字必须使用深碳黑 #161719，绝不能用白字导致对比失效",
      "用分段式进度格（12 格工业仪表）与超大等宽百分比替代传统软圆环进度条"
    ],
    "cssTokens": ":root {\n  --bg: #161719; --surface: #1F2124; --yellow: #F7E600;\n  --ink-1: #F3F4F6; --ink-2: #A0A4AC; --line: rgba(255,255,255,0.12);\n}"
  },
  {
    "id": "19-lam-pop-gallery",
    "code": "19",
    "name": "多维跑马灯波普画廊",
    "enName": "Kinetic Pop Multi-Marquee Gallery",
    "category": "acg",
    "categoryLabel": "游戏与潮酷次元",
    "summary": "全面升级的四向同步跑马灯波普画廊：左双轨垂直跑马灯 + 顶电报跑马灯 + 底反向可点跳转带 + 背景描边巨字水印，自带速度切换与波普数据看板。",
    "bestFor": [
      "插画师/潮牌多维动态展厅",
      "高张力活动与作品集主页",
      "赛博波普视觉海报站"
    ],
    "masterRel": "./masters/19-lam-pop-gallery.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/19-lam-pop-gallery.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/acg-game-systems.md",
    "physics": [
      [
        "四轨跑马灯",
        "左双轨垂直反滚 + 顶电报带 + 底可点反滚带 + 背景水印"
      ],
      [
        "动效控制",
        "顶部「标准 / 极速 / 暂停」实时调速 + 悬停即停"
      ],
      [
        "硬边语言",
        "4px 纯白画框 + 实心硬偏移黑影 + 波普网点"
      ],
      [
        "配套视图",
        "单幅沉浸 / 全部展品 / 波普画廊 Dashboard 互切"
      ]
    ],
    "swatches": [
      {
        "label": "左栏纯白带",
        "value": "#FFFFFF"
      },
      {
        "label": "纯黑粗描边",
        "value": "#0E0E10"
      },
      {
        "label": "波普绯红",
        "value": "#E62429"
      },
      {
        "label": "熔金暖黄",
        "value": "#FFC629"
      },
      {
        "label": "电光青点睛",
        "value": "#24E5E5"
      },
      {
        "label": "霓虹品红",
        "value": "#FF2980"
      }
    ],
    "guardrails": [
      "左侧垂直跑马灯必须保持纯白底与超粗纯黑竖排字，并与右侧高饱和画幅形成剧烈反差",
      "严格尊重 prefers-reduced-motion，在减弱动态效果时停止跑马灯滚动",
      "移动端窄屏下自动隐去宽左侧跑马灯，确保主画幅与底部翻页器零遮挡"
    ],
    "cssTokens": ":root {\n  --ribbon-bg: #FFFFFF; --ink: #0E0E10; --cyan: #24E5E5;\n  --crimson: #E62429; --gold: #FFC629; --magenta: #FF2980;\n}"
  },
  {
    "id": "20-zzz-street-pop",
    "code": "20",
    "name": "街潮磁带波普风",
    "enName": "ZZZ Street-CRT Acid Pop",
    "category": "acg",
    "categoryLabel": "游戏与潮酷次元",
    "summary": "源自绝区零官网视觉体系：纯黑顶栏配酸柠黄 #D8FA00 胶囊、浅灰街潮外底 + 右下斜切胶片带、白边倾角贴纸钮与右侧磁带切轨器。",
    "bestFor": [
      "潮流二次元与游戏活动站",
      "音乐/播客/视频磁带库",
      "年轻化创意交互官网"
    ],
    "masterRel": "./masters/20-zzz-street-pop.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/20-zzz-street-pop.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/acg-game-systems.md",
    "physics": [
      [
        "顶栏反差",
        "纯黑 #09090B 顶条 + 纯白胶囊 + 酸柠黄 CTA"
      ],
      [
        "外底构图",
        "#EFEFEF 水泥灰外框 + 右下斜切胶片孔带"
      ],
      [
        "贴纸焦点",
        "旋转 3° 粗白边黑底贴纸徽章 + 酸柠偏移影"
      ],
      [
        "切轨器",
        "右缘竖排纯黑磁带序号切轨器（01~04）"
      ]
    ],
    "swatches": [
      {
        "label": "纯黑顶栏",
        "value": "#09090B"
      },
      {
        "label": "沥青主视口",
        "value": "#16171C"
      },
      {
        "label": "水泥浅灰底",
        "value": "#EFEFEF"
      },
      {
        "label": "酸柠电光黄",
        "value": "#D8FA00"
      },
      {
        "label": "街潮橘红",
        "value": "#FF5A1F"
      },
      {
        "label": "纯白激活钮",
        "value": "#FFFFFF"
      }
    ],
    "guardrails": [
      "保留浅灰水泥外框与居中 28px 大圆角深色视口的“画中画”街潮层次，不要全屏涂成死黑",
      "酸柠黄 #D8FA00 亮度极高，上面必须永远配纯黑粗体字 #09090B",
      "倾斜贴纸按钮与右侧磁带切轨器在 960px 以下自动回正并转为底部横排，防止遮挡内容"
    ],
    "cssTokens": ":root {\n  --black: #09090B; --asphalt: #16171C; --concrete: #EFEFEF;\n  --lime: #D8FA00; --orange: #FF5A1F; --surface: #FFFFFF;\n}"
  },
  {
    "id": "21-tactile-80-70-ncards",
    "code": "21",
    "name": "80% 顶栏 × 70% N 卡片等高母版",
    "enName": "Tactile 80% Nav / 70% Equal-Height N-Cards",
    "category": "tactile-layout",
    "categoryLabel": "暖纸导航布局",
    "summary": "顶部悬浮胶囊占 80% 宽、下方卡片矩阵优雅收束在 70% 居中黄金区，支持自由增减 N 张卡片、3/4 列切换与末行自动齐平，滚到底部绝不出现一高一低。",
    "bestFor": [
      "多卡片作品/项目矩阵",
      "严格等高齐平工作台",
      "暖纸/暗夜双模门户"
    ],
    "masterRel": "./masters/21-tactile-80-70-ncards.html",
    "masterAbs": "/Users/missher/Documents/GeminiDesign/masters/21-tactile-80-70-ncards.html",
    "skillRef": "~/.gemini/config/skills/gemini-design/references/styles/editorial-tactile.md",
    "physics": [
      [
        "阶梯比例",
        "顶栏 min(80vw,1280px) → 内容 min(70vw,1120px)"
      ],
      [
        "等高锁定",
        "grid-auto-rows: 1fr + height: 100% + 自动补位齐平"
      ],
      [
        "动态 N 卡",
        "支持 6 / 7 / 9 / 12 / 任意 N 张 + 3/4 列实时切换"
      ],
      [
        "双模一体",
        "内置暖纸浅色与大气暗夜玻璃一键切换 + 配套看板"
      ]
    ],
    "swatches": [
      {
        "label": "暖纸画布",
        "value": "#F2F1EC"
      },
      {
        "label": "纯白卡壳",
        "value": "#FFFFFF"
      },
      {
        "label": "天蓝内窗",
        "value": "#DFE9FA"
      },
      {
        "label": "深海锚点",
        "value": "#0D1220"
      },
      {
        "label": "柔杏内窗",
        "value": "#F8E8DF"
      },
      {
        "label": "强调主蓝",
        "value": "#2B6CE4"
      }
    ],
    "guardrails": [
      "顶栏固定 80% 宽、下方内容区固定 70% 宽，形成高雅的视觉收束层次",
      "所有卡片行强制 grid-auto-rows: 1fr 与 margin-top: auto 底栏对齐，且多栏看板用 stretch 保证底边完全平齐",
      "当 N 不是列数整倍数时，启用自动补位行动卡确保最底部零参差"
    ],
    "cssTokens": ":root {\n  --nav-w: min(80vw, 1280px); --stage-w: min(70vw, 1120px);\n  --r-card: 28px; --pad-card: 12px; --r-tile: 16px;\n  --canvas: #F2F1EC; --surface: #FFFFFF; --accent: #2B6CE4;\n}"
  }
];

window.GEMINI_COMPONENT_LIBS = [
  {
    id: 'c4-libraries-dev',
    code: '实时动效',
    name: 'AI 实时动效与边框流光引擎',
    enName: 'Real-Time AI Shaders & Border Beam Lab',
    masterRel: './components/c4-libraries-dev.html',
    masterAbs: '/Users/missher/Documents/GeminiDesign/components/c4-libraries-dev.html',
    skillRef: '~/.gemini/config/skills/gemini-design/references/styles/component-libraries.md',
    summary: '内置 21 项可实时交互的 AI 界面光影与边框流光特效：彩虹巡游边框、双轨对旋激光、光标聚光边框、棱镜呼吸框、激光扫描、神经网络粒子场、极光流体、3D 全息箔、28 轨声波光柱、量子涡旋环与 SVG 液态粘球。',
    bestFor: ['5 大边框流光与扫描', '神经网络与极光流体', '3D 粒子球与液态粘球', '全息箔与声波光柱'],
    physics: [
      ['渲染引擎', 'HTML5 Canvas 2D + SVG 粘连滤镜 + Conic 巡游流光着色'],
      ['实时动效', '21 项全量可点击/跟随鼠标交互，杜绝静态假图'],
      ['工程落地', 'React 项目支持原生动效包直装，静态页复用零依赖源码'],
      ['暗房基底', '#0A0A0B 纯黑画布 + 22/10/14 同心双框舞台']
    ],
    swatches: [
      { label: '纯黑暗房底', value: '#0A0A0B' },
      { label: '双框外壳', value: '#141416' },
      { label: '舞台内槽', value: '#0F0F12' },
      { label: '极光紫青', value: '#A855F7' },
      { label: '液态翠绿', value: '#4ADE80' }
    ],
    guardrails: [
      'React 项目优先直接安装对应 MIT 动效包拿原版 WebGL/Shader 效果，纯静态页则复用本地展台的真实 Canvas/SVG 源码',
      '严禁用静态圆圈或渐变假框敷衍，所有动效必须真实可交互并尊重 prefers-reduced-motion'
    ],
    cssTokens: `:root { --bg: #0A0A0B; --outer: #141416; --stage: #0F0F12; --beam-cyan: #38BDF8; --beam-violet: #A855F7; }`
  },
  {
    id: 'c5-quotaview-kit',
    code: '暗黑监控',
    name: '原生暗黑配额与监控套件',
    enName: 'Native Smoked-Dark Telemetry Widgets',
    masterRel: './components/c5-quotaview-kit.html',
    masterAbs: '/Users/missher/Documents/GeminiDesign/components/c5-quotaview-kit.html',
    skillRef: '~/.gemini/config/skills/gemini-design/references/styles/component-libraries.md',
    summary: '告别多余玻璃反光堆砌的减法设计：原生桌面烟熏暗黑悬浮窗、多引擎额度切换、翠绿周进度、拉丝金属账户铭牌、22 柱成本估算与贡献热力图。',
    bestFor: ['AI 额度与用量监控', '桌面菜单栏悬浮窗', '极简原生暗黑微件'],
    physics: [
      ['减法哲学', '去除冗杂液态玻璃反光，清爽原生且渲染开销极低'],
      ['烟熏暗壳', 'rgba(15,16,21,0.86) + blur(28px) + 10% 细描边'],
      ['核心微件', '97% 翠绿进度条 + 22 柱成本估算 + 168 格热力图'],
      ['悬浮挂件', '底部独立灵动绿环状态胶囊（周额度 + 重置倒计时）']
    ],
    swatches: [
      { label: '烟熏深黑底', value: '#0F1015' },
      { label: '暗透卡片层', value: '#1B1D24' },
      { label: '翠绿进度条', value: '#22E556' },
      { label: '拉丝银铭牌', value: '#E2E8F0' },
      { label: '热力图钴蓝', value: '#3B82F6' }
    ],
    guardrails: [
      '不要过度堆砌刺眼彩虹液态玻璃，保持原生桌面暗黑克制层次',
      '所有 Token 计数、金额估算与百分比严格开启 tabular-nums 等宽对齐'
    ],
    cssTokens: `:root { --panel: rgba(15,16,21,0.86); --card: rgba(255,255,255,0.045); --green: #22E556; --ink: #F5F7FA; }`
  },
  {
    id: 'c3-heroui-pro',
    code: '应用组件',
    name: '生产级应用与 AI 对话组件台',
    enName: 'Production App & AI Interface Kit',
    masterRel: './components/c3-heroui-pro.html',
    masterAbs: '/Users/missher/Documents/GeminiDesign/components/c3-heroui-pro.html',
    skillRef: '~/.gemini/config/skills/gemini-design/references/styles/component-libraries.md',
    summary: '面向现代 Web 与 AI 产品的生产级组件套件：26px 柔灰应用画框包裹 18px 纯白圆角卡，涵盖思维链、审批流、多维图表、看板与精密表单控件。',
    bestFor: ['AI 智能体对话界面', '多维数据图表台', 'Kanban 与数据网格'],
    physics: [
      ['层次语法', '26px 柔灰应用画框 #EFF1F5 + 18px 纯白卡'],
      ['标题技巧', '深黑首行 + 浅灰次行双色高质感标题'],
      ['组件覆盖', 'AI 对话 + 图表可视化 + 业务展示 + 精密表单全覆盖'],
      ['核心强调', '清透现代蓝 #006FEE + 极细 7% 边框']
    ],
    swatches: [
      { label: '奶白背景', value: '#F7F8FA' },
      { label: '柔灰窗口框', value: '#EFF1F5' },
      { label: '纯白内卡', value: '#FFFFFF' },
      { label: '现代蓝', value: '#006FEE' },
      { label: '炭黑主字', value: '#111318' }
    ],
    guardrails: [
      '把多个相关小组件装进统一 26px 柔灰窗口框里呈现，秩序感极强',
      '严格控制卡片内边距与柔和投影，杜绝厚重灰黑阴影'
    ],
    cssTokens: `:root { --bg: #F7F8FA; --frame: #EFF1F5; --surface: #FFFFFF; --blue: #006FEE; }`
  },
  {
    id: 'c2-bencho-kit',
    code: '微交互块',
    name: 'AI 灵动微交互实验室',
    enName: 'Tactile Micro-Interaction Lab',
    masterRel: './components/c2-bencho-kit.html',
    masterAbs: '/Users/missher/Documents/GeminiDesign/components/c2-bencho-kit.html',
    skillRef: '~/.gemini/config/skills/gemini-design/references/styles/component-libraries.md',
    summary: '高完成度触感微交互实验室：28px 柔灰凹槽、实时协作语音条、上下文刻度尺、弹簧滑动分段器、液态开关、滑动确认与手写签名板。',
    bestFor: ['实时协作语音条', '弹簧触感控件', '上下文用量刻度'],
    physics: [
      ['容器规范', '28px 浅灰凹槽 #F4F4F6 包裹 18px 纯白卡'],
      ['交互核心', '280ms 弹簧物理曲线 + 即时状态反馈'],
      ['微件形态', '语音协作条 + 翻滚数字 + 磁吸物理 Dock'],
      ['色彩极简', '纯白 + 柔灰 + 极黑 #111113 + 在线翠绿']
    ],
    swatches: [
      { label: '纯白画布', value: '#FFFFFF' },
      { label: '柔灰凹槽', value: '#F4F4F6' },
      { label: '极黑胶囊', value: '#111113' },
      { label: '在线翠绿', value: '#10B981' },
      { label: '靛蓝标签', value: '#4F46E5' }
    ],
    guardrails: [
      '所有分段器、开关和协作条都必须配真实弹簧平滑过渡，不做生硬跳变',
      '保持大面积纯净白与浅灰凹槽，不滥用多余配色'
    ],
    cssTokens: `:root { --bg: #FFFFFF; --well: #F4F4F6; --ink: #111113; --ok: #10B981; }`
  },
  {
    id: 'c1-oiloil-ui',
    code: '纸感动效',
    name: '东方纸感与卡片编排动效',
    enName: 'Paper Craft & Card Choreography Lab',
    masterRel: './components/c1-oiloil-ui.html',
    masterAbs: '/Users/missher/Documents/GeminiDesign/components/c1-oiloil-ui.html',
    skillRef: '~/.gemini/config/skills/gemini-design/references/styles/component-libraries.md',
    summary: '东方画纸质感与克制动效系统：米白画纸底 #FAF8F1、油画外框内卡、折扇展开、叠卡滑走、3D 翻转卡片与一镜到底平滑过渡。',
    bestFor: ['油画外框卡片', '卡片编排动效', '丝滑阻尼交互'],
    physics: [
      ['核心底色', '温润米白画纸 #FAF8F1 + 炭黑 #242422'],
      ['组件特色', '油画渐变外框 + 18px 纯白圆角内卡'],
      ['卡片动效', '叠卡滑走 / 折扇展开 / 翻转 / 整页展开 6 大编排'],
      ['动效调性', '260ms 阻尼轻浮，不抢内容焦点']
    ],
    swatches: [
      { label: '画纸米白', value: '#FAF8F1' },
      { label: '炭黑主钮', value: '#242422' },
      { label: '松绿胶囊', value: '#3D5A47' },
      { label: '画框灰蓝', value: '#B5C5D6' },
      { label: '画框暖沙', value: '#D8C5B8' }
    ],
    guardrails: [
      '采用温润米白画纸底与柔和油画外框，避免刺眼纯白与生硬边框',
      '按钮与筛选条保持极简炭黑/松绿克制层次，注重微动效阻尼'
    ],
    cssTokens: `:root { --bg: #FAF8F1; --surface: #FFFFFF; --charcoal: #242422; --sage: #3D5A47; }`
  },
  {
    id: '47-algorithmic-art-studio',
    code: '算法艺术',
    name: '生成式算法艺术与流场引擎',
    enName: 'Algorithmic Generative Art Lab',
    masterRel: './masters/47-algorithmic-art-studio.html',
    masterAbs: '/Users/missher/Documents/GeminiDesign/masters/47-algorithmic-art-studio.html',
    skillRef: '~/.gemini/config/skills/gemini-design/references/styles/gemini-originals-10.md',
    summary: '基于确定性随机种子与纯原生 Canvas 数学场方程的参数化艺术实验室：内置有机湍流、量子谐振、递归低语、力场动力学与随机结晶 5 种实时引擎，支持调参、指针引力交互与高清 PNG 导出。',
    bestFor: ['参数化算法艺术', 'Canvas 流场与分形', '高清 PNG 作品导出'],
    physics: [
      ['核心算法', '噪声流场 / 量子干涉 / 黄金分形 / 偶极引力 / 松弛晶格'],
      ['随机控制', 'mulberry32 确定性种子，任意参数组合可 100% 复现'],
      ['实时交互', '指针引力扰动 + 密度/频率/流速滑块与 4 套光谱色板'],
      ['原生性能', '纯 HTML5 Canvas 2D 零依赖运行，流畅支持高分屏']
    ],
    swatches: [
      { label: '深空画布', value: '#060B17' },
      { label: '冰蓝轨迹', value: '#38BDF8' },
      { label: '钴蓝光核', value: '#0A6CFF' },
      { label: '极光青绿', value: '#2DD4BF' },
      { label: '暖陶珊瑚', value: '#D97757' }
    ],
    guardrails: [
      '必须使用真实数学场与粒子/几何演化代码，严禁使用静态背景图冒充生成艺术',
      '保持控制面板克制低对比，让实时演化画布占据视觉绝对重心'
    ],
    cssTokens: `:root { --bg: #0B0D13; --panel: rgba(19,23,33,0.88); --accent: #4E9BFF; --ink: #F5F7FA; }`
  },
  {
    id: '55-dinggao-optical-motion',
    code: '定稿动效',
    name: '定稿 Dinggao 光学与物理动效实验室',
    enName: 'Dinggao Optical Motion Lab',
    masterRel: './frontend-design-skill/examples/dinggao-motion-lab/index.html',
    masterAbs: '/Users/missher/Documents/GeminiDesign/frontend-design-skill/examples/dinggao-motion-lab/index.html',
    skillRef: '~/.gemini/config/skills/gemini-design/references/styles/dinggao-optical-motion.md',
    summary: '遵循 @VaneAILab 五条定稿设计判断的物理光学实验室：折射液态玻璃 Dock（k=13 阻尼跟手）、磁力游标刻度尺（逢 5 加长加亮）、深黑 AI 思考流体环（光晕文字兜底）。',
    bestFor: ['折射液态玻璃 Dock', '磁力游标刻度尺', '深黑 AI 流体环'],
    physics: [
      ['单焦点收色', '纯白 / 深黑舞台 + 冰蓝到钴蓝单强调，严禁紫蓝霓虹'],
      ['指数阻尼', '1 - Math.exp(-13 * dt) 帧率无关顺滑跟手 + 5s 巡航'],
      ['精密刻度', '逢 5 加长加亮、两端渐隐、tabular-nums 零抖宽'],
      ['清晰兜底', '动态光效上的文字垫柔和暗色径向光晕保证对比度']
    ],
    swatches: [
      { label: '纯白舞台', value: '#FFFFFF' },
      { label: '深黑舞台', value: '#050608' },
      { label: '主焦钴蓝', value: '#2563EB' },
      { label: '冰蓝高光', value: '#60A5FA' },
      { label: '中性灰黑', value: '#0B0D12' }
    ],
    guardrails: [
      '彻底杜绝廉价紫蓝渐变与大面积霓虹发光',
      '必须响应真实指针速度阻尼并兼容 prefers-reduced-motion'
    ],
    cssTokens: `:root { --white: #FFFFFF; --black: #050608; --cobalt: #2563EB; --ice: #60A5FA; }`
  },
  {
    id: '53-codila-design-kit',
    code: '3D 拆层卡',
    name: '0xCodila 11 项资源卡与 3D 拆层展台',
    enName: 'Codila 00-10 Kit & 3D Layer Inspector',
    masterRel: './frontend-design-skill/examples/codila-design-kit/index.html',
    masterAbs: '/Users/missher/Documents/GeminiDesign/frontend-design-skill/examples/codila-design-kit/index.html',
    skillRef: '~/.gemini/config/skills/gemini-design/references/workflows/01-image-tweet-cloning.md',
    summary: '暖纸触感叠卡 + Bento 网格双视图切换 + 原生 <dialog> 3D 爆炸拆层滑杆，完整收录 00–10 全部 11 项 Google 官方前端设计资源与组合提示词。',
    bestFor: ['3D 四层爆炸拆解', '叠卡与 Bento 双视图', '11 项官方资源装配'],
    physics: [
      ['3D 拆层舞台', 'preserve-3d 四层平面 + Rotate / Separate 滑杆实时透视'],
      ['弹簧叠卡', '30−14=16px 同心圆角叠卡 + 浮动磨砂筛选 Dock'],
      ['无障碍闭环', '原生 <dialog closedby="any"> 关闭后焦点精准回退触发钮']
    ],
    swatches: [
      { label: '暖纸底色', value: '#F3F2EE' },
      { label: '纯白卡面', value: '#FFFFFF' },
      { label: '编辑墨黑', value: '#141518' },
      { label: '钴蓝强调', value: '#2563EB' },
      { label: '冰蓝内窗', value: '#E8F0FE' }
    ],
    guardrails: [
      '保留真实 00–10 官方链接与单项/组合提示词复制能力',
      '移动端叠卡位移严格不超出 390px 视口'
    ],
    cssTokens: `:root { --bg: #F3F2EE; --surface: #FFFFFF; --ink: #141518; --blue: #2563EB; }`
  }
];

window.buildDesignPrompt = function (style, options = {}) {
  const topic = (options.topic || '').trim() || '【在这里填入你的产品/页面主题，例如：我的 AI 模型管理后台】';
  const target = options.target || 'codex';
  const includeSuite = Boolean(options.includeSuite);
  const activePage = options.activePage || null;

  const targetMasterAbs = activePage ? activePage.abs : style.masterAbs;
  const pageHint = activePage ? `（当前选定子页：${activePage.label}）` : '';

  const swatchLines = style.swatches.map(s => `- ${s.label}: \`${s.value}\``).join('\n');
  const physicsLines = style.physics.map(([k, v]) => `- ${k}：${v}`).join('\n');
  const guardrailLines = style.guardrails.map((g, i) => `${i + 1}. ${g}`).join('\n');

  const suiteBlockCodex = includeSuite
    ? `\n### 配套 Dashboard 全家桶要求（已开启）\n- 请一次性按同一套视觉语言配套完成 **主总览 Dashboard + 核心业务列表/展示页 + 分组设置/表单页 + 登录认证页**，顶部或底部配统一切换导航，保证跨页风格、字号、圆角与明暗模式完全一致。\n`
    : '';

  const suiteBlockStandalone = includeSuite
    ? `\n### 配套 Dashboard 全家桶要求（已开启）\n- 在同一套视觉变量下同时交付可切换的 **总览 Dashboard、核心列表/卡片视图、分组设置表单、登录页** 四个模块，使用顶部或底部统一切换栏无缝流转，保持跨视图一致的留白、圆角与交互手感。\n`
    : '';

  if (target === 'tokens') {
    return `/* ${style.code} · ${style.name} (${style.enName}) — 核心 CSS Tokens */\n${style.cssTokens}\n\n/* 核心物理规则 */\n${style.physics.map(([k, v]) => `/* - ${k}: ${v} */`).join('\n')}`;
  }

  if (target === 'deepseek') {
    return `请你扮演资深前端视觉设计师，为「${topic}」输出一个完整、可直接双击离线运行的单文件 \`index.html\`（纯原生 HTML + CSS + JS，严禁使用 Tailwind 或外部 CDN，严禁省略代码或写占位数据）。

### 一、唯一视觉风格基准：${style.name}（${style.enName}）${pageHint}
${style.summary}

### 二、必须严格照抄的 CSS 视觉变量（不可擅自改成默认蓝灰或企业模板色）
\`\`\`css
${style.cssTokens}
\`\`\`

### 三、几何与物理硬约束
${physicsLines}

### 四、严禁踩坑清单
${guardrailLines}
${suiteBlockStandalone}
### 五、去 AI 模板味与响应式交付纪律
1. **两阶段先规划再落代码**：动手前先锁定 4–6 枚精确主色、字阶与唯一记忆点，自检并删去千篇一律的“等大圆角卡片堆砌”、无序列含义的 01/02/03 假编号、全大写装饰英文眉标和空洞营销套话。
2. **单点大胆、其余克制**：只在一处核心视觉（主视觉构图、光学材质或实时画布）大胆发力，其余区域安静留白；动效仅响应真实用户操作或承担单一入场编排，禁止随手给每张卡片乱加机械跳动。
3. **用户视角文案与真实交互**：用清晰主动动词命名按钮与状态反馈（动作词与结果提示保持一致），数字、时间、编号开启 \`font-variant-numeric: tabular-nums\`，完整实现可点击交互状态。
4. **全端适配**：严格适配 PC 1K（1920×1080 等比自适应，首屏呼吸感与重点一目了然）、平板端与手机端（390×844 零横向溢出、零截断）。`;
  }

  if (target === 'react') {
    return `请严格按照 **${style.name}（${style.enName}）** 设计母版规范，为「${topic}」开发 React + Tailwind 前端界面${pageHint}：

### 1. 必须锁死的 CSS 变量（写入 \`globals.css\`）
\`\`\`css
${style.cssTokens}
\`\`\`

### 2. 核心执行要求与去 AI 模板味纪律
1. **先规划自检再写代码**：把上方颜色、圆角公式、间距与表面物理写入 \`globals.css\`，组件中用 Tailwind arbitrary values（如 \`rounded-[var(--r-card)]\`）引用，绝不要让 Tailwind 默认圆角/阴影/灰色覆盖母版质感；先删去多余装饰元素、假序号与模板化卡片堆砌再落地。
2. **核心色板**：
${swatchLines}
3. **几何与视觉物理**：
${physicsLines}
4. **严格避坑**：
${guardrailLines}
${suiteBlockCodex}
5. **全端验收**：完成后在 PC 1K (1920×1080) 等比自适应、平板端与 390×844 手机端核对首屏构图、同心圆角、文字对比度、克制单语中文文案与主流程交互，确保与母版保持同一水准。`;
  }

  return `请严格模仿 **${style.name}（${style.enName}）** 视觉母版规范，为「${topic}」开发高完成度前端页面${pageHint}：

### 1. 视觉定位与核心 CSS 变量
${style.summary}
\`\`\`css
${style.cssTokens}
\`\`\`

### 2. 必须锁死的设计物理（${style.name}）
${physicsLines}

### 3. 核心色板（不得偏离）
${swatchLines}

### 4. 严禁踩坑清单
${guardrailLines}
${suiteBlockCodex}
### 5. 去 AI 模板味与全端验收标准
- **先定版式再落代码**：只在一处核心焦点大胆发力，其余版面保持克制留白；严禁把内容切碎成千篇一律的等大圆角卡片，严禁在中文标题上方堆砌全大写英文装饰眉标或无序列意义的假编号。
- **真实业务与用户视角文案**：将内容、数据结构与交互完整替换为「${topic}」的真实场景，使用明确主动动词与一致状态反馈，数字、指标与编号统一开启 \`tabular-nums\`。
- **全端实景验收**：交付前在 **PC 1K（1920×1080 等比自适应）**、**平板端** 与 **390×844（手机端）** 逐项检查，亲自点击全部主要交互并确认零横向溢出、零截断、零元素遮挡。`;
};
