// 24 Extracted High-Craft Dashboard Building Blocks — Design Studio
// Organized into 4 functional groups for plug-and-play Dashboard assembly.

window.GEMINI_DASHBOARD_BLOCKS = [
  {
    id: 'db-metrics',
    name: '核心指标与统计模块',
    subtitle: '等高 Bento 指标卡、趋势曲线、配额进度与年度活跃热力矩阵',
    accent: '#2563EB',
    items: [
      {
        id: 'kpi-sparkline',
        name: '趋势折线 KPI 卡',
        tag: '核心指标',
        desc: '等宽大数字 + 同比增幅胶囊 + 底部平滑 SVG 趋势迷你曲线',
        preview: 'kpi-sparkline',
        spec: '外框 24px 内垫 10px 内槽 14px，数值严格 tabular-nums，右上角涨跌胶囊，底部轻盈 SVG 面积折线。'
      },
      {
        id: 'quota-ring',
        name: '环形配额进度仪',
        tag: '配额监控',
        desc: '高对比度半圆/整圆进度环，实时呈现剩余额度、重置倒计时与日均消耗',
        preview: 'quota-ring',
        spec: 'conic-gradient 或 SVG stroke-dasharray 进度环 + 中心等宽百分比 + 底部三联消耗读数。'
      },
      {
        id: 'bento-kpi-matrix',
        name: '多维 Bento 数据舱',
        tag: '组合看板',
        desc: '1 大 3 小非对称圆角网格，同排强制等高齐平，兼顾焦点指标与明细对比',
        preview: 'bento-matrix',
        spec: 'grid-auto-rows: 1fr 锁定底边齐平，暖纸/深海内槽交替对比，形成清晰的视觉主次。'
      },
      {
        id: 'dual-bar-compare',
        name: '实时对比双柱卡',
        tag: '图表卡片',
        desc: '支持 7天 / 30天 / 本季切换的圆角双系列柱状图，峰值自动高亮聚焦',
        preview: 'dual-bar',
        spec: '顶部周期切换分段器 + 12 柱圆角柱状分布 + 悬停显示精确数值浮窗。'
      },
      {
        id: 'contrib-heatmap',
        name: '年度贡献热力矩阵',
        tag: '活跃热力',
        desc: '按月/周排列的 4 阶色阶贡献热力方块，支持极简银白与钴蓝双色切换',
        preview: 'heatmap',
        spec: '低噪矩阵方格 + 4 档透明度阶梯 + 右上角周期与色阶即时切换。'
      },
      {
        id: 'cost-pulse-card',
        name: '成本估算脉搏柱卡',
        tag: '费用统计',
        desc: '左侧 30 天估算总额、中间 22 根极简竖条脉搏分布、右侧单日均值',
        preview: 'cost-pulse',
        spec: '三栏紧凑布局，中间高密度极细圆角柱条 + 两侧大字等宽金额，清晰直给。'
      }
    ]
  },
  {
    id: 'db-tables',
    name: '数据表格与筛选交互',
    subtitle: '胶囊筛选条、质感表格、批量浮条与点击行滑出的侧边详情抽屉',
    accent: '#0EA5E9',
    items: [
      {
        id: 'filter-pill-bar',
        name: '多条件胶囊筛选栏',
        tag: '条件检索',
        desc: '搜索框 + 状态分段胶囊 + 排序下拉一体化收束条，零换行杂乱感',
        preview: 'filter-bar',
        spec: '统一 38px 高度胶囊行，柔和凹槽底 + 纯白激活滑块，小屏自动折叠无溢出。'
      },
      {
        id: 'tactile-data-table',
        name: '可排序质感数据表',
        tag: '核心列表',
        desc: '独立浮起圆角行卡设计，支持字段排序、状态徽章与悬停轻抬反馈',
        preview: 'data-table',
        spec: 'border-spacing 独立圆角行 + 等宽延迟/金额列右对齐 + 移动端自动横向平滑滚动。'
      },
      {
        id: 'bulk-action-dock',
        name: '批量操作底部浮条',
        tag: '高效批处理',
        desc: '勾选多行时底部弹性升起的磨砂深色操作胶囊，支持批量审批/导出/归档',
        preview: 'bulk-dock',
        spec: '固定底部居中毛玻璃胶囊，显示已选数量徽章 + 快捷动作按钮 + 一键取消选中。'
      },
      {
        id: 'row-detail-drawer',
        name: '行点击侧滑详情抽屉',
        tag: '详情展开',
        desc: '点击任意表格行从右侧平滑滑出 420px 详情面板，不打断当前列表上下文',
        preview: 'detail-drawer',
        spec: '半透明背板轻虚化 + 顶部标题与关闭钮 + 分组内槽元数据 + 底部主操作区。'
      },
      {
        id: 'status-progress-col',
        name: '状态徽章与进度列',
        tag: '表格单元',
        desc: '语义呼吸圆点徽章配内嵌迷你进度条，一眼识别运行中、灰度与待审批项',
        preview: 'status-col',
        spec: '低饱和柔色语义底 + 6px 呼吸状态点 + 64px 圆角迷你进度轨。'
      },
      {
        id: 'empty-skeleton-pack',
        name: '空状态与骨架加载态',
        tag: '兜底体验',
        desc: '温和插画空态引导卡与柔和扫光骨架屏，切换筛选时零版面跳动',
        preview: 'empty-skeleton',
        spec: '与真实卡片严格等高占位，低对比扫光动画 + 明确的重置或新建行动钮。'
      }
    ]
  },
  {
    id: 'db-ops',
    name: '协作审批与运维流',
    subtitle: '时间轴事件流、决策确认卡、全局命令面板与实时终端日志视口',
    accent: '#10B981',
    items: [
      {
        id: 'live-event-timeline',
        name: '实时事件时间轴',
        tag: '运维动态',
        desc: '左侧语义状态点竖线串联部署、告警与发布节点，支持展开变更明细',
        preview: 'timeline',
        spec: '纵向极细连接线 + 分类语义色点 + 右侧等宽相对时间戳，清晰回溯全链路。'
      },
      {
        id: 'approval-decision-card',
        name: '待审批决策确认卡',
        tag: '风控审批',
        desc: '清晰展示高风险变更参数、成本预估与申请人，一键点击批准或驳回',
        preview: 'approval-card',
        spec: '独立内槽参数摘要 + 高对比批准主钮与轻质感驳回次钮，点击即刻反馈审计状态。'
      },
      {
        id: 'notification-inbox',
        name: '通知中心分组列表',
        tag: '消息聚合',
        desc: '按今日/本周分组的可一键已读消息流，区分系统预警、协作提及与版本推送',
        preview: 'inbox-list',
        spec: '顶部全部已读开关 + 未读蓝点标识 + 类别过滤胶囊，无红点焦虑压迫感。'
      },
      {
        id: 'workspace-switcher',
        name: '多源工作区切换条',
        tag: '多端切换',
        desc: '顶部或侧栏多环境/多引擎胶囊切换栏，支持总览汇总与单源瞬间切换',
        preview: 'ws-switcher',
        spec: '品牌圆标 + 状态胶囊，激活态高亮反转并同步刷新全看板数据指标。'
      },
      {
        id: 'command-k-palette',
        name: '全局 ⌘K 命令检索面板',
        tag: '键盘提效',
        desc: '居中磨砂命令搜索框，支持页面跳转、快速新建与主题切换，全程键盘直达',
        preview: 'cmd-k',
        spec: 'Esc 轻关弹窗 + 分组快捷键提示徽章 + 高亮选中行平滑跟随方向键。'
      },
      {
        id: 'live-log-viewport',
        name: '终端实时日志流视口',
        tag: '实时诊断',
        desc: '深色等宽字体日志滚动窗，支持 INFO/WARN/ERR 级别过滤与暂停自动滚底',
        preview: 'log-stream',
        spec: '纯黑圆角内嵌视口 + 语义色彩级别标签 + 一键复制整段与清屏控制条。'
      }
    ]
  },
  {
    id: 'db-account',
    name: '设置、密钥与账户模块',
    subtitle: '分组触感开关、API 密钥保险箱、团队权限矩阵与订阅套餐卡',
    accent: '#8B5CF6',
    items: [
      {
        id: 'grouped-toggle-list',
        name: '分组触感开关列表',
        tag: '系统偏好',
        desc: '经典圆角凹槽分组行，每行配备清晰的说明文字与弹簧阻尼开关控件',
        preview: 'toggle-list',
        spec: '标题 + 单行解释 + 44×25px 弹簧滑动开关，开启呈现温润翠绿并即时提示保存。'
      },
      {
        id: 'api-key-vault',
        name: 'API 密钥安全保险箱',
        tag: '凭证管理',
        desc: '默认脱敏掩码展示密钥、支持一键复制、轮换重建与调用范围标签',
        preview: 'api-vault',
        spec: '等宽掩码栏 + 权限范围徽章 + 复制与轮换动作钮，防止误露明文。'
      },
      {
        id: 'team-role-matrix',
        name: '团队角色权限矩阵',
        tag: '组织管理',
        desc: '等高成员卡片矩阵，展示头像徽章、角色权限等级、在线态与近期提交数',
        preview: 'team-matrix',
        spec: '3 列等高圆角卡 + 在线呼吸标签 + 顶部一键邀请成员按钮。'
      },
      {
        id: 'plan-tier-cards',
        name: '订阅套餐对比卡片',
        tag: '商业化账单',
        desc: '月付/年付切换 + 推荐方案高亮描边 + 清晰的权益勾选列表与升级按钮',
        preview: 'pricing-cards',
        spec: '等高 3 栏套餐卡，中间主推卡配轻描边与高对比行动钮，价格使用等宽大字。'
      },
      {
        id: 'security-profile-card',
        name: '安全认证与登录卡片',
        tag: '身份验证',
        desc: '配套居中圆角登录/双因素验证卡片，支持密码、通行密钥与设备会话管理',
        preview: 'auth-card',
        spec: '420px 黄金宽度卡片，清晰输入框焦点态 + 硬件密钥/生物验证快捷入口。'
      },
      {
        id: 'floating-status-pill',
        name: '悬浮灵动状态胶囊',
        tag: '常驻挂件',
        desc: '页面角落或底部的极简暗黑状态浮标，实时展示额度百分比与重置倒计时',
        preview: 'float-pill',
        spec: '烟熏暗黑 999px 胶囊 + 翠绿呼吸状态环 + 点击展开详细用量面板。'
      }
    ]
  },
  {
    id: 'db-ai-commerce',
    name: 'AI 算力与业务转化模块',
    subtitle: '分位延迟曲线、购物转化漏斗、算力权重滑杆、现金流双柱与库存补货行',
    accent: '#0D9488',
    items: [
      {
        id: 'latency-percentile-chart',
        name: 'P50 / P95 / P99 分位延迟图',
        tag: 'AI 遥测',
        desc: '深空石板多曲线 SVG 图表，同屏对照中位数、长尾与峰值响应延迟',
        preview: 'latency-percentile',
        spec: '冰青 P50 / 钴蓝 P95 / 琥珀 P99 三层曲线 + 半透明微填充面积 + 等宽坐标刻度。'
      },
      {
        id: 'traffic-weight-balancer',
        name: '多区域集群流量权重器',
        tag: '算力路由',
        desc: '支持拖动实时调权与一键均衡的多区域节点滑杆组，自动归一化输出占比',
        preview: 'traffic-balancer',
        spec: '单行节点内网延迟状态 + 实时百分比读数 + 原生可拖拽范围滑块与自动归一化重算。'
      },
      {
        id: 'conversion-funnel-card',
        name: '全链路购物转化漏斗卡',
        tag: '电商增长',
        desc: '浏览、加购、结算、支付四级渐变条形漏斗，直观标注单步留存率与整体转化',
        preview: 'conversion-funnel',
        spec: '三栏对齐（步骤名 / 渐变实心条 / 等宽转化率），切换渠道平滑过渡宽度。'
      },
      {
        id: 'cashflow-dual-axis',
        name: '收支现金流双柱折线卡',
        tag: '财务总账',
        desc: '瑞士极净墨黑流入柱与浅灰流出柱并列，叠加翠绿净现金流趋势折线',
        preview: 'cashflow-dual',
        spec: '极淡虚线参考轴 + 圆角顶双柱 + 翠绿空心圆点折线，周期切换动态重绘。'
      },
      {
        id: 'sprint-velocity-ring',
        name: '迭代故事点燃尽进度卡',
        tag: '研发排期',
        desc: '展示当前 Sprint 故事点交付百分比、WIP 上限与高优 P0 剩余阻塞数',
        preview: 'sprint-velocity',
        spec: '暖雾白卡配圆角钴蓝进度条 + 右上角实时百分比 + 底部已交付/总故事点对照。'
      },
      {
        id: 'inventory-alert-row',
        name: 'SKU 库存水位与一键补货行',
        tag: '供应链履约',
        desc: '语义状态圆点标示告急/在途/充足水位，右侧提供即时生效的一键补货动作钮',
        preview: 'inventory-alert',
        spec: '左侧商品名与圆零 SKU 编码 + 中间可售天数 + 右侧高对比一键补货按钮与状态即时更新。'
      }
    ]
  }
];

window.buildDashboardBlockPrompt = function (group, block, options = {}) {
  const topic = (options.topic || '').trim() || '我的业务管理后台';
  const target = options.target || 'codex';
  const fullName = `${group.name} · ${block.name}`;

  if (target === 'tokens') {
    return `/* Dashboard 积木：${fullName} (${block.tag}) */\n/* 实现规格：${block.spec} */`;
  }
  if (target === 'deepseek') {
    return `请为「${topic}」输出一个零依赖、可直接离线运行的单文件 HTML，重点高质量实现 Dashboard 模块 **${block.name}**（${block.desc}）：\n- 模块规格：${block.spec}\n- 视觉要求：暖纸浅色与暗夜玻璃双模兼容、同心圆角（外 24px / 垫 10px / 内 14px）、等高卡片齐平、数字开启 tabular-nums、纯中文清晰表达，适配 PC 1K (1920×1080) 等比自适应、平板端与 390×844 手机端 零溢出。`;
  }
  if (target === 'react') {
    return `请为「${topic}」开发 React + Tailwind 版本的 Dashboard 模块 **${fullName}**：\n- **模块功能与质感**：${block.desc}\n- **设计规格**：${block.spec}\n- **验收要求**：保持暖纸浅色 / 暗夜玻璃双模兼容、同心圆角（外 24px / 垫 10px / 内 14px）、真实可点击交互状态与等高齐平排版，完成后在 PC 1K (1920×1080) 等比自适应、平板端与 390×844 手机端 实测验收。`;
  }
  return `请为「${topic}」构建高质量 Dashboard 模块 **${fullName}**：\n\n### 1. 模块目标与物理规格\n- **目标模块**：${block.name}（${block.tag}）\n- **核心体验**：${block.desc}\n- **实现规范**：${block.spec}\n\n### 2. 去 AI 模板味与全端验收标准\n- 同心圆角（外 24px / 垫 10px / 内 14px）、浅暖与暗夜玻璃双模兼容、同排等高对齐；严禁堆砌多余全大写英文装饰眉标或无意义假编号。\n- 使用面向用户目标的清晰主动动词，真实交互状态且数字开启 \`tabular-nums\`，在 PC 1K (1920×1080) 等比自适应、平板端与 390×844 手机端零溢出验收。`;
};
