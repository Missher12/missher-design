(function () {
  const STYLES = window.GEMINI_DESIGN_STYLES || [];
  const LIBS = window.GEMINI_COMPONENT_LIBS || [];
  const SHOWCASES = window.OILOIL_WORKS || [];
  // 整页实景（OIL 141 套）保持展示
  const SHOW_SHOWCASES = true;
  const DB_BLOCKS = window.GEMINI_DASHBOARD_BLOCKS || [];
  const DY40 = window.DOUYIN_40_STYLES || [];
  const COMP_CATALOG = window.GEMINI_COMPONENTS_CATALOG || [];
  const PALETTES = window.COLOR_PALETTES || [];
  const ECO_GROUPS = window.GEMINI_ECOSYSTEM_GROUPS || [];
  const COVER_IDS = new Set(window.COVER_IDS || []);

  const DASHBOARD_MASTER_IDS = [
    '57-ledger-treasury-console',
    '58-llm-observability-deck',
    '59-commerce-pulse-workbench',
    '60-sprint-roadmap-studio',
    '54-employee-roster-dashboard',
    '50-pure-sky-nav90-suite',
    '51-pure-sky-horizontal',
    '52-pure-sky-vertical',
    '44-blue-white-optical-liquid-glass',
    '45-azure-water-drop-glass',
    '46-sapphire-crystal-menubar',
    '24-dark-optical-liquid-glass',
    '42-gemini-alpine-aerospace',
    '43-gemini-mediterranean-aegean',
    '36-gemini-avionics-horology',
    '23-flagship-dashboard-suite',
    '01-editorial-tactile',
    '02-blue-white-bento',
    '03-apple-structural-ios',
    '04-apple-liquid-glass',
    '06-linear-obsidian',
    '07-swiss-editorial',
    '08-soft-clay',
    '09-botanical-sage',
    '10-aurora-prism',
    '21-tactile-80-70-ncards'
  ];

  const totalCompCount = COMP_CATALOG.reduce(
    (sum, lib) => sum + lib.categories.reduce((s2, c) => s2 + c.items.length, 0),
    0
  );
  const totalDbBlockCount = DB_BLOCKS.reduce((sum, g) => sum + g.items.length, 0);
  const totalEcoCount = ECO_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

  const state = {
    section: 'masters', // 'masters' | 'dashboard' | 'components' | 'styles40' | 'palettes' | 'ecosystem'
    query: '',
    category: 'all',
    showcaseCat: 'all',
    dbCat: 'masters-only',
    dy40Group: 'all',
    palCat: 'all',
    palLimit: 72,
    ecoGroup: 'all',
    compLib: 'all',
    compCat: 'all',
    target: 'codex',
    topic: '',
    includeSuite: false,
    activeItemId: null,
    activeItemType: 'style', // 'style' | 'showcase' | 'dy40' | 'palette' | 'eco'
    activeEcoGroupId: null,
    activePageIdx: 0,
    viewport: 'desktop'
  };

  const globalSearchInput = document.getElementById('globalSearchInput');
  const labRibbonWrap = document.getElementById('labRibbonWrap');
  const labRibbon = document.getElementById('labRibbon');
  const gallery = document.getElementById('gallery');
  const showcaseSection = document.getElementById('showcaseSection');
  const showcaseChapterHead = document.getElementById('showcaseChapterHead');
  const showcaseChapterCount = document.getElementById('showcaseChapterCount');
  const showcaseGrid = document.getElementById('showcaseGrid');
  const showcaseCatPills = document.getElementById('showcaseCatPills');

  const dbBlocksSection = document.getElementById('dbBlocksSection');
  const dbGroups = document.getElementById('dbGroups');

  const dy40Section = document.getElementById('dy40Section');
  const dy40GroupPills = document.getElementById('dy40GroupPills');
  const dy40Grid = document.getElementById('dy40Grid');

  const compExplorer = document.getElementById('compExplorer');
  const compCatPills = document.getElementById('compCatPills');
  const compGroups = document.getElementById('compGroups');

  const masterFilterRow = document.getElementById('masterFilterRow');
  const dbFilterRow = document.getElementById('dbFilterRow');
  const compFilterRow = document.getElementById('compFilterRow');
  const stylesFilterRow = document.getElementById('stylesFilterRow');
  const palFilterRow = document.getElementById('palFilterRow');
  const palSection = document.getElementById('palSection');
  const palGrid = document.getElementById('palGrid');
  const palLoadMore = document.getElementById('palLoadMore');
  const palMoreBtn = document.getElementById('palMoreBtn');
  const palAllBtn = document.getElementById('palAllBtn');
  const ecoFilterRow = document.getElementById('ecoFilterRow');
  const ecoGroupPills = document.getElementById('ecoGroupPills');
  const ecoSection = document.getElementById('ecoSection');
  const ecoGroups = document.getElementById('ecoGroups');

  const topicInput = document.getElementById('projectTopicInput');
  const modalTopicInput = document.getElementById('modalTopicInput');
  const dialog = document.getElementById('inspectorDialog');
  const modalBody = document.getElementById('modalBody');
  const modalExpandBtn = document.getElementById('modalExpandBtn');
  const modalExpandLabel = document.getElementById('modalExpandLabel');
  const previewStage = document.getElementById('previewStage');
  const viewportReadout = document.getElementById('viewportReadout');
  const masterIframe = document.getElementById('masterIframe');
  const iframeFrame = document.getElementById('iframeFrame');
  let iframeLoadTimer = null;

  function loadPreviewUrl(url) {
    if (!masterIframe || !iframeFrame) return;
    clearTimeout(iframeLoadTimer);
    iframeFrame.classList.add('is-loading');
    masterIframe.src = url;
    if (openStandaloneLink) openStandaloneLink.href = url;
    iframeLoadTimer = setTimeout(() => iframeFrame.classList.remove('is-loading'), 2400);
  }
  masterIframe?.addEventListener('load', () => {
    clearTimeout(iframeLoadTimer);
    iframeFrame?.classList.remove('is-loading');
  });
  const modalSubpages = document.getElementById('modalSubpages');
  const modalCode = document.getElementById('modalCode');
  const modalTitleText = document.getElementById('modalTitleText');
  const modalSwatches = document.getElementById('modalSwatches');
  const modalPhysics = document.getElementById('modalPhysics');
  const modalPromptPre = document.getElementById('modalPromptPre');
  const openStandaloneLink = document.getElementById('openStandaloneLink');
  const suiteToggleBtn = document.getElementById('suiteToggleBtn');
  const modalSuiteBtn = document.getElementById('modalSuiteBtn');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  function escHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function showToast(msg) {
    clearTimeout(toastTimer);
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyText(text, triggerBtn, okMsg) {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (_) {}
    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand('copy'); } catch (_) {}
      ta.remove();
    }
    if (triggerBtn) {
      triggerBtn.setAttribute('data-copied', '');
      setTimeout(() => triggerBtn.removeAttribute('data-copied'), 1400);
    }
    showToast(ok ? (okMsg || '已复制到剪贴板') : '复制失败，请手动选中复制');
  }

  function findItem(id) {
    return STYLES.find(x => x.id === id) || LIBS.find(x => x.id === id) || null;
  }
  function findShowcase(id) { return SHOWCASES.find(x => x.id === id) || null; }
  function findDy40(slug) { return DY40.find(x => x.slug === slug) || null; }
  function findPalette(id) { return PALETTES.find(x => x.id === id) || null; }
  function findEcoItem(groupId, itemId) {
    const g = ECO_GROUPS.find(x => x.id === groupId);
    if (!g) return null;
    const item = g.items.find(x => x.id === itemId);
    return item ? { group: g, item } : null;
  }

  function buildShowcasePrompt(w, options = {}) {
    const topic = (options.topic || '').trim() || `${w.name} 同款风格页面`;
    const target = options.target || 'codex';
    const includeSuite = Boolean(options.includeSuite);
    const suiteHint = includeSuite
      ? `\n- **配套 Dashboard 全家桶（已开启）**：在同一套视觉色调、字体与圆角体系下，额外配套总览 Dashboard、业务列表、系统设置与登录认证页。`
      : '';

    if (target === 'tokens') {
      return `/* ${w.name} · ${w.desc} (${w.oilCatLabel}) */\n/* 在线实景参考：${w.liveUrl} */`;
    }
    if (target === 'deepseek') {
      return `请你扮演资深前端视觉设计师，参考实景案例「${w.name}（${w.desc}）」的排版结构、留白节奏与质感，为「${topic}」生成一个完整可离线运行的单文件 HTML：\n- 实景视觉参考：${w.liveUrl}\n- 场景归属：${w.oilCatLabel}${suiteHint}\n- 要求：无外部 CDN、无模板塑料感、干净单语中文、真实交互状态、PC 1K (1920×1080) 等比自适应、平板端与手机端 (390×844) 零横向溢出。`;
    }
    return `请参照全场景实景案例 **${w.name}（${w.desc}）** 的整页视觉画风与版式结构，为「${topic}」开发前端页面：\n\n### 1. 参照基准\n- **实景参考页**：${w.liveUrl}\n- **场景类型**：${w.oilCatLabel}\n\n### 2. 设计要求\n- **核心纪律**：整页从首屏到页脚锁定同一套色调、字体与同心圆角，禁止拼凑模板卡片或堆砌无意义英文大写眉标；所有内容与交互完整替换为「${topic}」的真实业务场景。${suiteHint}\n- **验收标准**：在 PC 1K (1920×1080) 等比自适应、平板端与手机端 (390×844) 全端验收，确认零截断、零溢出且全部交互真实响应。`;
  }

  /* ========================================================================
     Bespoke Miniature UI Previews for ALL 24 Extracted Dashboard Blocks
     ======================================================================== */
  function renderDashboardBlockPreview(block) {
    switch (block.preview) {
      case 'kpi-sparkline':
        return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:4px;"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:17px;">¥128.4k</strong><span style="font-size:9.5px;padding:1px 7px;border-radius:99px;background:var(--ok-bg);color:var(--ok);font-weight:700;">+18.4%</span></div><svg viewBox="0 0 180 34" style="width:100%;height:30px;"><path d="M0 28 C30 24, 52 10, 88 16 C120 22, 148 6, 180 8" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/></svg></div></div>`;
      case 'quota-ring':
        return `<div class="comp-mini-stage dark"><div style="display:flex;align-items:center;gap:14px;"><div style="width:54px;height:54px;border-radius:50%;background:conic-gradient(#22E556 0 86%, rgba(255,255,255,0.12) 86% 100%);display:grid;place-items:center;"><span style="width:38px;height:38px;border-radius:50%;background:#111520;display:grid;place-items:center;font-family:var(--font-mono);font-size:11px;font-weight:800;">94%</span></div><div style="font-size:10px;display:grid;gap:2px;"><strong>本周剩余配额</strong><span style="color:#9AA0AE;">6 天后自动重置</span></div></div></div>`;
      case 'bento-matrix':
        return `<div class="comp-mini-stage"><div style="width:100%;height:66px;display:grid;grid-template-columns:1.35fr 1fr;gap:6px;"><div style="background:#141722;color:#FFF;border-radius:9px;padding:7px 9px;display:flex;flex-direction:column;justify-content:space-between;"><span style="font-size:9px;opacity:.7;">总吞吐</span><strong style="font-size:15px;">16.9M</strong></div><div style="display:grid;gap:6px;"><span style="border-radius:7px;background:var(--accent-soft);display:block;"></span><span style="border-radius:7px;background:var(--ok-bg);display:block;"></span></div></div></div>`;
      case 'dual-bar':
        return `<div class="comp-mini-stage"><div class="m-bars"><i style="height:40%"></i><i class="hi" style="height:64%"></i><i style="height:52%"></i><i class="hi" style="height:92%"></i><i style="height:66%"></i><i class="hi" style="height:84%"></i><i style="height:58%"></i></div></div>`;
      case 'heatmap': {
        const cls = ['', 'l1', 'l2', 'l3', 'l1', 'l2', '', 'l3', 'l2', 'l1', 'l1', 'l3', 'l2', '', 'l1', 'l3', 'l2', 'l1', '', 'l2'];
        return `<div class="comp-mini-stage dark"><div class="m-heat">${cls.map(c => `<i class="${c}"></i>`).join('')}</div></div>`;
      }
      case 'cost-pulse':
        return `<div class="comp-mini-stage dark"><div style="width:100%;display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:end;"><div><div style="font-size:9px;color:#9AA0AE;">30 天估算</div><strong style="font-size:14px;">¥1,284</strong></div><div class="m-bars dark" style="height:40px;"><i style="height:32%"></i><i style="height:56%"></i><i style="height:42%"></i><i class="hi" style="height:90%"></i><i style="height:68%"></i><i class="hi" style="height:82%"></i><i style="height:46%"></i></div></div></div>`;
      case 'filter-bar':
        return `<div class="comp-mini-stage"><div style="width:100%;display:flex;gap:5px;align-items:center;"><span style="flex:1;height:26px;border-radius:99px;background:var(--surface);border:1px solid var(--border);padding:0 9px;display:flex;align-items:center;font-size:9.5px;color:var(--ink-3);">⌕ 筛选任务…</span><span style="padding:4px 9px;border-radius:99px;background:var(--pill-bg);color:var(--pill-ink);font-size:9.5px;font-weight:700;">运行中</span><span style="padding:4px 8px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:9.5px;">灰度</span></div></div>`;
      case 'data-table':
        return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:5px;"><div style="display:flex;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:5px 8px;font-size:9.5px;"><strong>检索编排引擎</strong><span style="color:var(--ok);font-weight:700;">99.98%</span></div><div style="display:flex;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:5px 8px;font-size:9.5px;"><strong>配额计费网关</strong><span style="color:var(--accent);font-weight:700;">46ms</span></div></div></div>`;
      case 'bulk-dock':
        return `<div class="comp-mini-stage"><div style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:99px;background:#14161D;color:#F8FAFC;font-size:10px;box-shadow:0 8px 18px rgba(0,0,0,0.22);"><span style="padding:1px 6px;border-radius:99px;background:#2563EB;font-weight:700;">已选 4</span><span>批量审批</span><span style="opacity:.65;">导出</span></div></div>`;
      case 'detail-drawer':
        return `<div class="comp-mini-stage"><div style="width:100%;height:64px;border-radius:10px;background:var(--well);border:1px solid var(--border);display:grid;grid-template-columns:1fr 78px;overflow:hidden;"><div style="padding:8px;display:grid;gap:5px;"><i style="height:6px;width:68%;border-radius:99px;background:var(--border-strong);display:block;"></i><i style="height:6px;width:48%;border-radius:99px;background:var(--border);display:block;"></i></div><div style="background:var(--surface);border-left:1px solid var(--border-strong);padding:7px;display:grid;gap:4px;"><span style="font-size:8.5px;font-weight:700;">详情抽屉</span><span style="height:14px;border-radius:5px;background:var(--accent-soft);display:block;"></span><span style="height:12px;border-radius:99px;background:var(--pill-bg);display:block;"></span></div></div></div>`;
      case 'status-col':
        return `<div class="comp-mini-stage"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;background:var(--surface);border:1px solid var(--border);border-radius:10px;"><span style="padding:2px 8px;border-radius:99px;background:var(--ok-bg);color:var(--ok);font-size:9.5px;font-weight:700;">● 运行中</span><div style="flex:1;height:6px;border-radius:99px;background:var(--well);overflow:hidden;"><i style="display:block;width:78%;height:100%;background:var(--ok);"></i></div><strong style="font-size:10px;">78%</strong></div></div>`;
      case 'empty-skeleton':
        return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:6px;"><span style="height:10px;width:64%;border-radius:99px;background:linear-gradient(90deg,var(--border),var(--border-strong),var(--border));"></span><span style="height:8px;width:90%;border-radius:99px;background:var(--border);"></span><span style="height:8px;width:46%;border-radius:99px;background:var(--border);"></span></div></div>`;
      case 'timeline':
        return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:5px;padding-left:10px;border-left:2px solid var(--accent);font-size:9.5px;"><div><strong>华东网关灰度完成</strong> <span style="color:var(--ink-3);">2m 前</span></div><div style="color:var(--ink-2);">令牌包 v4.2 发布 <span style="color:var(--ink-3);">14m 前</span></div></div></div>`;
      case 'approval-card':
        return `<div class="comp-mini-stage"><div style="width:100%;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:7px 9px;display:grid;gap:6px;"><div style="font-size:9.5px;font-weight:600;">扩容推理节点至 12 副本</div><div style="display:flex;gap:6px;"><span style="flex:1;text-align:center;padding:3px;border-radius:7px;background:var(--well);font-size:9.5px;">驳回</span><span style="flex:1;text-align:center;padding:3px;border-radius:7px;background:var(--accent);color:#FFF;font-size:9.5px;font-weight:700;">批准执行</span></div></div></div>`;
      case 'inbox-list':
        return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:5px;"><div style="display:flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:5px 8px;font-size:9.5px;"><i style="width:6px;height:6px;border-radius:50%;background:var(--accent);display:block;"></i><strong>额度达到 80% 阈值</strong></div><div style="display:flex;align-items:center;gap:6px;padding:3px 8px;font-size:9.5px;color:var(--ink-3);"><span>回归测试 128 项全部通过</span></div></div></div>`;
      case 'ws-switcher':
        return `<div class="comp-mini-stage"><div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:center;"><span style="padding:4px 10px;border-radius:99px;background:var(--pill-bg);color:var(--pill-ink);font-size:10px;font-weight:700;">生产集群</span><span style="padding:4px 10px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:10px;">灰度环境</span><span style="padding:4px 10px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:10px;">边缘节点</span></div></div>`;
      case 'cmd-k':
        return `<div class="comp-mini-stage"><div style="width:100%;display:flex;justify-content:space-between;align-items:center;padding:7px 11px;border-radius:99px;background:var(--surface);border:1px solid var(--border-strong);font-size:10.5px;color:var(--ink-3);"><span>搜索页面、指令或切换主题…</span><kbd style="padding:1px 6px;border-radius:5px;background:var(--well);font-family:var(--font-mono);font-size:9.5px;color:var(--ink-1);">⌘K</kbd></div></div>`;
      case 'log-stream':
        return `<div class="comp-mini-stage dark"><div style="width:100%;font-family:var(--font-mono);font-size:9px;display:grid;gap:3px;text-align:left;"><div><span style="color:#34D399;">[INFO]</span> gateway sync ready 32ms</div><div><span style="color:#60A5FA;">[LIVE]</span> 12 replicas healthy ✓</div></div></div>`;
      case 'toggle-list':
        return `<div class="comp-mini-stage"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:8px 10px;"><span style="font-size:10.5px;font-weight:600;">异常延迟自动降级</span><span class="m-sw" style="background:var(--ok);"><i></i></span></div></div>`;
      case 'api-vault':
        return `<div class="comp-mini-stage"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:7px 9px;font-family:var(--font-mono);font-size:9.5px;"><span>gd_live_98f2••••a41e</span><span style="padding:2px 7px;border-radius:99px;background:var(--well);font-family:var(--font-sans);font-weight:600;">复制</span></div></div>`;
      case 'team-matrix':
        return `<div class="comp-mini-stage"><div style="display:flex;gap:8px;align-items:center;">${[['林','#2563EB'],['陆','#10B981'],['苏','#8B5CF6']].map(([t,c]) => `<div style="display:grid;place-items:center;gap:3px;"><span style="width:28px;height:28px;border-radius:9px;background:${c};color:#FFF;display:grid;place-items:center;font-size:11px;font-weight:800;">${t}</span><span style="font-size:8.5px;color:var(--ink-3);">在线</span></div>`).join('')}</div></div>`;
      case 'pricing-cards':
        return `<div class="comp-mini-stage"><div style="width:100%;display:grid;grid-template-columns:1fr 1fr;gap:6px;"><div style="background:var(--surface);border:1px solid var(--border);border-radius:9px;padding:6px 8px;"><div style="font-size:8.5px;color:var(--ink-3);">标准版</div><strong style="font-size:13px;">¥99</strong></div><div style="background:var(--surface);border:1.5px solid var(--accent);border-radius:9px;padding:6px 8px;"><div style="font-size:8.5px;color:var(--accent);font-weight:700;">专业版 ★</div><strong style="font-size:13px;">¥299</strong></div></div></div>`;
      case 'auth-card':
        return `<div class="comp-mini-stage"><div style="width:86%;background:var(--surface);border:1px solid var(--border);border-radius:11px;padding:7px 9px;display:grid;gap:5px;"><span style="height:14px;border-radius:6px;background:var(--well);display:block;"></span><span style="height:16px;border-radius:99px;background:var(--pill-bg);color:var(--pill-ink);display:grid;place-items:center;font-size:9px;font-weight:700;">安全登录</span></div></div>`;
      case 'latency-percentile':
        return `<div class="comp-mini-stage dark" style="background:#0B0F17;"><div style="width:100%;display:grid;gap:4px;"><div style="display:flex;justify-content:space-between;font-size:9px;color:#94A3B8;"><strong style="color:#F8FAFC;">P95 342ms</strong><span style="color:#38BDF8;">P50 / P95 / P99</span></div><svg viewBox="0 0 180 40" style="width:100%;height:34px;"><path d="M0 14 L36 10 L72 16 L108 11 L144 13 L180 9" fill="none" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round"/><path d="M0 24 L36 21 L72 25 L108 22 L144 23 L180 20" fill="none" stroke="#3B82F6" stroke-width="1.8" stroke-linecap="round"/><path d="M0 34 L36 32 L72 33 L108 31 L144 33 L180 31" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round"/></svg></div></div>`;
      case 'traffic-balancer':
        return `<div class="comp-mini-stage dark" style="background:#0B0F17;"><div style="width:100%;display:grid;gap:6px;font-size:9px;"><div style="display:grid;gap:3px;"><div style="display:flex;justify-content:space-between;"><span style="color:#E2E8F0;">华东 A100</span><strong style="color:#38BDF8;">40%</strong></div><div style="height:5px;border-radius:99px;background:rgba(148,163,184,0.2);overflow:hidden;"><i style="display:block;width:40%;height:100%;background:#38BDF8;"></i></div></div><div style="display:grid;gap:3px;"><div style="display:flex;justify-content:space-between;"><span style="color:#E2E8F0;">华北 H200</span><strong style="color:#38BDF8;">30%</strong></div><div style="height:5px;border-radius:99px;background:rgba(148,163,184,0.2);overflow:hidden;"><i style="display:block;width:30%;height:100%;background:#3B82F6;"></i></div></div></div></div>`;
      case 'conversion-funnel':
        return `<div class="comp-mini-stage" style="background:#F5F8FA;"><div style="width:100%;display:grid;gap:5px;font-size:9px;"><div style="display:flex;align-items:center;gap:6px;"><span style="width:28px;color:#475569;">浏览</span><span style="flex:1;height:11px;border-radius:4px;background:linear-gradient(90deg,#0D9488,#14B8A6);"></span><strong style="color:#0F172A;">100%</strong></div><div style="display:flex;align-items:center;gap:6px;"><span style="width:28px;color:#475569;">加购</span><span style="width:54%;height:11px;border-radius:4px;background:linear-gradient(90deg,#0D9488,#14B8A6);"></span><strong style="color:#0F172A;margin-left:auto;">18.0%</strong></div><div style="display:flex;align-items:center;gap:6px;"><span style="width:28px;color:#475569;">支付</span><span style="width:24%;height:11px;border-radius:4px;background:#0F766E;"></span><strong style="color:#0D9488;margin-left:auto;">4.12%</strong></div></div></div>`;
      case 'cashflow-dual':
        return `<div class="comp-mini-stage" style="background:#F8F8F6;"><div style="width:100%;height:54px;display:flex;align-items:flex-end;justify-content:space-around;position:relative;padding:0 8px;">${[[38,20],[46,24],[42,18],[48,22]].map(([a,b]) => `<div style="display:flex;align-items:flex-end;gap:3px;"><i style="width:9px;height:${a}px;border-radius:3px 3px 0 0;background:#111315;display:block;"></i><i style="width:9px;height:${b}px;border-radius:3px 3px 0 0;background:#D4D8E0;display:block;"></i></div>`).join('')}<svg viewBox="0 0 160 44" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;"><path d="M18 30 L58 24 L98 22 L142 15" fill="none" stroke="#15803D" stroke-width="2" stroke-linecap="round"/></svg></div></div>`;
      case 'sprint-velocity':
        return `<div class="comp-mini-stage" style="background:#F5F4F0;"><div style="width:100%;background:#FFFFFF;border:1px solid #E4E2DA;border-radius:10px;padding:8px 10px;display:grid;gap:6px;"><div style="display:flex;justify-content:space-between;font-size:9.5px;"><span style="color:#52525B;">Sprint 24 交付进度</span><strong style="color:#2563EB;">68%</strong></div><div style="height:6px;border-radius:99px;background:#ECEAE3;overflow:hidden;"><i style="display:block;width:68%;height:100%;background:#2563EB;border-radius:99px;"></i></div><div style="display:flex;justify-content:space-between;font-size:8.5px;color:#71717A;"><span>已交付 32 / 47 pt</span><span>P0 剩余 1</span></div></div></div>`;
      case 'inventory-alert':
        return `<div class="comp-mini-stage" style="background:#F5F8FA;"><div style="width:100%;background:#FFFFFF;border:1px solid #E2EBF0;border-radius:10px;padding:7px 9px;display:flex;align-items:center;justify-content:space-between;gap:6px;"><div style="display:grid;gap:2px;"><strong style="font-size:9.5px;color:#0F172A;">蓝牙耳机 Air</strong><span style="font-size:8.5px;color:#EA580C;font-weight:700;">● 告急 · 84 件</span></div><span style="padding:3px 7px;border-radius:6px;background:#EA580C;color:#FFF;font-size:8.5px;font-weight:700;">补货 +200</span></div></div>`;
      default:
        return `<div class="comp-mini-stage dark"><div style="display:inline-flex;align-items:center;gap:7px;padding:7px 14px;border-radius:99px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);font-size:11px;font-weight:600;"><span style="width:9px;height:9px;border-radius:50%;border:2px solid #22E556;box-shadow:0 0 8px #22E556;"></span><span>周额度 97% · 6 天重置</span></div></div>`;
    }
  }

  /* ========================================================================
     Bespoke Live Visual Previews for ALL 181 Native Component Cards
     ======================================================================== */
  function renderCompPreview(lib, cat, comp) {
    const n = (comp.name + ' ' + comp.zh).toLowerCase();
    const kit = comp.kitId || cat.kitId || 'c3-heroui-pro';

    // 0.0 Dinggao Optical Motion, Codila 3D Layer Inspector & Employee Roster Previews
    if (kit === '55-dinggao-optical-motion') {
      if (n.includes('dock') || n.includes('折射')) {
        return `<div class="comp-mini-stage" data-open-kit="${kit}" style="cursor:pointer;background:#FFFFFF;"><div style="display:inline-flex;align-items:center;gap:12px;padding:9px 16px;border-radius:999px;background:#F8F9FB;border:1px solid rgba(11,13,18,0.08);box-shadow:0 8px 20px -10px rgba(11,13,18,0.14);position:relative;"><span style="width:12px;height:12px;border:1.5px solid #475569;border-radius:3px;"></span><span style="width:12px;height:12px;border:1.5px solid #475569;border-radius:50%;"></span><span style="width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFFFFF,rgba(96,165,250,0.22));border:1.5px solid rgba(37,99,235,0.45);box-shadow:0 6px 14px rgba(37,99,235,0.2);display:grid;place-items:center;font-size:11px;color:#0B0D12;font-weight:700;">◈</span><span style="width:12px;height:12px;border:1.5px solid #475569;border-radius:50%;"></span><span style="width:12px;height:12px;border:1.5px solid #475569;border-radius:3px;"></span></div></div>`;
      }
      if (n.includes('vernier') || n.includes('游标')) {
        return `<div class="comp-mini-stage" data-open-kit="${kit}" style="cursor:pointer;background:#F8F9FB;"><div style="width:92%;display:grid;gap:7px;justify-items:center;"><strong style="font-family:var(--font-mono);font-size:15px;color:#0B0D12;letter-spacing:-0.03em;">48.5 <span style="font-size:9px;color:#2563EB;">mm</span></strong><div style="display:flex;align-items:flex-end;gap:4px;height:22px;">${[8,8,8,8,15,8,8,8,8,20,8,8,8,8,15,8,8,8,8].map((h,i)=>`<i style="width:${i===9?2:1.2}px;height:${h}px;background:${i===9?'#2563EB':h===15?'#0B0D12':'rgba(11,13,18,0.22)'};opacity:${1-Math.abs(i-9)*0.08};display:block;border-radius:1px;"></i>`).join('')}</div></div></div>`;
      }
      return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;background:#050608;"><div style="width:66px;height:66px;border-radius:50%;border:1.5px solid rgba(96,165,250,0.65);box-shadow:0 0 18px rgba(37,99,235,0.35),inset 0 0 14px rgba(37,99,235,0.25);display:grid;place-items:center;"><div style="padding:5px 8px;border-radius:99px;background:radial-gradient(circle,rgba(5,6,8,0.88),transparent);text-align:center;line-height:1.1;"><strong style="font-family:var(--font-mono);font-size:11px;color:#FFFFFF;">242.6</strong><div style="font-family:var(--font-mono);font-size:6.5px;color:#93C5FD;">TOK/S</div></div></div></div>`;
    }
    if (kit === '53-codila-design-kit') {
      if (n.includes('3d') || n.includes('拆层')) {
        return `<div class="comp-mini-stage" data-open-kit="${kit}" style="cursor:pointer;background:linear-gradient(155deg,#E2ECFB,#DCE8FA);"><div style="position:relative;width:88px;height:56px;transform:rotateX(52deg) rotateZ(-22deg);transform-style:preserve-3d;"><span style="position:absolute;inset:0;border-radius:8px;background:#FBF4DE;border:1px solid rgba(180,145,70,0.3);transform:translateY(14px);"></span><span style="position:absolute;inset:0;border-radius:8px;background:#FFFFFF;border:1px solid rgba(20,21,24,0.12);transform:translateY(5px);"></span><span style="position:absolute;inset:0;border-radius:8px;background:#2B597E;transform:translateY(-5px);"></span><span style="position:absolute;inset:0;border-radius:8px;background:rgba(148,180,210,0.58);border:1px solid rgba(255,255,255,0.65);transform:translateY(-14px);"></span></div></div>`;
      }
      return `<div class="comp-mini-stage" data-open-kit="${kit}" style="cursor:pointer;background:#F3F2EE;"><div style="position:relative;width:118px;height:60px;"><span style="position:absolute;inset:0;border-radius:12px;background:#FFFFFF;border:1px solid rgba(20,21,24,0.08);transform:translate(10px,5px) rotate(3deg);opacity:0.7;"></span><span style="position:absolute;inset:0;border-radius:12px;background:#FFFFFF;border:1px solid rgba(20,21,24,0.09);box-shadow:0 8px 18px -8px rgba(20,21,24,0.18);padding:7px 9px;display:flex;flex-direction:column;justify-content:space-between;"><strong style="font-size:9.5px;color:#141518;">00-10 Design Kit</strong><span style="font-family:var(--font-mono);font-size:8px;color:#2563EB;">Deck ⇄ Bento</span></span></div></div>`;
    }
    if (kit === '54-employee-roster-dashboard') {
      return `<div class="comp-mini-stage" data-open-kit="${kit}" style="cursor:pointer;background:#F6F8FC;"><div style="width:92%;background:#FFFFFF;border:1px solid rgba(15,23,42,0.08);border-radius:10px;padding:7px 8px;display:grid;gap:5px;"><div style="display:flex;align-items:center;gap:6px;"><span style="width:14px;height:14px;border-radius:50%;background:#2563EB;color:#FFF;font-size:7px;display:grid;place-items:center;font-weight:700;">EP</span><span style="flex:1;height:12px;border-radius:5px;background:linear-gradient(90deg,#10B981,#059669);color:#FFF;font-size:7.5px;padding:0 5px;display:flex;align-items:center;justify-content:space-between;"><span>Vacation</span><i style="font-style:normal;background:rgba(255,255,255,0.9);color:#0F172A;border-radius:99px;padding:0 4px;font-size:6.5px;">OK</i></span></div><div style="display:flex;align-items:center;gap:6px;"><span style="width:14px;height:14px;border-radius:50%;background:#3B82F6;color:#FFF;font-size:7px;display:grid;place-items:center;font-weight:700;">NM</span><span style="width:68%;height:12px;border-radius:5px;background:linear-gradient(90deg,#60A5FA,#3B82F6);color:#FFF;font-size:7.5px;padding:0 5px;display:flex;align-items:center;justify-content:space-between;"><span>Sick</span><i style="font-style:normal;background:rgba(255,255,255,0.9);color:#0F172A;border-radius:99px;padding:0 4px;font-size:6.5px;">Pending</i></span></div></div></div>`;
    }

    // 0. Dark Optical Refractive Liquid Glass (macOS 26+ .glassEffect(.clear) + 24-step smoothstep)
    if (kit === '24-dark-optical-liquid-glass') {
      if (n.includes('capsule') || n.includes('胶囊')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;background:radial-gradient(circle at 22% 86%,rgba(199,178,255,0.48),transparent 54%),radial-gradient(circle at 82% 28%,rgba(129,140,248,0.42),transparent 52%),#07080F;"><div style="display:flex;gap:7px;align-items:center;"><span style="padding:5px 12px;border-radius:99px;background:rgba(12,14,22,0.58);border:1px solid rgba(255,255,255,0.28);box-shadow:inset 0 1px 0 rgba(255,255,255,0.32),0 6px 16px rgba(0,0,0,0.45);backdrop-filter:blur(12px);font-size:10px;font-weight:700;color:#F8FAFC;">✦ 液态胶囊</span><span style="width:28px;height:28px;border-radius:50%;background:rgba(12,14,22,0.46);border:1px solid rgba(255,255,255,0.28);box-shadow:inset 0 1px 0 rgba(255,255,255,0.34);display:grid;place-items:center;font-size:11px;">↻</span></div></div>`;
      }
      return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;background:radial-gradient(circle at 82% 84%,rgba(140,152,255,0.52),transparent 58%),radial-gradient(circle at 20% 88%,rgba(199,178,255,0.44),transparent 54%),#06070D;"><div style="width:92%;border-radius:12px;padding:7px 9px;background:linear-gradient(180deg,rgba(10,11,16,0.92),rgba(13,16,26,0.36));border:1px solid rgba(255,255,255,0.24);box-shadow:inset 0 1px 0 rgba(255,255,255,0.3),inset 0 -1.5px 0 rgba(214,225,255,0.5);display:grid;gap:5px;"><div style="display:flex;justify-content:space-between;align-items:center;font-size:9.5px;"><strong style="font-family:var(--font-mono);font-size:12px;">4% 剩余</strong><span style="padding:1px 6px;border-radius:5px;background:rgba(255,255,255,0.14);font-size:8.5px;font-weight:700;">.clear</span></div><span style="height:4px;border-radius:99px;background:rgba(255,255,255,0.14);overflow:hidden;display:block;"><i style="display:block;width:36%;height:100%;background:#22E556;"></i></span></div></div>`;
    }

    // 1. Native Smoked-Dark Telemetry & Quota Widgets
    if (kit === 'c5-quotaview-kit') {
      if (n.includes('progress') || n.includes('进度')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:100%;display:grid;gap:6px;"><div style="display:flex;justify-content:space-between;font-size:11px;"><strong style="font-size:16px;">97%</strong><span style="color:#9AA0AE;">6天重置</span></div><div style="height:6px;border-radius:99px;background:rgba(255,255,255,0.12);overflow:hidden;"><span style="display:block;width:94%;height:100%;background:#22E556;box-shadow:0 0 10px #22E556;"></span></div></div></div>`;
      }
      if (n.includes('metal') || n.includes('铭牌')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:0 6px;"><div><div style="font-size:10px;color:#9AA0AE;">账户等级</div><strong style="font-size:15px;">旗舰配额</strong></div><span style="padding:7px 14px;border-radius:7px;background:linear-gradient(135deg,#F8FAFC,#CBD5E1);color:#1E293B;font-family:var(--font-mono);font-size:11px;font-weight:900;">PRO</span></div></div>`;
      }
      if (n.includes('sparkline') || n.includes('成本')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:100%;display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:end;"><div><div style="font-size:9px;color:#9AA0AE;">30天估算</div><strong style="font-size:14px;">¥1,301</strong></div><div class="m-bars dark" style="height:42px;"><i style="height:35%"></i><i style="height:55%"></i><i style="height:40%"></i><i class="hi" style="height:92%"></i><i style="height:62%"></i><i class="hi" style="height:82%"></i><i style="height:48%"></i></div></div></div>`;
      }
      if (n.includes('heat') || n.includes('热力')) {
        const cls = ['', 'l1', 'l2', 'l3', 'l1', 'l2', '', 'l3', 'l2', 'l1', 'l1', 'l3', 'l2', '', 'l1', 'l3', 'l2', 'l1', '', 'l2'];
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div class="m-heat">${cls.map(c => `<i class="${c}"></i>`).join('')}</div></div>`;
      }
      if (n.includes('pill') || n.includes('浮标')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="display:inline-flex;align-items:center;gap:7px;padding:7px 14px;border-radius:99px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);font-size:11.5px;font-weight:600;"><span style="width:10px;height:10px;border-radius:50%;border:2px solid #22E556;box-shadow:0 0 8px #22E556;"></span><span>周额度 97% · 6天重置</span></div></div>`;
      }
      if (n.includes('switcher') || n.includes('切换')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:center;"><span style="padding:4px 9px;border-radius:99px;background:rgba(255,255,255,0.16);font-size:10.5px;font-weight:700;">主集群</span><span style="padding:4px 9px;border-radius:99px;background:rgba(255,255,255,0.06);font-size:10.5px;color:#9AA0AE;">推理节点</span><span style="padding:4px 9px;border-radius:99px;background:rgba(255,255,255,0.06);font-size:10.5px;color:#9AA0AE;">边缘引擎</span></div></div>`;
      }
      return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:100%;display:grid;gap:6px;"><div style="display:flex;justify-content:space-between;font-size:10px;color:#9AA0AE;"><span>暗黑监控窗口</span><span style="color:#22E556;">● 运行中</span></div><div style="display:grid;grid-template-columns:1.4fr 1fr;gap:6px;"><span style="height:36px;border-radius:8px;background:rgba(255,255,255,0.07);display:block;"></span><span style="height:36px;border-radius:8px;background:rgba(255,255,255,0.05);display:block;"></span></div></div></div>`;
    }

    // 2. Real-Time AI Shaders, Border Beams & Perception Lab Previews (21 Effects)
    if (kit === 'c4-libraries-dev') {
      if (n.includes('dual orbit')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:90%;border-radius:11px;padding:1.8px;background:conic-gradient(from 0deg,#1F2028 20%,#38BDF8 38%,#22D3EE 46%,#1F2028 56%,#C084FC 78%,#F472B6 88%,#1F2028);"><div style="background:#111319;border-radius:9.5px;padding:8px 10px;display:grid;gap:6px;"><div style="display:flex;justify-content:space-between;font-size:9px;"><span>Dual Orbit</span><span style="color:#38BDF8;font-family:var(--font-mono);">99.8%</span></div><span style="height:4px;border-radius:99px;background:linear-gradient(90deg,#38BDF8,#C084FC);width:80%;display:block;"></span></div></div></div>`;
      }
      if (n.includes('spotlight')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:92%;display:grid;grid-template-columns:repeat(3,1fr);gap:5px;"><div style="border-radius:8px;padding:1.2px;background:radial-gradient(circle at 90% 40%,#7DD3FC,rgba(255,255,255,0.1));"><div style="background:#13151B;border-radius:7px;height:44px;display:grid;place-items:center;font-size:8.5px;color:#7DD3FC;">01</div></div><div style="border-radius:8px;padding:1.2px;background:radial-gradient(circle at 50% 50%,#C084FC,rgba(56,189,248,0.45));"><div style="background:radial-gradient(circle,rgba(168,85,247,0.18),#13151B);border-radius:7px;height:44px;display:grid;place-items:center;font-size:8.5px;color:#F8FAFC;font-weight:700;">02</div></div><div style="border-radius:8px;padding:1.2px;background:radial-gradient(circle at 10% 40%,#34D399,rgba(255,255,255,0.1));"><div style="background:#13151B;border-radius:7px;height:44px;display:grid;place-items:center;font-size:8.5px;color:#34D399;">03</div></div></div></div>`;
      }
      if (n.includes('prismatic')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:88%;border-radius:11px;padding:2px;background:linear-gradient(125deg,#38BDF8,#A855F7,#F472B6,#FBBF24,#34D399);box-shadow:0 0 18px rgba(168,85,247,0.38);"><div style="background:#101116;border-radius:9px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;"><span style="font-size:9.5px;font-weight:700;">Prismatic Edge</span><span style="font-size:8.5px;color:#34D399;font-family:var(--font-mono);">0.42s ✓</span></div></div></div>`;
      }
      if (n.includes('laser scan')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:88%;height:60px;border-radius:9px;background:#121318;border:1px solid rgba(255,255,255,0.1);position:relative;overflow:hidden;padding:8px;display:grid;gap:4px;font-family:var(--font-mono);font-size:8.5px;color:#7C8496;"><span style="position:absolute;left:0;right:0;top:52%;height:2px;background:linear-gradient(90deg,transparent,#38BDF8,#34D399,transparent);box-shadow:0 0 10px #38BDF8;"></span><span style="color:#38BDF8;">&gt; scan_tokens()</span><span>contrast: AAA ✓</span></div></div>`;
      }
      if (n.includes('neural')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><svg viewBox="0 0 180 72" style="width:100%;height:68px;"><line x1="28" y1="48" x2="72" y2="20" stroke="rgba(125,211,252,0.45)"/><line x1="72" y1="20" x2="116" y2="44" stroke="rgba(192,132,252,0.45)"/><line x1="72" y1="20" x2="146" y2="22" stroke="rgba(125,211,252,0.35)"/><line x1="28" y1="48" x2="116" y2="44" stroke="rgba(125,211,252,0.28)"/><line x1="116" y1="44" x2="146" y2="22" stroke="rgba(52,211,153,0.45)"/><circle cx="28" cy="48" r="3.5" fill="#38BDF8"/><circle cx="72" cy="20" r="4" fill="#C084FC"/><circle cx="116" cy="44" r="3.5" fill="#38BDF8"/><circle cx="146" cy="22" r="3.5" fill="#34D399"/></svg></div>`;
      }
      if (n.includes('aurora mesh')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;background:radial-gradient(circle at 26% 36%,rgba(56,189,248,0.48),transparent 54%),radial-gradient(circle at 74% 66%,rgba(168,85,247,0.46),transparent 54%),radial-gradient(circle at 52% 20%,rgba(52,211,153,0.32),transparent 48%),#0C0E14;"><span style="padding:5px 12px;border-radius:99px;background:rgba(12,14,20,0.68);border:1px solid rgba(255,255,255,0.2);font-size:9.5px;font-weight:700;">✦ Aurora Fluid</span></div>`;
      }
      if (n.includes('holographic foil')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:118px;height:62px;border-radius:11px;background:linear-gradient(135deg,#1E2232,#12141C),radial-gradient(circle at 30% 30%,rgba(56,189,248,0.5),rgba(244,114,182,0.4),transparent);background-blend-mode:screen;border:1px solid rgba(255,255,255,0.26);padding:7px 9px;display:flex;flex-direction:column;justify-content:space-between;transform:perspective(220px) rotateY(-12deg) rotateX(6deg);"><span style="font-family:var(--font-mono);font-size:8px;color:#CBD5E1;">3D FOIL</span><strong style="font-size:10.5px;">Holographic</strong></div></div>`;
      }
      if (n.includes('kinetic wave')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="display:flex;align-items:center;gap:3px;">${[10,16,24,36,46,32,48,38,26,18,12].map((h,i) => `<i style="width:4px;height:${h}px;border-radius:99px;background:hsl(${192 + i * 14},92%,66%);display:block;"></i>`).join('')}</div></div>`;
      }
      if (n.includes('quantum portal')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:58px;height:58px;border-radius:50%;border:2px dashed #38BDF8;box-shadow:0 0 18px rgba(56,189,248,0.45),inset 0 0 14px rgba(168,85,247,0.45);display:grid;place-items:center;font-family:var(--font-mono);font-size:7.5px;color:#E2E8F0;">SYNC</div></div>`;
      }
      if (n.includes('beam')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:90%;border-radius:10px;padding:1.5px;background:conic-gradient(from 40deg,#1F2028 45%,#38BDF8 65%,#A855F7 78%,#F472B6 88%,#34D399 95%,#1F2028);"><div style="background:#141519;border-radius:8.5px;padding:7px 9px;display:grid;gap:8px;"><span style="font-size:9.5px;color:#8E8E98;">Build anything…</span><div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:8.5px;padding:1px 6px;border-radius:5px;background:rgba(255,255,255,0.08);">Agent ▾</span><span style="width:14px;height:14px;border-radius:50%;background:rgba(255,255,255,0.14);display:grid;place-items:center;font-size:8px;">↑</span></div></div></div></div>`;
      }
      if (n.includes('orb')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:92%;display:grid;gap:5px;"><div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 6px;border-radius:99px;background:#16161A;border:1px solid rgba(255,255,255,0.08);width:fit-content;"><span style="width:14px;height:14px;border-radius:50%;border:1.5px dotted #E4E4EC;display:block;"></span><span style="font-size:10px;color:#E4E4EC;">Solving….</span></div><div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 6px;border-radius:99px;background:#16161A;border:1px solid rgba(255,255,255,0.08);justify-self:end;"><span style="width:14px;height:14px;border-radius:50%;border:1.5px dashed #A1A1AA;display:block;"></span><span style="font-size:10px;color:#A1A1AA;">Thinking….</span></div></div></div>`;
      }
      if (n.includes('gooey')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="position:relative;width:110px;height:56px;display:grid;place-items:center;"><span style="position:absolute;left:18px;top:16px;width:22px;height:22px;border-radius:50%;background:#2E2E36;"></span><span style="position:absolute;right:18px;top:16px;width:22px;height:22px;border-radius:50%;background:#2E2E36;"></span><span style="width:32px;height:32px;border-radius:50%;background:#3A3A44;display:grid;place-items:center;font-size:15px;font-weight:700;position:relative;z-index:2;box-shadow:0 0 12px rgba(0,0,0,0.6);">+</span></div></div>`;
      }
      if (n.includes('voice ring')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:58px;height:58px;border-radius:50%;background:conic-gradient(#FF9A62,#F472B6,#A855F7,#38BDF8,#7DD3FC,#FF9A62);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 3px));mask:radial-gradient(farthest-side,transparent calc(100% - 5px),#000 calc(100% - 3px));filter:drop-shadow(0 0 10px rgba(168,85,247,0.75));"></div></div>`;
      }
      if (n.includes('voice position')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;background-image:radial-gradient(rgba(255,255,255,0.16) 1px,transparent 1px);background-size:10px 10px;"><svg viewBox="0 0 180 76" style="width:100%;height:70px;"><path d="M26 64 A64 64 0 0 1 154 64" fill="none" stroke="rgba(255,255,255,0.28)" stroke-dasharray="2 5" stroke-width="2"/><line x1="90" y1="64" x2="64" y2="12" stroke="rgba(255,255,255,0.6)" stroke-dasharray="2 3"/><circle cx="64" cy="12" r="4.5" fill="#FFF"/><text x="16" y="66" fill="#8E8E98" font-size="9" font-family="monospace">L</text><text x="87" y="10" fill="#8E8E98" font-size="9" font-family="monospace">F</text><text x="160" y="66" fill="#8E8E98" font-size="9" font-family="monospace">R</text></svg></div>`;
      }
      if (n.includes('waveform')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="display:flex;align-items:center;gap:4px;padding:7px 14px;border-radius:99px;background:#1A1C24;border:1px solid rgba(255,255,255,0.12);">${[10,22,30,18,28,14,26,16,12].map(h => `<i style="width:3px;height:${h}px;border-radius:99px;background:linear-gradient(#38BDF8,#A855F7);display:block;"></i>`).join('')}</div></div>`;
      }
      if (n.includes('voice')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="position:relative;width:124px;height:34px;border-radius:99px;background:#1B1B20;border:1px solid rgba(255,255,255,0.16);display:flex;align-items:center;justify-content:space-between;padding:0 10px;overflow:hidden;font-family:var(--font-mono);font-size:10.5px;"><span style="position:absolute;left:10%;right:10%;bottom:-12px;height:24px;background:radial-gradient(ellipse,#38BDF8,#A855F7 50%,#F472B6,transparent);filter:blur(8px);"></span><span style="position:relative;">🎙</span><span style="position:relative;">00:12</span><span style="position:relative;">■</span></div></div>`;
      }
      if (n.includes('wave')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:118px;height:66px;border-radius:12px;background:radial-gradient(circle at 18% 85%,rgba(116,232,102,0.55),transparent 52%),radial-gradient(circle at 85% 20%,rgba(74,222,128,0.45),transparent 52%),#141619;border:1px solid rgba(114,232,114,0.4);display:grid;place-items:center;text-align:center;"><div><span style="display:inline-grid;place-items:center;width:15px;height:15px;border-radius:50%;background:#4ADE80;color:#0A0A0B;font-size:9px;font-weight:900;">✓</span><div style="font-family:var(--font-mono);font-size:10.5px;font-weight:800;margin-top:2px;">11.054 USDC</div></div></div></div>`;
      }
      if (n.includes('bot')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="display:flex;gap:14px;align-items:center;">${[['#7DD3FC','#2563EB'],['#86EFAC','#16A34A'],['#FDE047','#CA8A04']].map(([c1,c2]) => `<span style="width:32px;height:32px;border-radius:42% 58% 48% 52%;background:radial-gradient(circle at 30% 25%,${c1},${c2});display:flex;align-items:center;justify-content:center;gap:5px;"><i style="width:3.5px;height:7px;border-radius:99px;background:#09090B;display:block;"></i><i style="width:3.5px;height:7px;border-radius:99px;background:#09090B;display:block;"></i></span>`).join('')}</div></div>`;
      }
      if (n.includes('metal')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="display:flex;align-items:center;gap:8px;width:88%;"><span style="flex:1;height:30px;border-radius:99px;background:#16171C;border:1px solid rgba(255,255,255,0.1);padding:0 10px;display:flex;align-items:center;font-size:10px;color:#6E6E7A;">Ask AI…</span><span style="width:34px;height:34px;border-radius:50%;padding:2px;background:conic-gradient(#FFF,#94A3B8,#7DD3FC,#E879F9,#FFF);box-shadow:0 0 16px rgba(125,211,252,0.45);display:grid;place-items:center;flex:none;"><i style="width:100%;height:100%;border-radius:50%;background:#131419;display:grid;place-items:center;font-style:normal;font-size:12px;">↑</i></span></div></div>`;
      }
      if (n.includes('image')) {
        const shades = [28,38,24,48,62,34,54,42,30,68,52,36,44,74,58,32,46,60,40,26,56,72,48,38];
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;"><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:2px;width:118px;height:66px;border-radius:8px;overflow:hidden;">${shades.map(g => `<i style="background:rgb(${g},${g},${g+4});display:block;"></i>`).join('')}</div></div>`;
      }
      if (n.includes('magnetic')) {
        return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;background-image:radial-gradient(rgba(255,255,255,0.16) 1px,transparent 1px);background-size:10px 10px;"><div style="position:relative;display:grid;place-items:center;width:120px;height:66px;"><span style="position:absolute;width:82px;height:52px;border-radius:50%;border:1px dotted rgba(255,255,255,0.28);"></span><div style="display:flex;border-radius:99px;overflow:hidden;font-family:var(--font-mono);font-size:9px;font-weight:800;"><span style="padding:3px 7px;background:#F8FAFC;color:#0A0A0B;">N</span><span style="padding:3px 7px;background:#3F3F46;color:#E4E4E7;">S</span></div></div></div>`;
      }
      return `<div class="comp-mini-stage dark" data-open-kit="${kit}" style="cursor:pointer;background-image:radial-gradient(rgba(255,255,255,0.16) 1px,transparent 1px);background-size:10px 10px;"><div style="display:grid;gap:4px;font-family:var(--font-mono);"><span style="padding:2px 7px;background:#F8FAFC;color:#0A0A0B;font-size:9px;font-weight:800;width:fit-content;">□ CALM +0.22</span><span style="font-size:8.5px;color:#8E8E98;">X.258 Y.152 · L.02 C.04</span></div></div>`;
    }

    // 3. Paper Craft & Card Choreography Previews
    if (kit === 'c1-oiloil-ui') {
      if (n.includes('扇形') || n.includes('fan')) {
        return `<div class="comp-mini-stage paper" data-open-kit="${kit}" style="cursor:pointer;"><div style="position:relative;width:110px;height:62px;"><span style="position:absolute;left:12px;top:6px;width:44px;height:52px;border-radius:8px;background:#5F7B8E;transform:rotate(-16deg);"></span><span style="position:absolute;left:33px;top:2px;width:44px;height:52px;border-radius:8px;background:#3D5A47;"></span><span style="position:absolute;left:54px;top:6px;width:44px;height:52px;border-radius:8px;background:#A47E68;transform:rotate(16deg);"></span></div></div>`;
      }
      if (n.includes('翻转') || n.includes('flip')) {
        return `<div class="comp-mini-stage paper" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:118px;height:58px;border-radius:10px;background:linear-gradient(135deg,#242422,#46433B);color:#FAF8F1;padding:8px 10px;display:flex;flex-direction:column;justify-content:space-between;font-size:10px;transform:perspective(220px) rotateY(-14deg);"><span>藏家卡 · 3D</span><strong>NO.8842</strong></div></div>`;
      }
      if (n.includes('油画') || n.includes('一镜') || n.includes('画风') || n.includes('画作') || n.includes('parallax')) {
        return `<div class="comp-mini-stage paper" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:100%;height:66px;border-radius:12px;padding:7px;background:linear-gradient(135deg,#B5C5D6,#D9C4B4,#7D9589);"><div style="width:100%;height:100%;border-radius:7px;background:#FFFFFF;padding:8px;display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:700;color:#1F1E1B;"><span>油画外框内卡</span><span style="background:#242422;color:#FAF8F1;padding:2px 7px;border-radius:5px;font-size:9px;">→</span></div></div></div>`;
      }
      if (n.includes('叠卡') || n.includes('滚动叠放') || n.includes('堆叠')) {
        return `<div class="comp-mini-stage paper" data-open-kit="${kit}" style="cursor:pointer;"><div style="position:relative;width:128px;height:58px;"><span style="position:absolute;inset:8px 0 0 12px;border-radius:10px;background:rgba(255,255,255,0.7);border:1px solid rgba(31,30,27,0.1);"></span><span style="position:absolute;inset:0 10px 8px 0;border-radius:10px;background:#FFF;border:1px solid rgba(31,30,27,0.1);display:grid;place-items:center;font-size:10.5px;font-weight:700;">滑动切卡 ⇄</span></div></div>`;
      }
      return `<div class="comp-mini-stage paper" data-open-kit="${kit}" style="cursor:pointer;"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;background:#FFF;padding:9px 12px;border-radius:10px;border:1px solid rgba(31,30,27,0.08);"><span style="font-size:11.5px;font-weight:700;">${comp.name}</span><span style="padding:3px 8px;border-radius:99px;background:#3D5A47;color:#FFF;font-size:9.5px;">260ms</span></div></div>`;
    }

    // 4. Newly Extracted High-Value Components
    if (n.includes('multi-model') || n.includes('并行对比')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;grid-template-columns:1fr 1fr;gap:6px;"><div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:6px;font-size:9px;"><strong>方案 A</strong><div style="color:var(--ok);margin-top:2px;">1.2s ✓</div></div><div style="background:var(--surface);border:1.5px solid var(--accent);border-radius:8px;padding:6px;font-size:9px;"><strong>方案 B ★</strong><div style="color:var(--accent);margin-top:2px;">0.8s ✓</div></div></div></div>`;
    }
    if (n.includes('execution tree') || n.includes('调用树')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:4px;font-family:var(--font-mono);font-size:9px;"><div>├─ search_docs() <span style="color:var(--ok);">42ms</span></div><div style="padding-left:10px;">└─ build_layout() <span style="color:var(--accent);">88ms</span></div></div></div>`;
    }
    if (n.includes('replay') || n.includes('回放轴') || n.includes('time scrubber')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:6px;"><div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:9px;color:var(--ink-3);"><span>00:04</span><strong style="color:var(--accent);">Step 03 / 06</strong><span>00:18</span></div><div style="height:6px;border-radius:99px;background:var(--border-strong);position:relative;"><span style="display:block;width:54%;height:100%;border-radius:99px;background:var(--accent);"></span></div></div></div>`;
    }
    if (n.includes('funnel') || n.includes('漏斗')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:4px;justify-items:center;"><span style="width:94%;height:11px;border-radius:4px;background:#006FEE;"></span><span style="width:68%;height:11px;border-radius:4px;background:rgba(0,111,238,0.68);"></span><span style="width:42%;height:11px;border-radius:4px;background:rgba(0,111,238,0.38);"></span></div></div>`;
    }
    if (n.includes('delta ribbon') || n.includes('指标带') || n.includes('kpi')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;grid-template-columns:1fr 1fr;gap:6px;"><div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:6px 8px;"><div style="font-size:8.5px;color:var(--ink-3);">活跃数</div><strong style="font-size:13px;">2,846</strong></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:6px 8px;"><div style="font-size:8.5px;color:var(--ink-3);">转化率</div><strong style="font-size:13px;color:var(--ok);">+18.4%</strong></div></div></div>`;
    }
    if (n.includes('anomaly') || n.includes('告警')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid rgba(245,158,11,0.35);border-radius:10px;padding:8px 10px;font-size:10px;"><span style="color:#D97706;font-weight:700;">● P95 延迟轻度波动</span><span style="padding:2px 8px;border-radius:99px;background:var(--well);font-size:9px;">处理</span></div></div>`;
    }
    if (n.includes('pricing') || n.includes('定价')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;grid-template-columns:1fr 1fr;gap:6px;"><div style="background:var(--surface);border:1px solid var(--border);border-radius:9px;padding:6px 8px;"><div style="font-size:8.5px;color:var(--ink-3);">标准</div><strong style="font-size:13px;">¥99</strong></div><div style="background:var(--surface);border:1.5px solid var(--accent);border-radius:9px;padding:6px 8px;"><div style="font-size:8.5px;color:var(--accent);font-weight:700;">旗舰 ★</div><strong style="font-size:13px;">¥299</strong></div></div></div>`;
    }
    if (n.includes('date range') || n.includes('日期区间')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:99px;padding:6px 11px;font-family:var(--font-mono);font-size:9.5px;"><span>11/05 → 12/05</span><span style="color:var(--accent);font-weight:700;">30 天</span></div></div>`;
    }
    if (n.includes('api key') || n.includes('脱敏密钥')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:flex;align-items:center;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:9px;padding:7px 9px;font-family:var(--font-mono);font-size:9.5px;"><span>gd_live_••••a41e</span><span style="padding:2px 7px;border-radius:99px;background:var(--well);font-family:var(--font-sans);">复制</span></div></div>`;
    }
    if (n.includes('80% floating') || n.includes('80% 宽悬浮')) {
      return `<div class="comp-mini-stage"><div style="width:82%;height:26px;border-radius:99px;background:var(--surface);border:1px solid var(--border-strong);padding:0 9px;display:flex;align-items:center;justify-content:space-between;"><i style="width:10px;height:10px;border-radius:50%;background:var(--pill-bg);display:block;"></i><div style="display:flex;gap:4px;"><span style="width:22px;height:7px;border-radius:99px;background:var(--pill-bg);"></span><span style="width:18px;height:7px;border-radius:99px;background:var(--border-strong);"></span><span style="width:18px;height:7px;border-radius:99px;background:var(--border-strong);"></span></div><span style="font-size:8.5px;color:var(--accent);font-weight:700;">80%</span></div></div>`;
    }
    if (n.includes('hover-expand') || n.includes('悬停展开')) {
      return `<div class="comp-mini-stage"><div style="display:flex;align-items:center;gap:8px;"><span style="padding:5px 10px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:9px;">● ●</span><span style="color:var(--accent);font-weight:700;">→</span><span style="padding:5px 12px;border-radius:99px;background:var(--pill-bg);color:var(--pill-ink);font-size:9px;font-weight:700;">总览 · 卡片 · 设置</span></div></div>`;
    }
    if (n.includes('right assistant') || n.includes('右侧助手')) {
      return `<div class="comp-mini-stage"><div style="width:100%;height:60px;display:grid;grid-template-columns:1fr 48px;gap:6px;"><div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:6px;display:grid;grid-template-columns:1fr 1fr;gap:4px;"><i style="border-radius:5px;background:var(--well);"></i><i style="border-radius:5px;background:var(--accent-soft);"></i></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:6px;display:grid;gap:4px;"><i style="height:6px;border-radius:99px;background:var(--accent);"></i><i style="height:6px;border-radius:99px;background:var(--well);"></i></div></div></div>`;
    }
    if (n.includes('breadcrumb') || n.includes('面包屑')) {
      return `<div class="comp-mini-stage"><div style="display:inline-flex;align-items:center;gap:6px;font-size:10px;color:var(--ink-3);"><span>工作区</span><span>/</span><span>设计系统</span><span>/</span><strong style="color:var(--ink-1);">组件</strong></div></div>`;
    }

    // 5. Core Charts
    if (n.includes('area chart') || n.includes('throughput')) {
      return `<div class="comp-mini-stage"><svg viewBox="0 0 200 66" style="width:100%;height:60px;"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#006FEE" stop-opacity="0.38"/><stop offset="100%" stop-color="#006FEE" stop-opacity="0"/></linearGradient></defs><path d="M0 52 C35 44, 55 18, 95 26 C135 34, 155 10, 200 16 L200 66 L0 66 Z" fill="url(#ag)"/><path d="M0 52 C35 44, 55 18, 95 26 C135 34, 155 10, 200 16" fill="none" stroke="#006FEE" stroke-width="2.5"/></svg></div>`;
    }
    if (n.includes('line chart')) {
      return `<div class="comp-mini-stage"><svg viewBox="0 0 200 66" style="width:100%;height:60px;"><polyline points="6,52 44,36 82,42 122,16 160,26 194,12" fill="none" stroke="#006FEE" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polyline points="6,58 44,48 82,50 122,38 160,44 194,30" fill="none" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="4 4"/></svg></div>`;
    }
    if (n.includes('pie chart') || n.includes('radial')) {
      return `<div class="comp-mini-stage"><div style="width:58px;height:58px;border-radius:50%;background:conic-gradient(#006FEE 0 64%, #17C964 64% 86%, rgba(148,163,184,0.28) 86% 100%);display:grid;place-items:center;"><span style="width:36px;height:36px;border-radius:50%;background:var(--stage-bg);display:grid;place-items:center;font-family:var(--font-mono);font-size:10px;font-weight:800;">74%</span></div></div>`;
    }
    if (n.includes('radar')) {
      return `<div class="comp-mini-stage"><svg viewBox="0 0 80 70" style="width:68px;height:62px;"><polygon points="40,6 70,26 58,60 22,60 10,26" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/><polygon points="40,14 62,30 50,54 28,50 20,28" fill="rgba(0,111,238,0.28)" stroke="#006FEE" stroke-width="2"/></svg></div>`;
    }
    if (n.includes('tooltip')) {
      return `<div class="comp-mini-stage"><div style="background:var(--surface);border:1px solid var(--border-strong);border-radius:9px;padding:6px 10px;box-shadow:0 6px 16px -8px rgba(0,0,0,0.2);font-size:9.5px;display:grid;gap:3px;min-width:128px;"><strong style="color:var(--ink-2);">2026 Q1</strong><div style="display:flex;justify-content:space-between;gap:12px;"><span>● 自然增长</span><strong>2,200</strong></div><div style="display:flex;justify-content:space-between;gap:12px;"><span>● 渠道转化</span><strong>1,450</strong></div></div></div>`;
    }
    if (n.includes('composed')) {
      return `<div class="comp-mini-stage"><div style="position:relative;width:100%;height:56px;display:flex;align-items:flex-end;gap:5px;">${[42,64,54,88,72,94].map((h,i) => `<i style="flex:1;height:${h}%;border-radius:4px;background:${i===3||i===5?'#006FEE':'rgba(0,111,238,0.28)'};display:block;"></i>`).join('')}<svg viewBox="0 0 160 56" style="position:absolute;inset:0;width:100%;height:100%;"><polyline points="8,42 38,32 68,36 98,18 128,24 152,10" fill="none" stroke="#10B981" stroke-width="2.2"/></svg></div></div>`;
    }
    if (n.includes('bar') || n.includes('柱状')) {
      return `<div class="comp-mini-stage"><div class="m-bars"><i style="height:44%"></i><i style="height:72%"></i><i style="height:56%"></i><i class="hi" style="height:96%"></i><i style="height:76%"></i><i style="height:60%"></i></div></div>`;
    }

    // 6. AI Chat & Interactive Component Miniatures
    if (n.includes('huddle')) {
      return `<div class="comp-mini-stage"><div style="width:100%;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:7px 9px;display:grid;gap:6px;"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:10px;">实时语音协作</strong><div style="display:flex;"><i style="width:16px;height:16px;border-radius:50%;background:#F59E0B;border:1.5px solid var(--surface);display:block;"></i><i style="width:16px;height:16px;border-radius:50%;background:#3B82F6;border:1.5px solid var(--surface);margin-left:-5px;display:block;"></i></div></div><span style="background:var(--pill-bg);color:var(--pill-ink);border-radius:99px;padding:3px 0;text-align:center;font-size:9.5px;font-weight:700;">加入频道</span></div></div>`;
    }
    if (n.includes('context meter')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:5px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><strong style="font-family:var(--font-mono);font-size:13px;">175.6K</strong><span style="font-size:9px;padding:1px 6px;border-radius:99px;background:var(--surface);border:1px solid var(--border);">一键压缩</span></div><div style="height:10px;border-radius:4px;background:rgba(148,163,184,0.2);display:flex;gap:2px;overflow:hidden;"><i style="width:46%;background:#3B82F6;"></i><i style="width:22%;background:#D946EF;"></i><i style="width:12%;background:#F97316;"></i><i style="width:7%;background:#22C55E;"></i></div></div></div>`;
    }
    if (n.includes('action bar')) {
      return `<div class="comp-mini-stage"><div style="display:inline-flex;align-items:center;gap:8px;padding:6px 10px;border-radius:99px;background:var(--surface);border:1px solid var(--border-strong);font-size:10px;"><span>✎</span><span>↓</span><span style="padding:2px 8px;border-radius:99px;background:rgba(239,68,68,0.14);color:#EF4444;font-weight:700;">删除</span></div></div>`;
    }
    if (n.includes('empty state')) {
      return `<div class="comp-mini-stage"><div style="display:grid;place-items:center;gap:5px;"><span style="width:20px;height:20px;border-radius:50%;background:var(--border-strong);"></span><span style="width:76px;height:6px;border-radius:99px;background:var(--border-strong);"></span><span style="padding:3px 12px;border-radius:99px;background:#006FEE;color:#FFF;font-size:9px;font-weight:700;">新建项目</span></div></div>`;
    }
    if (n.includes('approval card')) {
      return `<div class="comp-mini-stage"><div style="width:100%;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:7px 9px;display:grid;gap:6px;"><div style="font-family:var(--font-mono);font-size:9.5px;color:var(--ink-2);">⚙ run_deploy_prod()</div><div style="display:flex;gap:6px;"><span style="flex:1;text-align:center;padding:3px;border-radius:7px;background:var(--well);font-size:9.5px;">拒绝</span><span style="flex:1;text-align:center;padding:3px;border-radius:7px;background:#006FEE;color:#FFF;font-size:9.5px;font-weight:700;">批准执行</span></div></div></div>`;
    }
    if (n.includes('chain of thought')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:4px;font-size:9.5px;padding-left:8px;border-left:2px solid #006FEE;"><span>✓ 1. 检索组件规范</span><span>✓ 2. 校验同心圆角</span><span style="color:#006FEE;font-weight:700;">◉ 3. 生成可运行代码</span></div></div>`;
    }
    if (n.includes('chat attachment')) {
      return `<div class="comp-mini-stage"><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;"><span style="padding:5px 9px;border-radius:9px;background:var(--surface);border:1px solid var(--border);font-size:9.5px;font-weight:600;">📄 spec.pdf</span><span style="padding:5px 9px;border-radius:9px;background:var(--surface);border:1px solid var(--border);font-size:9.5px;font-weight:600;">🖼 hero.png</span></div></div>`;
    }
    if (n.includes('chat list view')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:4px;font-size:9.5px;"><div style="padding:4px 8px;border-radius:7px;background:var(--accent-soft);color:var(--accent);font-weight:700;">今日 · 暗夜玻璃优化</div><div style="padding:4px 8px;border-radius:7px;color:var(--ink-2);">昨日 · 80% 顶栏母版</div></div></div>`;
    }
    if (n.includes('chat message actions')) {
      return `<div class="comp-mini-stage"><div style="display:inline-flex;gap:6px;padding:5px 10px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:10px;color:var(--ink-2);"><span>📋 复制</span><span>↻ 重试</span><span>👍</span><span>👎</span></div></div>`;
    }
    if (n.includes('chat source')) {
      return `<div class="comp-mini-stage"><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;"><span style="padding:4px 8px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:9.5px;"><b style="color:#006FEE;">[1]</b> design-spec.md</span><span style="padding:4px 8px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:9.5px;"><b style="color:#006FEE;">[2]</b> tokens.css</span></div></div>`;
    }
    if (n.includes('chat tool')) {
      return `<div class="comp-mini-stage"><div style="width:100%;padding:7px 9px;border-radius:9px;background:var(--surface);border:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:9.5px;"><span>⚙ search_index()</span><span style="color:var(--ok);font-weight:700;">120ms ✓</span></div></div>`;
    }
    if (n.includes('prompt input')) {
      return `<div class="comp-mini-stage"><div style="width:100%;background:var(--surface);border:1px solid var(--border-strong);border-radius:12px;padding:7px 9px;display:grid;gap:7px;"><span style="font-size:10px;color:var(--ink-3);">输入你的设计需求…</span><div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:9px;padding:2px 7px;border-radius:99px;background:var(--well);">+ 附件 · 深度搜索</span><span style="width:20px;height:20px;border-radius:50%;background:#006FEE;color:#FFF;display:grid;place-items:center;font-size:10px;font-weight:800;">↑</span></div></div></div>`;
    }
    if (n.includes('prompt suggestion')) {
      return `<div class="comp-mini-stage"><div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:center;"><span style="padding:4px 8px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:9.5px;">✨ 生成看板 ↗</span><span style="padding:4px 8px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:9.5px;">🎨 切暗夜玻璃 ↗</span></div></div>`;
    }
    if (n.includes('reasoning')) {
      return `<div class="comp-mini-stage"><div style="width:100%;padding:7px 9px;border-radius:10px;background:var(--surface);border:1px solid var(--border);display:grid;gap:4px;"><div style="display:flex;justify-content:space-between;font-size:9.5px;font-weight:700;"><span>🧠 已深度思考 2.4s</span><span>▾</span></div><span style="height:5px;width:82%;border-radius:99px;background:var(--border-strong);"></span></div></div>`;
    }
    if (n.includes('markdown')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:4px;text-align:left;"><strong style="font-size:11px;">## 设计物理规范</strong><span style="font-size:9.5px;color:var(--ink-2);">• 圆角同心 <code style="background:var(--well);padding:0 4px;border-radius:4px;">28−12=16</code></span></div></div>`;
    }
    if (n.includes('chat loader')) {
      return `<div class="comp-mini-stage"><div style="display:inline-flex;align-items:center;gap:5px;padding:6px 12px;border-radius:99px;background:var(--surface);border:1px solid var(--border);"><i style="width:6px;height:6px;border-radius:50%;background:#006FEE;"></i><i style="width:6px;height:6px;border-radius:50%;background:#006FEE;opacity:.6;"></i><i style="width:6px;height:6px;border-radius:50%;background:#006FEE;opacity:.3;"></i><span style="font-size:9.5px;color:var(--ink-2);margin-left:3px;">思考中…</span></div></div>`;
    }
    if (n.includes('chat') || n.includes('streaming ai')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:5px;"><span style="justify-self:end;padding:4px 9px;border-radius:10px 10px 3px 10px;background:#006FEE;color:#FFF;font-size:9.5px;">复刻这套 UI</span><span style="justify-self:start;padding:4px 9px;border-radius:10px 10px 10px 3px;background:var(--surface);border:1px solid var(--border);font-size:9.5px;color:var(--ink-2);">已匹配同心曲率与变量 ✓</span></div></div>`;
    }
    if (n.includes('switch') || n.includes('toggle')) {
      return `<div class="comp-mini-stage"><div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:0 8px;"><span style="font-size:11.5px;font-weight:600;">触感开关</span><span class="m-sw"><i></i></span></div></div>`;
    }
    if (n.includes('command') || n.includes('search') || n.includes('slash')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:99px;background:var(--surface);border:1px solid var(--border-strong);font-size:11px;color:var(--ink-3);"><span>快捷指令检索…</span><kbd style="padding:1px 6px;border-radius:5px;background:var(--well);font-family:var(--font-mono);font-size:10px;color:var(--ink-1);">⌘K</kbd></div></div>`;
    }
    if (n.includes('stepper') || n.includes('segment')) {
      return `<div class="comp-mini-stage"><div style="display:inline-flex;gap:4px;padding:4px;border-radius:99px;background:var(--surface);border:1px solid var(--border);"><span style="padding:4px 10px;border-radius:99px;background:var(--pill-bg);color:var(--pill-ink);font-size:10px;font-weight:700;">概览</span><span style="padding:4px 10px;font-size:10px;color:var(--ink-2);">分析</span><span style="padding:4px 10px;font-size:10px;color:var(--ink-2);">配置</span></div></div>`;
    }
    if (n.includes('slider')) {
      return `<div class="comp-mini-stage"><div style="width:92%;display:grid;gap:6px;"><div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:9.5px;color:var(--ink-2);"><span>20</span><strong>68</strong><span>100</span></div><div style="height:6px;border-radius:99px;background:var(--border-strong);position:relative;"><span style="position:absolute;left:18%;width:50%;height:100%;border-radius:99px;background:var(--accent);"></span></div></div></div>`;
    }
    if (n.includes('color') || n.includes('palette')) {
      return `<div class="comp-mini-stage"><div style="display:flex;gap:8px;">${['#006FEE','#17C964','#F59E0B','#EC4899','#111113'].map(c => `<i style="width:20px;height:20px;border-radius:50%;background:${c};box-shadow:0 2px 6px rgba(0,0,0,0.18);display:block;"></i>`).join('')}</div></div>`;
    }
    if (n.includes('drop zone') || n.includes('upload')) {
      return `<div class="comp-mini-stage"><div style="width:100%;height:60px;border-radius:10px;border:1.5px dashed var(--accent);display:grid;place-items:center;font-size:11px;color:var(--accent);font-weight:600;">↑ 拖拽文件至此上传</div></div>`;
    }
    if (n.includes('signature')) {
      return `<div class="comp-mini-stage"><svg viewBox="0 0 180 56" style="width:100%;height:50px;"><path d="M18 40 C36 10, 48 48, 68 24 C84 8, 96 42, 118 28 C134 18, 146 38, 162 22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></div>`;
    }
    if (n.includes('slide to confirm')) {
      return `<div class="comp-mini-stage"><div style="width:100%;height:34px;border-radius:99px;background:var(--surface);border:1px solid var(--border);padding:3px;display:flex;align-items:center;gap:10px;"><span style="width:42px;height:26px;border-radius:99px;background:var(--pill-bg);color:var(--pill-ink);display:grid;place-items:center;font-size:11px;">→</span><span style="font-size:10.5px;color:var(--ink-3);">右滑确认操作</span></div></div>`;
    }
    if (n.includes('dock')) {
      return `<div class="comp-mini-stage"><div style="display:flex;align-items:flex-end;gap:6px;padding:6px 10px;border-radius:14px;background:var(--surface);border:1px solid var(--border);"><i style="width:18px;height:18px;border-radius:6px;background:#94A3B8;display:block;"></i><i style="width:24px;height:24px;border-radius:7px;background:#3B82F6;display:block;"></i><i style="width:30px;height:30px;border-radius:8px;background:#111113;display:block;"></i><i style="width:24px;height:24px;border-radius:7px;background:#10B981;display:block;"></i><i style="width:18px;height:18px;border-radius:6px;background:#F59E0B;display:block;"></i></div></div>`;
    }
    if (n.includes('emoji') || n.includes('rating') || n.includes('like')) {
      return `<div class="comp-mini-stage"><div style="display:flex;gap:6px;"><span style="padding:4px 9px;border-radius:99px;background:var(--pill-bg);color:var(--pill-ink);font-size:11px;font-weight:700;">⚡ 28</span><span style="padding:4px 9px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:11px;">🔥 14</span><span style="padding:4px 9px;border-radius:99px;background:var(--surface);border:1px solid var(--border);font-size:11px;">★ 4.9</span></div></div>`;
    }
    if (n.includes('sidebar') || n.includes('app') || n.includes('resizable') || n.includes('icon rail')) {
      return `<div class="comp-mini-stage"><div style="width:100%;height:62px;display:grid;grid-template-columns:44px 1fr;gap:6px;"><div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:6px;display:grid;gap:4px;"><i style="height:6px;border-radius:99px;background:var(--accent);"></i><i style="height:6px;border-radius:99px;background:var(--well);"></i><i style="height:6px;border-radius:99px;background:var(--well);"></i></div><div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:6px;display:grid;grid-template-columns:1fr 1fr;gap:5px;"><i style="border-radius:5px;background:var(--well);"></i><i style="border-radius:5px;background:var(--accent-soft);"></i></div></div></div>`;
    }
    if (n.includes('map')) {
      return `<div class="comp-mini-stage"><div style="width:100%;height:62px;border-radius:10px;background:linear-gradient(135deg,#DBEAFE,#DCFCE7);position:relative;overflow:hidden;"><span style="position:absolute;left:32%;top:28%;width:14px;height:14px;border-radius:50%;background:#006FEE;border:2.5px solid #FFF;box-shadow:0 3px 8px rgba(0,0,0,0.22);"></span><span style="position:absolute;left:64%;top:50%;width:12px;height:12px;border-radius:50%;background:#10B981;border:2px solid #FFF;"></span></div></div>`;
    }
    if (n.includes('timeline') || n.includes('file tree') || n.includes('changelog')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:6px;padding-left:12px;border-left:2px solid var(--accent);"><span style="font-size:10.5px;font-weight:700;">● 01 · 初始化规范</span><span style="font-size:10.5px;color:var(--ink-2);">● 02 · 渲染与校验</span></div></div>`;
    }
    if (n.includes('code') || n.includes('ascii')) {
      return `<div class="comp-mini-stage dark"><code style="font-family:var(--font-mono);font-size:10.5px;color:#7DD3FC;">&lt;${comp.name.replace(/\s+/g,'')} /&gt;</code></div>`;
    }
    if (n.includes('organic flow') || n.includes('dipole vector')) {
      return `<div class="comp-mini-stage dark"><svg viewBox="0 0 180 62" style="width:100%;height:58px;"><path d="M4 46 C44 12, 86 58, 176 16" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/><path d="M4 30 C52 54, 108 6, 176 34" fill="none" stroke="#0A6CFF" stroke-width="1.8" stroke-linecap="round" opacity=".85"/><path d="M4 16 C64 2, 118 52, 176 48" fill="none" stroke="#EAF4FF" stroke-width="1.2" stroke-linecap="round" opacity=".6"/></svg></div>`;
    }
    if (n.includes('quantum harmonics') || n.includes('stochastic crystal')) {
      return `<div class="comp-mini-stage dark"><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:7px;align-items:center;justify-items:center;">${[4,8,11,11,8,4,8,12,6,6,12,8].map((s,i)=>`<i style="width:${s}px;height:${s}px;border-radius:50%;background:${i%3===0?'#38BDF8':i%2===0?'#818CF8':'#EAF4FF'};opacity:${0.45+s/16};display:block;"></i>`).join('')}</div></div>`;
    }
    if (n.includes('recursive golden')) {
      return `<div class="comp-mini-stage dark"><svg viewBox="0 0 140 64" style="width:100%;height:58px;"><path d="M70 60 V36 M70 36 L48 18 M70 36 L92 18 M48 18 L36 8 M48 18 L56 8 M92 18 L84 8 M92 18 L104 8" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" fill="none"/></svg></div>`;
    }
    if (n.includes('chromatic field')) {
      return `<div class="comp-mini-stage" style="background:#1B3B5A;border-color:#264F76;padding:8px;"><div style="width:100%;height:100%;background:#3B73A5;padding:7px;display:flex;"><div style="flex:1;background:#E79B3F;padding:7px;display:flex;"><div style="flex:1;background:#F4D35E;"></div></div></div></div>`;
    }
    if (n.includes('model')) {
      return `<div class="comp-mini-stage"><div style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:99px;background:var(--surface);border:1px solid var(--border-strong);font-size:11px;font-weight:700;"><span style="width:8px;height:8px;border-radius:50%;background:#006FEE;"></span><span>旗舰推理引擎 ▾</span></div></div>`;
    }
    if (n.includes('shimmer') || n.includes('loader') || n.includes('generate')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:6px;"><span style="height:10px;width:78%;border-radius:99px;background:linear-gradient(90deg,var(--accent-soft),var(--accent),var(--accent-soft));"></span><span style="height:8px;width:54%;border-radius:99px;background:var(--border-strong);"></span></div></div>`;
    }
    if (n.includes('kanban')) {
      return `<div class="comp-mini-stage"><div style="width:100%;height:60px;display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">${['进行中','待审','完成'].map((c,i) => `<div style="background:var(--surface);border:1px solid var(--border);border-radius:7px;padding:5px;display:grid;gap:4px;"><span style="font-size:8px;color:var(--ink-3);">${c}</span><i style="height:14px;border-radius:4px;background:${i===0?'var(--accent-soft)':'var(--well)'};display:block;"></i></div>`).join('')}</div></div>`;
    }
    if (n.includes('data grid') || n.includes('list view') || n.includes('spec matrix')) {
      return `<div class="comp-mini-stage"><div style="width:100%;display:grid;gap:4px;"><div style="display:flex;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:7px;padding:5px 8px;font-size:9.5px;"><strong>核心网关集群</strong><span style="color:var(--ok);">在线</span></div><div style="display:flex;justify-content:space-between;background:var(--surface);border:1px solid var(--border);border-radius:7px;padding:5px 8px;font-size:9.5px;"><strong>组件同步服务</strong><span style="color:var(--accent);">99.9%</span></div></div></div>`;
    }
    if (n.includes('heat map')) {
      const cls = ['l1','l2','','l3','l2','l1','l3','l2','l1','l2','l3','l1','','l2','l3','l2','l1','l3','l2','l1'];
      return `<div class="comp-mini-stage"><div class="m-heat">${cls.map(c => `<i class="${c}"></i>`).join('')}</div></div>`;
    }

    return `<div class="comp-mini-stage"><div style="width:100%;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:9px 11px;display:flex;justify-content:space-between;align-items:center;gap:8px;"><div style="min-width:0;"><div style="font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${comp.zh || comp.name}</div><div style="font-size:9.5px;color:var(--ink-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${comp.name}</div></div><span style="width:24px;height:24px;border-radius:8px;background:${lib.accent};color:#FFF;display:grid;place-items:center;font-size:11px;flex:none;">✦</span></div></div>`;
  }

  /* ========================================================================
     Clean First-Party Miniature Art Covers for Masters & Interactive Labs
     ======================================================================== */
  function renderMiniArt(style) {
    if (COVER_IDS.has(style.id)) {
      return `
        <div class="preview-tile cover-tile" data-open="${style.id}">
          <img class="cover-img" src="./covers/${style.id}.jpg" alt="${escHtml(style.name)} 页面截图" loading="lazy" decoding="async">
        </div>`;
    }
    switch (style.id) {
      case '53-codila-design-kit':
        return `
          <div class="preview-tile" data-open="${style.id}" style="background:radial-gradient(62% 50% at 8% 0%,rgba(196,218,255,0.48),transparent 65%),radial-gradient(50% 45% at 96% 4%,rgba(255,223,198,0.42),transparent 60%),#F3F2EE;">
            <div class="preview-badge"><span class="badge-chip" style="background:#141518;color:#FFFFFF;">0xCodila · 00-10</span><span style="color:#2563EB;font-weight:600;">3D 拆层 + 叠卡</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1.12fr 0.88fr;gap:8px;align-items:stretch;">
              <div style="position:relative;padding:2px 8px 6px 0;">
                <div style="position:absolute;inset:4px 0 0 8px;border-radius:13px;background:#FFFFFF;border:1px solid rgba(20,21,24,0.08);transform:rotate(3deg);opacity:0.75;"></div>
                <div style="position:relative;height:100%;border-radius:13px;background:#FFFFFF;border:1px solid rgba(20,21,24,0.08);box-shadow:0 8px 18px -10px rgba(20,21,24,0.16);padding:7px;display:flex;flex-direction:column;justify-content:space-between;">
                  <div style="flex:1;border-radius:8px;background:#DCE6F7;display:grid;place-items:center;margin-bottom:5px;"><span style="width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#2563EB,#60A5FA);color:#FFF;display:grid;place-items:center;font-family:var(--font-serif);font-size:12px;">G</span></div>
                  <strong style="font-size:9.5px;color:#141518;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">gemini-frontend-design</strong>
                </div>
              </div>
              <div style="border-radius:13px;background:#FFFFFF;border:1px solid rgba(20,21,24,0.08);padding:8px;display:flex;flex-direction:column;justify-content:space-between;">
                <span style="font-family:var(--font-mono);font-size:8.5px;color:#2563EB;">11 GOOGLE KIT</span>
                <strong style="font-family:var(--font-serif);font-size:13px;line-height:1.05;color:#141518;">Gemini 4 Neon</strong>
                <div style="display:flex;gap:4px;"><span style="padding:2px 6px;border-radius:99px;background:#141518;color:#FFF;font-size:8px;">3D 拆层</span><span style="padding:2px 6px;border-radius:99px;background:#F3F2EE;color:#525660;font-size:8px;">Bento</span></div>
              </div>
            </div>
          </div>`;
      case '54-employee-roster-dashboard':
        return `
          <div class="preview-tile" data-open="${style.id}" style="background:#F6F8FC;">
            <div class="preview-badge"><span class="badge-chip" style="background:#EFF6FF;color:#2563EB;">员工排班看板</span><span style="color:#475569;font-weight:600;">Dec 1–17 · 审批</span></div>
            <div style="margin-top:8px;flex:1;background:#FFFFFF;border:1px solid rgba(15,23,42,0.08);border-radius:13px;padding:8px;display:grid;gap:6px;position:relative;overflow:hidden;">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:8.5px;color:#64748B;">
                <strong style="color:#0F172A;font-size:10px;">Planned Absences</strong>
                <span style="padding:1px 6px;border-radius:99px;background:#EFF6FF;color:#2563EB;font-weight:600;">7 Staff</span>
              </div>
              <div style="display:grid;gap:5px;">
                <div style="display:flex;align-items:center;gap:5px;"><span style="width:14px;height:14px;border-radius:50%;background:#2563EB;color:#FFF;font-size:7px;display:grid;place-items:center;font-weight:700;">EP</span><span style="margin-left:28%;flex:1;height:14px;border-radius:5px;background:linear-gradient(90deg,#10B981,#059669);color:#FFF;font-size:8px;padding:0 6px;display:flex;align-items:center;justify-content:space-between;"><span>Vacation</span><i style="font-style:normal;background:rgba(255,255,255,0.92);color:#0F172A;border-radius:99px;padding:0 4px;font-size:6.5px;">Approved</i></span></div>
                <div style="display:flex;align-items:center;gap:5px;"><span style="width:14px;height:14px;border-radius:50%;background:#3B82F6;color:#FFF;font-size:7px;display:grid;place-items:center;font-weight:700;">NM</span><span style="margin-left:10%;width:66%;height:14px;border-radius:5px;background:linear-gradient(90deg,#60A5FA,#3B82F6);color:#FFF;font-size:8px;padding:0 6px;display:flex;align-items:center;justify-content:space-between;"><span>Sick Leave</span><i style="font-style:normal;background:rgba(255,255,255,0.92);color:#0F172A;border-radius:99px;padding:0 4px;font-size:6.5px;">Pending</i></span></div>
                <div style="display:flex;align-items:center;gap:5px;"><span style="width:14px;height:14px;border-radius:50%;background:#7C3AED;color:#FFF;font-size:7px;display:grid;place-items:center;font-weight:700;">LC</span><span style="margin-left:18%;width:52%;height:14px;border-radius:5px;background:linear-gradient(90deg,#8B5CF6,#7C3AED);color:#FFF;font-size:8px;padding:0 6px;display:flex;align-items:center;justify-content:space-between;"><span>Paid Leave</span><i style="font-style:normal;background:rgba(255,255,255,0.92);color:#0F172A;border-radius:99px;padding:0 4px;font-size:6.5px;">OK</i></span></div>
              </div>
            </div>
          </div>`;
      case '55-dinggao-optical-motion':
        return `
          <div class="preview-tile" data-open="${style.id}" style="background:#FFFFFF;">
            <div class="preview-badge"><span class="badge-chip" style="background:#EFF6FF;color:#2563EB;">定稿 Dinggao</span><span style="color:#475569;font-family:var(--font-mono);font-size:10px;">k=13 · 60fps</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1.15fr 0.85fr;gap:8px;align-items:stretch;">
              <div style="border-radius:13px;background:#F8F9FB;border:1px solid rgba(11,13,18,0.08);padding:8px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;">
                <div style="display:flex;align-items:center;gap:7px;padding:5px 10px;border-radius:99px;background:#FFFFFF;border:1px solid rgba(11,13,18,0.08);box-shadow:0 6px 14px -8px rgba(11,13,18,0.14);"><i style="width:8px;height:8px;border:1.3px solid #64748B;border-radius:2px;display:block;"></i><span style="width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFF,rgba(96,165,250,0.28));border:1.3px solid rgba(37,99,235,0.5);display:grid;place-items:center;font-size:9px;color:#0B0D12;">◈</span><i style="width:8px;height:8px;border:1.3px solid #64748B;border-radius:50%;display:block;"></i></div>
                <div style="display:flex;align-items:flex-end;gap:3px;height:18px;">${[6,6,6,11,6,6,6,16,6,6,6,11,6].map((h,i)=>`<i style="width:${i===7?2:1.2}px;height:${h}px;background:${i===7?'#2563EB':h===11?'#0B0D12':'rgba(11,13,18,0.22)'};display:block;"></i>`).join('')}</div>
                <span style="font-family:var(--font-mono);font-size:8.5px;color:#0B0D12;">48.5 <b style="color:#2563EB;">mm</b></span>
              </div>
              <div style="border-radius:13px;background:#050608;display:grid;place-items:center;padding:6px;">
                <div style="width:56px;height:56px;border-radius:50%;border:1.4px solid rgba(96,165,250,0.7);box-shadow:0 0 16px rgba(37,99,235,0.38);display:grid;place-items:center;text-align:center;">
                  <strong style="font-family:var(--font-mono);font-size:10.5px;color:#FFFFFF;">242.6</strong>
                </div>
              </div>
            </div>
          </div>`;
      case '24-dark-optical-liquid-glass':
        return `
          <div class="preview-tile art-24" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">暗调光学液态玻璃</span><span style="color:#C7D2FE;font-weight:600;">.glassEffect(.clear)</span></div>
            <div class="mini-24-glass">
              <div style="display:flex;justify-content:space-between;align-items:baseline;">
                <strong style="font-family:var(--font-mono);font-size:21px;letter-spacing:-0.02em;">4% <small style="font-size:11px;font-weight:600;color:#94A3B8;">剩余</small></strong>
                <span style="padding:2px 7px;border-radius:6px;background:linear-gradient(135deg,#F8FAFC,#CBD5E1);color:#0F172A;font-family:var(--font-mono);font-size:9.5px;font-weight:800;">PRO 100</span>
              </div>
              <div style="height:5px;border-radius:99px;background:rgba(255,255,255,0.12);overflow:hidden;"><span style="display:block;width:36%;height:100%;background:#22E556;box-shadow:0 0 8px #22E556;"></span></div>
              <div style="display:flex;justify-content:space-between;font-size:10px;color:#CBD5E1;">
                <span>AI 监控 · MacHelper</span>
                <span style="color:#C7D2FE;font-family:var(--font-mono);">24 阶暗羽化</span>
              </div>
            </div>
          </div>`;
      case '25-gemini-ceramic-celadon':
        return `
          <div class="preview-tile art-25" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">天青汝窑青瓷</span><span style="color:#5C6E67;font-weight:600;">30−14=16</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1.15fr 0.85fr;gap:7px;">
              <div style="background:#FAFBF9;border:1px solid rgba(29,43,38,0.09);border-radius:14px;padding:9px;display:flex;flex-direction:column;justify-content:space-between;">
                <span style="font-family:var(--font-serif);font-size:14px;font-weight:700;">雨过天青</span>
                <span style="font-size:10px;color:#5C6E67;">天青 / 月白 / 影青</span>
              </div>
              <div style="background:linear-gradient(155deg,#243E35,#162822);border-radius:14px;display:grid;place-items:center;">
                <span style="width:42px;height:42px;border-radius:46% 54% 52% 48%;background:radial-gradient(circle at 32% 28%,#FFF,#A9CEBF 42%,#2C5E50 85%);box-shadow:0 6px 14px rgba(0,0,0,0.4);"></span>
              </div>
            </div>
          </div>`;
      case '26-gemini-teenage-synth':
        return `
          <div class="preview-tile art-26" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">GM-01 硬件</span><span style="color:#60656E;">喷砂铝 × OLED</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1.25fr 0.75fr;gap:8px;align-items:stretch;">
              <div style="background:#101215;border-radius:12px;padding:9px;color:#38D9FF;display:flex;flex-direction:column;justify-content:space-between;font-family:var(--font-mono);">
                <span style="font-size:9px;color:#FF9F1C;">184 t/s · OLED</span>
                <div style="display:flex;align-items:flex-end;gap:3px;height:38px;"><i style="flex:1;height:40%;background:#38D9FF;display:block;border-radius:2px;"></i><i style="flex:1;height:85%;background:#FF9F1C;display:block;border-radius:2px;"></i><i style="flex:1;height:62%;background:#38D9FF;display:block;border-radius:2px;"></i><i style="flex:1;height:95%;background:#FF9F1C;display:block;border-radius:2px;"></i><i style="flex:1;height:52%;background:#38D9FF;display:block;border-radius:2px;"></i></div>
              </div>
              <div style="background:#F2F4F7;border:1px solid rgba(0,0,0,0.1);border-radius:12px;display:grid;place-items:center;padding:6px;">
                <span style="width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#FF7838,#FF4D00);box-shadow:0 5px 10px rgba(0,0,0,0.22);position:relative;"><i style="position:absolute;top:5px;left:50%;width:2.5px;height:10px;margin-left:-1.25px;background:#FFF;border-radius:99px;display:block;"></i></span>
              </div>
            </div>
          </div>`;
      case '27-gemini-starlight-nebula':
        return `
          <div class="preview-tile art-27" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">深空星云光谱</span><span style="color:#93A2C4;">蓝紫双光谱</span></div>
            <div style="margin-top:8px;flex:1;border-radius:14px;padding:1px;background:linear-gradient(135deg,rgba(125,211,252,0.6),rgba(155,123,255,0.45),rgba(255,255,255,0.1));">
              <div style="height:100%;border-radius:13px;background:rgba(12,16,30,0.82);padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
                <svg viewBox="0 0 180 48" style="width:100%;height:46px;"><path d="M6 38 C46 6, 92 44, 134 18 C154 6, 168 16, 174 10" fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"/><circle cx="134" cy="18" r="4" fill="#A78BFA"/><circle cx="174" cy="10" r="3.5" fill="#FFF"/></svg>
                <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px;color:#C7D2FE;"><span>2.0M CTX</span><span style="color:#38D9F5;">186ms</span></div>
              </div>
            </div>
          </div>`;
      case '28-gemini-kyoto-matcha-print':
        return `
          <div class="preview-tile art-28" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">活字和纸手账</span><span style="color:#D64B2F;font-weight:800;">双色套印</span></div>
            <div style="margin-top:8px;flex:1;background:#FFFDF7;border:1.5px solid #1D1E1B;border-radius:12px;box-shadow:4px 4px 0 rgba(27,77,62,0.22);padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-family:var(--font-serif);font-size:14px;">宇治绿 × 朱砂印</strong>
                <span style="border:1.5px solid #D64B2F;color:#D64B2F;padding:1px 6px;border-radius:4px;font-family:var(--font-serif);font-size:10px;font-weight:800;">已阅</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;">
                ${['#1B4D3E','#1B4D3E','rgba(27,77,62,0.25)','#D64B2F','#1B4D3E','rgba(27,77,62,0.5)','#1B4D3E','#D64B2F'].map(c => `<i style="height:14px;border-radius:3px;background:${c};display:block;"></i>`).join('')}
              </div>
            </div>
          </div>`;
      case '29-gemini-sunlit-terracotta':
        return `
          <div class="preview-tile art-29" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">地中海日光陶土</span><span style="color:#6C645A;">建筑拱门</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:stretch;">
              <div style="border-radius:56px 56px 10px 10px;background:linear-gradient(160deg,#D9764E,#B44824);padding:8px;display:flex;align-items:flex-end;color:#FBF7F1;font-family:var(--font-serif);font-size:11px;font-weight:700;">南向拱廊</div>
              <div style="border-radius:56px 56px 10px 10px;background:linear-gradient(160deg,#3C4F40,#233026);padding:8px;display:flex;align-items:flex-end;color:#FBF7F1;font-family:var(--font-serif);font-size:11px;font-weight:700;">橄榄石室</div>
            </div>
          </div>`;
      case '30-gemini-cobalt-blueprint':
        return `
          <div class="preview-tile art-30" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">DWG · A-04</span><span style="color:#9DC1F5;">双模晒图</span></div>
            <div style="margin-top:8px;flex:1;border:1px solid rgba(164,212,255,0.45);background:rgba(8,34,84,0.75);padding:9px;display:flex;flex-direction:column;justify-content:space-between;font-family:var(--font-mono);">
              <div style="font-size:9.5px;color:#67E8F9;">← 1220mm · R=0px →</div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">
                <span style="border:1px solid #67E8F9;padding:5px 4px;font-size:9px;text-align:center;">EDGE</span>
                <span style="border:1px solid rgba(164,212,255,0.35);padding:5px 4px;font-size:9px;text-align:center;">MESH</span>
                <span style="border:1px solid rgba(164,212,255,0.35);padding:5px 4px;font-size:9px;text-align:center;">VAULT</span>
              </div>
              <div style="font-size:9.5px;color:#9DC1F5;">SLA 99.995% · 12.4ms</div>
            </div>
          </div>`;
      case '31-gemini-velvet-cinema':
        return `
          <div class="preview-tile art-31" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">35mm 酒红暗房</span><span style="color:#E0B776;">ACEScct</span></div>
            <div style="margin-top:8px;flex:1;border-radius:12px;border:1px solid rgba(224,183,118,0.28);background:linear-gradient(155deg,#211118,#0D080B);padding:9px;display:flex;flex-direction:column;justify-content:space-between;">
              <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:9.5px;color:#E0B776;"><span>TC 01:14:22</span><span style="color:#FF8B98;">● REC</span></div>
              <strong style="font-family:var(--font-serif);font-size:14px;">剧场帷幕 · 钨丝暖金</strong>
              <div style="height:5px;border-radius:99px;background:rgba(255,255,255,0.1);overflow:hidden;"><span style="display:block;width:68%;height:100%;background:linear-gradient(90deg,#C93545,#E0B776);"></span></div>
            </div>
          </div>`;
      case '32-gemini-botanical-glasshouse':
        return `
          <div class="preview-tile art-32" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">晨雾温室玻璃</span><span style="color:#1F392E;font-weight:600;">铁艺细窗格</span></div>
            <div style="margin-top:8px;flex:1;background:rgba(255,255,255,0.82);border:1.5px solid rgba(31,57,46,0.18);border-radius:14px;padding:10px;display:flex;align-items:center;justify-content:space-around;">
              <div style="width:46px;height:46px;border-radius:50%;background:conic-gradient(#188B57 0 76%,rgba(31,57,46,0.12) 0);display:grid;place-items:center;"><span style="width:32px;height:32px;border-radius:50%;background:#FFF;display:grid;place-items:center;font-family:var(--font-mono);font-size:10px;font-weight:800;">76%</span></div>
              <div style="width:46px;height:46px;border-radius:50%;background:conic-gradient(#E5B222 0 68%,rgba(31,57,46,0.12) 0);display:grid;place-items:center;"><span style="width:32px;height:32px;border-radius:50%;background:#FFF;display:grid;place-items:center;font-family:var(--font-mono);font-size:10px;font-weight:800;">68%</span></div>
              <div style="width:46px;height:46px;border-radius:50%;background:conic-gradient(#1F392E 0 94%,rgba(31,57,46,0.12) 0);display:grid;place-items:center;"><span style="width:32px;height:32px;border-radius:50%;background:#FFF;display:grid;place-items:center;font-family:var(--font-mono);font-size:10px;font-weight:800;">94</span></div>
            </div>
          </div>`;
      case '33-gemini-mercury-prism':
        return `
          <div class="preview-tile art-33" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">液态水银 Hg</span><span style="color:#5A6272;">钛银棱镜边</span></div>
            <div style="margin-top:8px;flex:1;border-radius:14px;padding:1.5px;background:linear-gradient(128deg,#FFF,#B8C4DA,#D8C7F7,#99D9F2,#FFF);">
              <div style="height:100%;border-radius:12.5px;background:linear-gradient(145deg,#161922,#0C0E14);color:#F8FAFC;padding:10px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;">
                <span style="position:absolute;right:-12px;top:-12px;width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFF,#94A3B8 55%,rgba(168,85,247,0.4));opacity:.75;"></span>
                <span style="font-size:9.5px;color:#94A3B8;">组合净值</span>
                <strong style="font-family:var(--font-mono);font-size:18px;">$4,826,410</strong>
                <span style="font-size:9.5px;color:#4ADE80;">▲ +3.05% · 冷签</span>
              </div>
            </div>
          </div>`;
      case '34-gemini-twilight-silk':
        return `
          <div class="preview-tile art-34" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">暮光丝绸画布</span><span style="color:#B6A9C6;">玫瑰金细边</span></div>
            <div style="margin-top:8px;flex:1;border-radius:14px;background:rgba(29,24,43,0.78);border:1px solid rgba(255,214,198,0.22);padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
              <span style="font-family:var(--font-mono);font-size:9.5px;color:#FF8E77;">TWILIGHT SILK · 01</span>
              <strong style="font-family:var(--font-serif);font-size:14px;line-height:1.3;">柔光如丝绸流淌的深夜创作台</strong>
              <div style="display:flex;gap:5px;"><span style="height:5px;flex:1;border-radius:99px;background:#FF8E77;"></span><span style="height:5px;flex:1;border-radius:99px;background:#B89EFF;"></span><span style="height:5px;flex:0.6;border-radius:99px;background:rgba(255,255,255,0.2);"></span></div>
            </div>
          </div>`;
      case '35-gemini-eink-daylight':
        return `
          <div class="preview-tile art-35" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">300 PPI 墨水屏</span><span style="color:#585852;">漫反射灰纸</span></div>
            <div style="margin-top:8px;flex:1;background:#F3F3EE;border:1.5px solid #161614;border-radius:8px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
              <strong style="font-family:var(--font-serif);font-size:14.5px;line-height:1.3;">当界面褪去彩色躁动，思考才真正浮现。</strong>
              <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(22,22,20,0.24);padding-top:6px;font-family:var(--font-mono);font-size:9.5px;"><span>日光 / 暖光 / 夜读</span><strong>74%</strong></div>
            </div>
          </div>`;
      case '36-gemini-avionics-horology':
        return `
          <div class="preview-tile art-36" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">AVIONICS HUD</span><span style="color:#FFB020;">15° 机械刻度</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;">
              <div style="width:74px;height:74px;margin:0 auto;border-radius:50%;background:repeating-conic-gradient(rgba(255,255,255,0.25) 0deg 2deg,transparent 2deg 18deg);padding:6px;display:grid;place-items:center;"><span style="width:100%;height:100%;border-radius:50%;background:#0D1014;display:grid;place-items:center;font-family:var(--font-mono);font-size:13px;font-weight:800;color:#2CE684;">42%</span></div>
              <div style="display:grid;gap:6px;font-family:var(--font-mono);font-size:9.5px;">
                <div style="background:#14181E;border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:6px 8px;"><span style="color:#7F8B9C;display:block;">POWER</span><strong style="color:#FFB020;">24.8W</strong></div>
                <div style="background:#14181E;border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:6px 8px;"><span style="color:#7F8B9C;display:block;">UPLINK</span><strong style="color:#2CE684;">148MB/s</strong></div>
              </div>
            </div>
          </div>`;
      case '37-gemini-glacier-prism':
        return `
          <div class="preview-tile art-37" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">极地冰川折射</span><span style="color:#0B4A7D;font-weight:700;">冷调蓝白</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1.1fr 0.9fr;gap:7px;">
              <div style="background:rgba(255,255,255,0.84);border:1.5px solid #FFF;border-radius:13px;padding:9px;display:flex;flex-direction:column;justify-content:space-between;"><span style="font-size:10px;color:#4C6B8A;">冷热命中率</span><strong style="font-family:var(--font-mono);font-size:19px;color:#0B4A7D;">99.4%</strong></div>
              <div style="background:linear-gradient(155deg,#093257,#0D5B8F,#38BDF8);border-radius:13px;padding:8px;display:flex;align-items:flex-end;gap:4px;"><i style="flex:1;height:46%;background:rgba(255,255,255,0.45);border-radius:3px;display:block;"></i><i style="flex:1;height:86%;background:#FFF;border-radius:3px;display:block;"></i><i style="flex:1;height:68%;background:rgba(255,255,255,0.7);border-radius:3px;display:block;"></i></div>
            </div>
          </div>`;
      case '38-gemini-phosphor-scope':
        return `
          <div class="preview-tile art-38" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">OSC-74 示波器</span><span style="color:#FFB830;">P31 / P3</span></div>
            <div style="margin-top:8px;flex:1;border:1px solid rgba(60,255,123,0.35);border-radius:10px;background:rgba(6,17,10,0.8);padding:8px;display:flex;flex-direction:column;justify-content:space-between;">
              <svg viewBox="0 0 180 46" style="width:100%;height:46px;"><path d="M4 23 Q22 2 40 23 T76 23 T112 23 T148 23 T176 23" fill="none" stroke="#3CFF7B" stroke-width="2.4" style="filter:drop-shadow(0 0 4px #3CFF7B);"/></svg>
              <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:9.5px;color:#3CFF7B;"><span>SINE 2.40kHz</span><span>94.6dB</span></div>
            </div>
          </div>`;
      case '39-gemini-mineral-scroll':
        return `
          <div class="preview-tile art-39" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">矿物岩彩泥金</span><span style="color:#1B4B72;font-weight:700;">石青 × 朱砂</span></div>
            <div style="margin-top:8px;flex:1;border-radius:13px;background:linear-gradient(150deg,#173D5E,#1F5B54 55%,#7D3224);border:1.5px solid #C6953B;padding:10px;color:#FCF8EE;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;">
              <span style="position:absolute;right:12px;top:10px;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle,#F6DF9F,#C6953B);"></span>
              <span style="font-family:var(--font-mono);font-size:9px;color:#F6DF9F;">MINERAL SCROLL</span>
              <strong style="font-family:var(--font-serif);font-size:15px;">石青叠翠 · 泥金画卷</strong>
            </div>
          </div>`;
      case '40-gemini-isometric-blocks':
        return `
          <div class="preview-tile art-40" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">2.5D 立体积木</span><span style="color:#606A82;">纯 CSS 轴测</span></div>
            <div style="margin-top:6px;flex:1;display:grid;place-items:center;overflow:hidden;">
              <div style="display:grid;grid-template-columns:repeat(3,34px);gap:6px;transform:rotateX(52deg) rotateZ(-40deg);">
                <span style="height:34px;border-radius:7px;background:#3B7BFF;box-shadow:-4px 4px 0 #2255C2;display:block;"></span>
                <span style="height:34px;border-radius:7px;background:#12B886;box-shadow:-4px 4px 0 #0B845F;display:block;"></span>
                <span style="height:34px;border-radius:7px;background:#FFFFFF;box-shadow:-4px 4px 0 #CBD5E8;display:block;"></span>
                <span style="height:34px;border-radius:7px;background:#FF6B57;box-shadow:-4px 4px 0 #C94534;display:block;"></span>
                <span style="height:34px;border-radius:7px;background:#F59F00;box-shadow:-4px 4px 0 #BF7A00;display:block;"></span>
                <span style="height:34px;border-radius:7px;background:#161C2D;box-shadow:-4px 4px 0 #090C14;display:block;"></span>
              </div>
            </div>
          </div>`;
      case '41-gemini-porcelain-cobalt':
        return `
          <div class="preview-tile art-41" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">青花钴蓝釉白</span><span style="color:#163E9C;font-weight:700;">东方蓝白</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1.1fr 0.9fr;gap:7px;">
              <div style="background:#FFFFFF;border:1.5px solid rgba(22,62,156,0.22);box-shadow:inset 0 0 0 3px rgba(22,62,156,0.08);border-radius:14px;padding:9px;display:flex;flex-direction:column;justify-content:space-between;"><strong style="font-family:var(--font-serif);font-size:14px;color:#0F1E42;">白釉如雪</strong><span style="font-size:10px;color:#56688E;">苏麻离青</span></div>
              <div style="background:linear-gradient(155deg,#163E9C,#0C2260);border-radius:14px;padding:8px;display:flex;align-items:flex-end;gap:4px;"><i style="flex:1;height:48%;background:rgba(255,255,255,0.32);border-radius:4px;display:block;"></i><i style="flex:1;height:90%;background:#FFFFFF;border-radius:4px;display:block;"></i><i style="flex:1;height:68%;background:rgba(255,255,255,0.62);border-radius:4px;display:block;"></i></div>
            </div>
          </div>`;
      case '42-gemini-alpine-aerospace':
        return `
          <div class="preview-tile art-42" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">航空精密蓝白</span><span style="color:#0062FF;font-weight:700;">#0062FF</span></div>
            <div style="margin-top:8px;flex:1;display:grid;gap:6px;">
              <div style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:6px;">
                <div style="background:#0062FF;color:#FFF;border-radius:10px;padding:7px 9px;"><span style="font-size:9px;opacity:.8;display:block;">全球吞吐</span><strong style="font-family:var(--font-mono);font-size:16px;">184.2k</strong></div>
                <div style="background:#FFF;border:1px solid rgba(11,27,54,0.1);border-radius:10px;padding:7px 9px;"><span style="font-size:9px;color:#586B8A;display:block;">P99 延迟</span><strong style="font-family:var(--font-mono);font-size:16px;color:#0B1B36;">14.2ms</strong></div>
              </div>
              <div style="background:#FFF;border:1px solid rgba(11,27,54,0.1);border-radius:10px;padding:5px 8px;display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:9.5px;"><span>ZRH · 苏黎世主集群</span><span style="color:#059669;font-weight:700;">99.99%</span></div>
            </div>
          </div>`;
      case '43-gemini-mediterranean-aegean':
        return `
          <div class="preview-tile art-43" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">爱琴海晴空蓝白</span><span style="color:#1677FF;font-weight:700;">32px 胶囊</span></div>
            <div style="margin-top:8px;flex:1;background:#FFFFFF;border:1px solid rgba(22,119,255,0.14);border-radius:16px;padding:9px;display:flex;flex-direction:column;justify-content:space-between;">
              <div style="background:linear-gradient(145deg,#2185FF,#0F5CD6);color:#FFF;border-radius:11px;padding:7px 10px;display:flex;justify-content:space-between;align-items:center;"><strong style="font-family:var(--font-mono);font-size:17px;">25:00</strong><span style="background:#FFF;color:#1677FF;padding:2px 8px;border-radius:99px;font-size:9.5px;font-weight:800;">专注</span></div>
              <div style="display:flex;justify-content:space-between;font-size:10px;color:#587296;"><span>晴空上午 · 轻清单</span><strong style="color:#1677FF;">2/3 ✓</strong></div>
            </div>
          </div>`;
      case '44-blue-white-optical-liquid-glass':
        return `
          <div class="preview-tile art-44" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">蓝白光学液态玻璃</span><span style="color:#0A6CFF;font-weight:700;">24 阶乳白羽化</span></div>
            <div class="mini-44-glass">
              <div style="display:flex;justify-content:space-between;align-items:baseline;">
                <strong style="font-family:var(--font-mono);font-size:21px;color:#0B1B3A;">86% <small style="font-size:10.5px;color:#4A6088;">剩余</small></strong>
                <span style="padding:2px 7px;border-radius:6px;background:linear-gradient(135deg,#0A6CFF,#2563EB);color:#FFF;font-family:var(--font-mono);font-size:9.5px;font-weight:800;">PRO</span>
              </div>
              <div style="height:5px;border-radius:99px;background:rgba(10,108,255,0.14);overflow:hidden;"><span style="display:block;width:86%;height:100%;background:linear-gradient(90deg,#0A6CFF,#06B6D4);"></span></div>
              <div style="display:flex;justify-content:space-between;font-size:10px;color:#4A6088;">
                <span>AI / 桌面双场景</span>
                <span style="color:#0A6CFF;font-family:var(--font-mono);font-weight:700;">.clear 折光</span>
              </div>
            </div>
          </div>`;
      case '50-pure-sky-nav90-suite':
        return `
          <div class="preview-tile art-50" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">晴白 90% 顶栏</span><span style="color:#2563EB;font-weight:600;">A / C / D 真圆</span></div>
            <div style="margin-top:8px;flex:1;display:flex;flex-direction:column;gap:6px;">
              <div style="display:flex;align-items:center;justify-content:space-between;padding:0 2px;">
                <span style="width:14px;height:14px;border-radius:4px;background:#111827;display:inline-block;"></span>
                <span style="padding:3px 10px;border-radius:999px;background:#F0F7FF;font-size:9px;color:#0B1324;font-weight:600;">总览 · 项目 · 设置</span>
                <span style="width:24px;height:14px;border-radius:999px;background:#111827;display:inline-block;"></span>
              </div>
              <div style="display:grid;grid-template-columns:1.35fr 0.85fr;gap:6px;flex:1;">
                <div style="background:#F0F7FF;border-radius:12px;padding:7px;display:flex;flex-direction:column;justify-content:space-between;">
                  <div style="background:#FFFFFF;border-radius:6px;flex:1;display:flex;align-items:flex-end;padding:5px;">
                    <svg viewBox="0 0 100 28" style="width:100%;height:26px;"><path d="M2 24 C22 24, 28 14, 48 16 C68 18, 76 6, 98 4" fill="none" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/></svg>
                  </div>
                  <div style="display:flex;gap:2px;height:4px;margin-top:5px;"><i style="flex:38;background:#1D4ED8;border-radius:99px;"></i><i style="flex:28;background:#3B82F6;border-radius:99px;"></i><i style="flex:22;background:#7BB6FC;border-radius:99px;"></i><i style="flex:12;background:#C3DFFE;border-radius:99px;"></i></div>
                </div>
                <div style="background:#111827;color:#FFFFFF;border-radius:12px;padding:7px 8px;display:flex;flex-direction:column;justify-content:space-between;">
                  <span style="font-size:8.5px;color:#93A5C0;">可用率</span>
                  <strong style="font-size:15px;letter-spacing:-0.02em;">99.9%</strong>
                  <span style="height:6px;border-radius:4px;background:#1B2436;display:block;"></span>
                </div>
              </div>
            </div>
          </div>`;
      case '51-pure-sky-horizontal':
        return `
          <div class="preview-tile art-51" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">晴白横向通栏</span><span style="color:#2563EB;font-weight:600;">100% 顶栏</span></div>
            <div style="margin-top:8px;flex:1;display:flex;flex-direction:column;gap:6px;">
              <div style="border-bottom:1px solid #E3EEFC;padding-bottom:5px;display:flex;align-items:center;justify-content:space-between;font-size:9px;color:#526480;">
                <strong style="color:#0B1324;">总览 · 项目 · 明细</strong>
                <span style="color:#2563EB;font-weight:600;">0px 对齐</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;">
                <div style="background:#F0F7FF;border-radius:8px;padding:6px;"><span style="font-size:8px;color:#526480;display:block;">调用</span><strong style="font-size:12px;color:#0B1324;">48.2K</strong></div>
                <div style="background:#F0F7FF;border-radius:8px;padding:6px;"><span style="font-size:8px;color:#526480;display:block;">耗时</span><strong style="font-size:12px;color:#0B1324;">1.18s</strong></div>
                <div style="background:#F0F7FF;border-radius:8px;padding:6px;"><span style="font-size:8px;color:#526480;display:block;">节省</span><strong style="font-size:12px;color:#2563EB;">76.4%</strong></div>
              </div>
              <div style="flex:1;display:grid;grid-template-columns:1.3fr 0.7fr;gap:5px;">
                <div style="background:#F0F7FF;border-radius:10px;padding:6px;display:flex;align-items:center;"><div style="width:100%;height:100%;background:#FFFFFF;border-radius:6px;"></div></div>
                <div style="background:#111827;border-radius:10px;"></div>
              </div>
            </div>
          </div>`;
      case '52-pure-sky-vertical':
        return `
          <div class="preview-tile art-52" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">晴白左侧竖栏</span><span style="color:#2563EB;font-weight:600;">232px 侧栏</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:0.36fr 1fr;gap:6px;">
              <div style="background:#F0F7FF;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:4px;">
                <span style="height:12px;border-radius:5px;background:#FFFFFF;display:block;"></span>
                <span style="height:8px;width:72%;border-radius:4px;background:#DCEBFF;display:block;"></span>
                <span style="height:8px;width:64%;border-radius:4px;background:#DCEBFF;display:block;"></span>
                <span style="margin-top:auto;height:12px;border-radius:99px;background:#111827;display:block;"></span>
              </div>
              <div style="display:flex;flex-direction:column;gap:5px;">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;">
                  <div style="background:#F0F7FF;border-radius:8px;padding:6px;"><strong style="font-size:12px;color:#0B1324;">48.2K</strong></div>
                  <div style="background:#F0F7FF;border-radius:8px;padding:6px;"><strong style="font-size:12px;color:#2563EB;">99.9%</strong></div>
                </div>
                <div style="flex:1;display:grid;grid-template-columns:1.25fr 0.75fr;gap:5px;">
                  <div style="background:#F0F7FF;border-radius:10px;padding:5px;"><div style="width:100%;height:100%;background:#FFFFFF;border-radius:6px;"></div></div>
                  <div style="background:#111827;border-radius:10px;"></div>
                </div>
              </div>
            </div>
          </div>`;
      case '45-azure-water-drop-glass':
        return `
          <div class="preview-tile art-45" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">晴海凝露玻璃</span><span style="color:#0D74FF;font-weight:700;">水滴折射</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1.05fr 0.95fr;gap:7px;">
              <div style="background:rgba(255,255,255,0.82);border:1.5px solid #FFFFFF;border-radius:16px;padding:9px;box-shadow:inset 0 2px 0 #FFF,inset 0 -2px 6px rgba(13,116,255,0.15);display:flex;flex-direction:column;justify-content:space-between;"><span style="font-size:10px;color:#506A93;">凝露厚镜</span><strong style="font-family:var(--font-mono);font-size:19px;color:#0D74FF;">24px</strong></div>
              <div style="background:linear-gradient(150deg,#2794FF,#0848B8);border:1.5px solid rgba(255,255,255,0.75);border-radius:16px;padding:9px;color:#FFF;display:flex;flex-direction:column;justify-content:space-between;"><span style="font-size:9.5px;opacity:.85;">液态微控</span><div style="display:flex;justify-content:flex-end;"><span style="width:28px;height:15px;border-radius:99px;background:#FFF;padding:2px;display:flex;justify-content:flex-end;"><i style="width:11px;height:11px;border-radius:50%;background:#0D74FF;display:block;"></i></span></div></div>
            </div>
          </div>`;
      case '46-sapphire-crystal-menubar':
        return `
          <div class="preview-tile art-46" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">蓝白晶钻中台</span><span style="color:#155EEF;font-weight:700;">80% 液态顶栏</span></div>
            <div style="margin-top:8px;flex:1;display:grid;gap:6px;">
              <div style="height:18px;width:82%;margin:0 auto;border-radius:99px;background:rgba(255,255,255,0.88);border:1px solid #FFF;display:flex;align-items:center;justify-content:space-between;padding:0 8px;font-size:9px;color:#155EEF;font-weight:700;"><span>💎 晶钻顶栏</span><span>总览 · 算力</span></div>
              <div style="background:rgba(255,255,255,0.82);border:1.5px solid #FFF;border-radius:14px;padding:8px 10px;display:flex;align-items:flex-end;justify-content:space-between;gap:8px;">
                <div><span style="font-size:9px;color:#536C96;display:block;">实时吞吐</span><strong style="font-family:var(--font-mono);font-size:17px;">248.6k</strong></div>
                <div style="display:flex;align-items:flex-end;gap:3px;height:36px;width:72px;"><i style="flex:1;height:46%;background:rgba(21,94,239,0.28);border-radius:3px;display:block;"></i><i style="flex:1;height:74%;background:rgba(21,94,239,0.5);border-radius:3px;display:block;"></i><i style="flex:1;height:96%;background:#155EEF;border-radius:3px;display:block;"></i><i style="flex:1;height:68%;background:#0EA5E9;border-radius:3px;display:block;"></i></div>
              </div>
            </div>
          </div>`;
      case '47-algorithmic-art-studio':
        return `
          <div class="preview-tile art-47" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">生成式算法艺术</span><span style="color:#7DD3FC;font-family:var(--font-mono);font-weight:700;">SEED 4096</span></div>
            <div style="margin-top:8px;flex:1;border-radius:14px;background:rgba(12,18,32,0.72);border:1px solid rgba(56,189,248,0.28);padding:8px 10px;display:flex;flex-direction:column;justify-content:space-between;">
              <svg viewBox="0 0 220 56" style="width:100%;height:54px;">
                <path d="M4 44 C48 6, 94 54, 150 18 C178 2, 198 22, 216 14" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M4 28 C58 56, 112 4, 168 36 C192 48, 206 32, 216 28" fill="none" stroke="#0A6CFF" stroke-width="2" stroke-linecap="round"/>
                <path d="M4 16 C62 8, 118 48, 216 42" fill="none" stroke="#EAF4FF" stroke-width="1.2" opacity=".7" stroke-linecap="round"/>
              </svg>
              <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:9.5px;color:#93C5FD;"><span>流场 · 干涉 · 分形 · 晶格</span><span>PNG</span></div>
            </div>
          </div>`;
      case '48-theme-factory-studio':
        return `
          <div class="preview-tile art-48" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">十色换肤工厂</span><span style="color:#4A6FA5;font-weight:700;">10 套语义变量</span></div>
            <div style="margin-top:8px;flex:1;background:#FFFFFF;border:1px solid rgba(26,43,68,0.12);border-radius:14px;padding:9px;display:flex;flex-direction:column;justify-content:space-between;">
              <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:5px;">
                <span style="height:28px;border-radius:7px;background:#4A6FA5;display:block;"></span>
                <span style="height:28px;border-radius:7px;background:#2D8B8B;display:block;"></span>
                <span style="height:28px;border-radius:7px;background:#2D4A2B;display:block;"></span>
                <span style="height:28px;border-radius:7px;background:#E76F51;display:block;"></span>
                <span style="height:28px;border-radius:7px;background:#5D2E46;display:block;"></span>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#4E6482;"><span>极地霜蓝 · 深海 · 落日…</span><strong style="font-family:var(--font-mono);color:#4A6FA5;">:root</strong></div>
            </div>
          </div>`;
      case '49-canvas-visual-philosophy':
        return `
          <div class="preview-tile art-49" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">画廊视觉哲学</span><span style="color:#111110;font-family:var(--font-mono);font-weight:700;">90 / 10</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:1.15fr 0.85fr;gap:6px;">
              <div style="background:#D9381E;color:#F4EFE6;border-radius:8px;padding:8px 9px;display:flex;flex-direction:column;justify-content:space-between;"><span style="font-family:var(--font-mono);font-size:8.5px;opacity:.8;">CONCRETE</span><strong style="font-size:17px;letter-spacing:-0.03em;line-height:1;">秩序与光</strong></div>
              <div style="background:#1B3B5A;border-radius:8px;padding:7px;display:flex;"><div style="flex:1;background:#E79B3F;padding:6px;display:flex;"><div style="flex:1;background:#F4D35E;border-radius:2px;"></div></div></div>
            </div>
          </div>`;
      case '23-flagship-dashboard-suite':
        return `
          <div class="preview-tile art-23" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">旗舰中台套件</span><span style="color:#2563EB;font-weight:700;">4 导航 × 4 皮肤</span></div>
            <div style="margin-top:8px;flex:1;display:grid;gap:7px;">
              <div style="height:22px;width:82%;margin:0 auto;border-radius:99px;background:#FFFFFF;border:1px solid rgba(24,23,21,0.08);padding:0 8px;display:flex;align-items:center;justify-content:space-between;font-size:9px;">
                <strong style="color:#181715;">总览 · 数据表 · 设置</strong>
                <span style="color:#10B981;font-weight:800;">● Live</span>
              </div>
              <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:7px;flex:1;">
                <div style="background:#FFFFFF;border:1px solid rgba(24,23,21,0.08);border-radius:12px;padding:8px 9px;display:flex;flex-direction:column;justify-content:space-between;">
                  <span style="font-size:9px;color:#625E57;">吞吐分布</span>
                  <div class="m-bars" style="height:36px;"><i style="height:45%"></i><i style="height:68%"></i><i class="hi" style="height:95%"></i><i style="height:76%"></i><i style="height:88%"></i></div>
                </div>
                <div style="background:#14171F;color:#F8FAFC;border-radius:12px;padding:8px 9px;display:flex;flex-direction:column;justify-content:space-between;">
                  <span style="font-size:9px;color:#94A3B8;">配额水位</span>
                  <strong style="font-family:var(--font-mono);font-size:17px;">94.2%</strong>
                  <span style="height:4px;border-radius:99px;background:#22C55E;width:88%;display:block;"></span>
                </div>
              </div>
            </div>
          </div>`;
      case '01-editorial-tactile':
        return `
          <div class="preview-tile art-01" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">暖纸全家桶</span><span style="opacity:0.7;">看板 · 卡片 · 设置</span></div>
            <div class="mini-01-deck">
              <div class="mini-01-back"></div>
              <div class="mini-01-front">
                <div class="mini-01-well"><i style="height:45%"></i><i style="height:78%"></i><i style="height:60%"></i><i style="height:92%"></i></div>
                <div class="mini-01-well dark"><i style="height:64%"></i><i style="height:48%"></i><i style="height:88%"></i><i style="height:72%"></i></div>
              </div>
            </div>
          </div>`;
      case '02-blue-white-bento':
        return `
          <div class="preview-tile art-02" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">蓝白 Bento</span><span style="color:#51607F;">零渐变 · 40px</span></div>
            <div class="mini-02-grid">
              <div class="mini-02-card"><div class="mini-02-bars"><i style="height:52%"></i><i style="height:74%"></i><i style="height:46%"></i><i class="hi" style="height:96%"></i><i style="height:68%"></i></div></div>
              <div class="mini-02-card" style="justify-content:center;"><div class="mini-02-lines"><span class="blue"></span><span></span><span></span></div></div>
            </div>
          </div>`;
      case '03-apple-structural-ios':
        return `
          <div class="preview-tile art-03" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">纯结构后台</span><span style="color:#636366;">24−16=8px</span></div>
            <div class="mini-03-wrap">
              <div class="mini-03-seg"><span class="on">总览</span><span>闸机</span><span>设置</span></div>
              <div class="mini-03-card">
                <div class="mini-03-row"><span>离线宽容核验</span><span class="mini-03-sw"><i></i></span></div>
                <div class="mini-03-row"><span>重复扫码防抖</span><span class="mini-03-sw"><i></i></span></div>
                <div class="mini-03-row"><span>自动归档日志</span><span class="mini-03-sw off"><i></i></span></div>
              </div>
            </div>
          </div>`;
      case '04-apple-liquid-glass':
        return `
          <div class="preview-tile art-04" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">冰雾液态玻璃</span><span style="color:#545E72;">blur(24px)</span></div>
            <div class="mini-04-grid">
              <div class="mini-04-glass">
                <div style="font-size:11px;color:#545E72;font-weight:600;">活跃连接流</div>
                <div style="font-size:24px;font-weight:700;letter-spacing:-0.02em;">1,842</div>
                <div style="height:6px;border-radius:999px;background:rgba(20,24,36,0.08);overflow:hidden;"><span style="display:block;width:78%;height:100%;background:linear-gradient(90deg,#4B8BFF,#2A6DF4);"></span></div>
              </div>
              <div class="mini-04-amber">
                <div style="font-size:11px;font-weight:600;">焦点项</div>
                <div style="font-size:24px;font-weight:700;">03</div>
                <div style="font-size:10px;opacity:0.8;">待复核</div>
              </div>
            </div>
          </div>`;
      case '05-cinematic-darkroom':
      case 'c1-oiloil-ui':
        return `
          <div class="preview-tile art-05" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">东方纸感</span><span style="background:rgba(250,248,241,0.85);padding:2px 8px;border-radius:99px;">#FAF8F1</span></div>
            <div class="mini-05-paper">
              <div style="font-family:var(--font-serif);font-size:17px;font-weight:600;">让界面更有设计感。</div>
              <div style="display:flex;justify-content:space-between;align-items:center;background:#F3F0E6;padding:6px 10px;border-radius:8px;font-size:11px;font-family:var(--font-mono);">
                <span>${style.id === 'c1-oiloil-ui' ? '25 项卡片与空间动效' : '画廊 + 配套看板'}</span>
                <span style="background:#242422;color:#FAF8F1;padding:2px 8px;border-radius:6px;">→</span>
              </div>
            </div>
          </div>`;
      case '06-linear-obsidian':
        return `
          <div class="preview-tile art-06" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">双框暗夜玻璃</span><span style="color:#68758E;">28−10=18</span></div>
            <div class="mini-06-bezel">
              <div class="mini-06-in">
                <span style="font-size:10px;color:#9EAAC0;">实时吞吐</span>
                <strong style="font-family:var(--font-mono);font-size:20px;">28.4k</strong>
                <span style="height:5px;border-radius:99px;background:#0A84FF;width:76%;display:block;"></span>
              </div>
              <div class="mini-06-in" style="align-items:center;justify-content:center;">
                <span style="width:34px;height:34px;border-radius:50%;border:2px solid rgba(255,255,255,0.16);border-top-color:#0A84FF;display:block;"></span>
              </div>
            </div>
          </div>`;
      case 'c4-libraries-dev':
        return `
          <div class="preview-tile art-06" data-open="${style.id}" style="background:radial-gradient(circle at 26% 74%,rgba(124,92,255,0.22),transparent 54%),radial-gradient(circle at 82% 28%,rgba(52,211,153,0.16),transparent 48%),#08090C;">
            <div class="preview-badge"><span class="badge-chip" style="background:rgba(255,255,255,0.1);color:#F3F4F8;border:1px solid rgba(255,255,255,0.14);">AI 实时动效实验室</span><span style="color:#9BA6BA;">21 项可交互光影</span></div>
            <div style="display:grid;grid-template-columns:1.35fr 0.65fr;gap:10px;width:100%;align-items:stretch;">
              <div style="padding:1.5px;border-radius:14px;background:conic-gradient(from 135deg,#0A0B0E 18%,#A855F7 42%,#38BDF8 60%,#34D399 76%,#F59E0B 88%,#0A0B0E 98%);box-shadow:0 8px 22px rgba(124,92,255,0.28);">
                <div style="background:#0B0C10;border-radius:12.5px;padding:10px 11px;height:100%;display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
                  <div style="font-size:11px;color:#A1A8B8;font-weight:500;">Build anything...</div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
                    <div style="display:flex;gap:4px;">
                      <span style="font-size:9px;padding:2px 6px;border-radius:99px;background:rgba(255,255,255,0.08);color:#E5E7EB;">Agent ▾</span>
                      <span style="font-size:9px;padding:2px 6px;border-radius:99px;background:rgba(255,255,255,0.06);color:#9CA3AF;">Auto ▾</span>
                    </div>
                    <span style="width:18px;height:18px;border-radius:50%;background:#FFFFFF;color:#0A0B0E;display:grid;place-items:center;font-size:10px;font-weight:900;">↑</span>
                  </div>
                </div>
              </div>
              <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);border-radius:14px;display:grid;place-items:center;position:relative;overflow:hidden;">
                <span style="width:44px;height:44px;border-radius:50%;background:conic-gradient(from 40deg,#38BDF8,#A855F7,#F472B6,#FBBF24,#34D399,#38BDF8);padding:4px;box-shadow:0 0 18px rgba(168,85,247,0.45);display:grid;place-items:center;"><span style="width:100%;height:100%;border-radius:50%;background:#0A0B0E;"></span></span>
              </div>
            </div>
          </div>`;
      case '07-swiss-editorial':
      case 'c3-heroui-pro':
        return `
          <div class="preview-tile art-07" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">${style.id === 'c3-heroui-pro' ? '生产级应用组件' : '奶白圆滑看板'}</span><span style="color:#6B7280;">28 / 20px</span></div>
            <div class="mini-07-frame">
              <div class="mini-07-card">
                <span style="font-size:10px;color:#6B7280;">AI 对话流</span>
                <span style="background:#006FEE;color:#FFF;padding:4px 7px;border-radius:8px;font-size:10px;width:fit-content;">圆角同心</span>
                <span style="background:#F7F8FA;padding:4px 7px;border-radius:8px;font-size:10px;color:#111;">已完成 ✓</span>
              </div>
              <div class="mini-07-card">
                <span style="font-size:10px;color:#6B7280;">活跃团队</span>
                <strong style="font-size:20px;">12.4k</strong>
                <span style="font-size:10px;color:#0F9D58;font-weight:700;">+21.4%</span>
              </div>
            </div>
          </div>`;
      case '08-soft-clay':
      case 'c2-bencho-kit':
        return `
          <div class="preview-tile art-08" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">${style.id === 'c2-bencho-kit' ? '灵动微交互实验室' : '微交互画布'}</span><span style="color:#666670;">⌘K · 28px</span></div>
            <div class="mini-08-well">
              <div class="mini-08-huddle"><span>● 语音协作频道</span><span style="background:#10B981;padding:1px 7px;border-radius:99px;font-weight:700;">加入</span></div>
              <div style="flex:1;background:#FFFFFF;border-radius:11px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:15px;">99.2%</strong>
                <span style="width:32px;height:18px;border-radius:99px;background:#111113;padding:2px;display:flex;justify-content:flex-end;"><i style="width:14px;height:14px;border-radius:50%;background:#FFF;display:block;"></i></span>
              </div>
            </div>
          </div>`;
      case 'c5-quotaview-kit':
        return `
          <div class="preview-tile art-c5" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">原生暗黑监控</span><span style="color:#9AA0AE;">8 项配额微件</span></div>
            <div style="margin-top:8px;flex:1;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;">
              <div style="display:flex;justify-content:space-between;align-items:baseline;">
                <strong style="font-family:var(--font-mono);font-size:22px;">97%</strong>
                <span style="font-size:10px;color:#9AA0AE;">Pro 5x 配额</span>
              </div>
              <div style="height:6px;border-radius:99px;background:rgba(255,255,255,0.12);overflow:hidden;"><span style="display:block;width:95%;height:100%;background:#22E556;"></span></div>
              <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px;color:#CBD5E1;"><span>16.9M / 日</span><span>$1,301</span></div>
            </div>
          </div>`;
      case '09-botanical-sage':
        return `
          <div class="preview-tile art-09" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">焦糖暖杏</span><span style="color:#6B5E55;">28−12=16</span></div>
            <div class="mini-09-grid">
              <div class="mini-09-card"><div class="mini-09-in"><span style="font-size:10px;color:#C96432;font-weight:600;">灵感卡片</span><strong style="font-family:var(--font-mono);font-size:20px;">164</strong></div></div>
              <div class="mini-09-card"><div class="mini-09-in pine"><span style="font-size:10px;opacity:0.75;">深度创作</span><strong style="font-family:var(--font-mono);font-size:20px;">52.4h</strong></div></div>
            </div>
          </div>`;
      case '10-aurora-prism':
        return `
          <div class="preview-tile art-10" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">黑金香槟</span><span style="color:#B3A89A;">28−12=16</span></div>
            <div class="mini-10-grid">
              <div class="mini-10-card"><div class="mini-10-in"><span style="font-size:10px;color:#B3A89A;">推理请求</span><strong style="font-family:var(--font-mono);font-size:19px;">42.1k</strong></div></div>
              <div class="mini-10-card"><div class="mini-10-in lav"><span style="font-size:10px;color:#B3A89A;">吞吐速度</span><strong style="font-family:var(--font-mono);font-size:19px;color:#E5B869;">154t/s</strong></div></div>
            </div>
          </div>`;
      case '11-tactile-top-nav':
        return `
          <div class="preview-tile art-tactile" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">顶部通栏导航</span><span style="opacity:0.65;">100% 满宽</span></div>
            <div style="display:flex;flex-direction:column;flex:1;margin-top:8px;">
              <div class="mini-nav-bar"><span class="m-dot"></span><span class="m-pills"><i class="on"></i><i></i><i></i></span><span style="width:18px;height:8px;border-radius:99px;background:#ECEAE2;"></span></div>
              <div class="mini-t-cards"><div class="mini-t-shell"><span></span></div><div class="mini-t-shell dark"><span></span></div><div class="mini-t-shell sage"><span></span></div></div>
            </div>
          </div>`;
      case '12-tactile-left-sidebar':
        return `
          <div class="preview-tile art-tactile" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">左侧悬浮导航</span><span style="opacity:0.65;">248px 可折叠</span></div>
            <div class="mini-side-wrap">
              <div class="mini-rail-card"><i class="on"></i><i></i><i></i><i class="dark"></i></div>
              <div class="mini-t-cards" style="margin-top:0;grid-template-columns:1fr 1fr;"><div class="mini-t-shell"><span></span></div><div class="mini-t-shell dark"><span></span></div><div class="mini-t-shell sage"><span></span></div><div class="mini-t-shell lav"><span></span></div></div>
            </div>
          </div>`;
      case '13-tactile-right-sidebar':
        return `
          <div class="preview-tile art-tactile" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">右侧悬浮导航</span><span style="opacity:0.65;">276px + 摘要</span></div>
            <div class="mini-side-wrap right">
              <div class="mini-t-cards" style="margin-top:0;grid-template-columns:1fr 1fr;"><div class="mini-t-shell"><span></span></div><div class="mini-t-shell dark"><span></span></div><div class="mini-t-shell sage"><span></span></div><div class="mini-t-shell lav"><span></span></div></div>
              <div class="mini-rail-card"><i class="on"></i><i></i><i></i><i class="dark"></i></div>
            </div>
          </div>`;
      case '14-tactile-top-80':
        return `
          <div class="preview-tile art-tactile" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">80% 悬浮顶栏</span><span style="opacity:0.65;">双侧 10% 留白</span></div>
            <div style="display:flex;flex-direction:column;flex:1;margin-top:8px;">
              <div class="mini-nav-bar" style="width:80%;margin:0 auto;"><span class="m-dot"></span><span class="m-pills"><i class="on"></i><i></i><i></i></span><span style="width:14px;height:8px;border-radius:99px;background:#111111;"></span></div>
              <div class="mini-t-cards" style="width:80%;margin:8px auto 0;grid-template-columns:1.3fr 0.9fr;"><div class="mini-t-shell dark"><span></span></div><div class="mini-t-shell"><span></span></div></div>
            </div>
          </div>`;
      case '15-tactile-top-hover-expand':
        return `
          <div class="preview-tile art-tactile" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">悬停展开顶栏</span><span style="opacity:0.65;">缩略 → 全展开</span></div>
            <div style="display:flex;flex-direction:column;flex:1;justify-content:space-between;">
              <div class="mini-island-row"><span class="mini-island-sm"><i></i><em></em><span style="font-size:9px;color:#62605A;">缩略</span></span><span style="font-size:11px;color:#2B6CE4;font-weight:700;">→</span><span class="mini-island-lg"><i class="on"></i><i></i><i></i><i></i></span></div>
              <div class="mini-t-cards"><div class="mini-t-shell"><span></span></div><div class="mini-t-shell dark"><span></span></div><div class="mini-t-shell lav"><span></span></div></div>
            </div>
          </div>`;
      case '16-nintendo-eshop':
        return `
          <div class="preview-tile art-16" data-open="${style.id}">
            <div class="mini-16-shell">
              <div class="mini-16-rail"><i class="on"></i><i></i><i></i><i></i></div>
              <div class="mini-16-main">
                <div class="preview-badge"><span class="badge-chip" style="background:#FF6B00;color:#FFF;">掌机商店磁贴</span><span style="color:#00A3C4;font-weight:700;">含看板</span></div>
                <div class="mini-16-tiles">
                  <div class="mini-16-tile focus"><span style="background:linear-gradient(135deg,#FF3E4D,#FF6B00);"></span><small style="font-size:10px;font-weight:800;">¥198</small></div>
                  <div class="mini-16-tile"><span style="background:linear-gradient(135deg,#0066FF,#00C3E3);"></span><small style="font-size:10px;font-weight:800;">¥248</small></div>
                </div>
              </div>
            </div>
          </div>`;
      case '17-arknights-tactical':
        return `
          <div class="preview-tile art-17" data-open="${style.id}">
            <div class="mini-17-shell">
              <div class="mini-17-left"><div class="mini-17-cyan"></div><div class="preview-badge"><span class="badge-chip" style="background:#0A0B0D;color:#22BBFF;border-radius:2px;">战术极简机能</span></div><div style="position:relative;z-index:2;font-weight:900;font-size:20px;">TACTICAL UI</div></div>
              <div class="mini-17-rail"><i></i><i class="olive"></i><i class="blue"></i><i></i></div>
            </div>
          </div>`;
      case '18-endfield-industrial':
        return `
          <div class="preview-tile art-18" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">工业拓荒协议</span><span style="color:#F7E600;">#F7E600</span></div>
            <div class="mini-18-body">
              <div class="mini-18-card"><span style="font-size:10px;color:#A0A4AC;">PROTOCOL</span><strong style="font-size:15px;">45° 切角 + 看板</strong></div>
              <div class="mini-18-card" style="justify-content:center;align-items:center;"><strong style="font-family:var(--font-mono);font-size:28px;color:#F7E600;">84%</strong></div>
            </div>
          </div>`;
      case '19-lam-pop-gallery':
        return `
          <div class="preview-tile art-19" data-open="${style.id}">
            <div class="mini-19-shell">
              <div class="mini-19-ribbon"><span>WORKS</span><em>⚡POP⚡</em></div>
              <div class="mini-19-stage">
                <div class="mini-19-ticker">LIVE // 4-AXIS KINETIC MARQUEE ⚡</div>
                <div style="padding:8px 10px;display:grid;gap:6px;">
                  <div class="preview-badge"><span class="badge-chip" style="background:#0E0E10;color:#24E5E5;">四轨跑马灯画廊</span><span style="font-weight:800;">含看板</span></div>
                  <div class="mini-19-box"><div style="width:44px;height:44px;border-radius:50%;background:#FFC629;border:3px solid #24E5E5;"></div></div>
                </div>
                <div class="mini-19-ticker bot">NO.01 MARS // NO.02 CYBER // NO.03 ACID</div>
              </div>
            </div>
          </div>`;
      case '21-tactile-80-70-ncards':
        return `
          <div class="preview-tile art-21" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">80% 顶栏 / 70% N卡</span><span style="color:#2B6CE4;font-weight:700;">严格等高</span></div>
            <div style="display:flex;flex-direction:column;flex:1;margin-top:8px;">
              <div class="mini-nav-bar" style="width:82%;margin:0 auto;"><span class="m-dot"></span><span class="m-pills"><i class="on"></i><i></i><i></i></span><span style="font-size:9px;font-weight:700;color:#2B6CE4;">80%</span></div>
              <div class="mini-t-cards" style="width:70%;margin:8px auto 0;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;">
                <div class="mini-t-shell"><span></span></div><div class="mini-t-shell dark"><span></span></div><div class="mini-t-shell sage"><span></span></div>
                <div class="mini-t-shell lav"><span></span></div><div class="mini-t-shell"><span></span></div><div class="mini-t-shell dark"><span></span></div>
              </div>
            </div>
          </div>`;
      case '22-style-encyclopedia-40':
        return `
          <div class="preview-tile art-22" data-open="${style.id}">
            <div class="preview-badge"><span class="badge-chip">82 种风格百科</span><span style="color:#94A3B8;">含原创旗舰流派</span></div>
            <div style="margin-top:8px;flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
              <span style="border-radius:8px;background:#FAFAFA;border:2px solid #E5391B;"></span>
              <span style="border-radius:8px;background:#FFEA31;border:2px solid #111;"></span>
              <span style="border-radius:8px;background:linear-gradient(135deg,#090717,#FF2A85);"></span>
              <span style="border-radius:8px;background:linear-gradient(135deg,#0B0A09,#D6AE68);"></span>
            </div>
            <div style="font-size:11px;color:#CBD5E1;margin-top:6px;">瑞士 / 新粗野 / Y2K / 赛博 / 侘寂 / 黑金…</div>
          </div>`;
      default:
        return `
          <div class="preview-tile art-20" data-open="${style.id}">
            <div class="mini-20-top"><span></span><em></em></div>
            <div class="mini-20-body">
              <div class="mini-20-poster">
                <span class="mini-20-sticker">立即体验</span>
                <span style="font-family:var(--font-mono);font-size:10px;color:#D8FA00;">街潮磁带波普</span>
                <strong style="font-size:16px;line-height:1.2;">纯黑顶栏 × 酸柠黄波普</strong>
              </div>
            </div>
          </div>`;
    }
  }

  function getTargetLabel(target) {
    if (target === 'tokens') return '复制设计变量';
    return '复制提示词';
  }

  function renderLabRibbon() {
    const show = state.section === 'components' && state.compLib === 'all' && !state.query.trim();
    labRibbonWrap.hidden = !show;
    if (!show) return;
    labRibbon.innerHTML = LIBS.map((lab, idx) => `
      <button type="button" class="lab-chip-card" data-open-lab="${lab.id}">
        <div class="lab-chip-top">
          <span class="lab-chip-tag">实验室 0${idx + 1}</span>
          <span style="font-size:12px;color:var(--ink-3);">打开 ↗</span>
        </div>
        <strong>${lab.name}</strong>
        <small>${lab.code} · 实时交互预览</small>
      </button>
    `).join('');
  }

  function renderDashboardBlocks() {
    const show = state.section === 'dashboard' && state.dbCat !== 'masters-only';
    dbBlocksSection.hidden = !show;
    if (!show) return;

    const q = state.query.trim().toLowerCase();
    const groups = DB_BLOCKS
      .filter(g => state.dbCat === 'blocks-all' || state.dbCat === 'all' || g.id === state.dbCat)
      .map(g => ({
        ...g,
        items: g.items.filter(it => !q || (it.name + ' ' + it.tag + ' ' + it.desc + ' ' + g.name).toLowerCase().includes(q))
      }))
      .filter(g => g.items.length > 0);

    if (!groups.length) {
      dbGroups.innerHTML = `<div class="empty-note">没有找到匹配「${state.query}」的看板积木，换个关键词试试。</div>`;
      return;
    }

    dbGroups.innerHTML = groups.map((g, idx) => {
      const flushCls = g.items.length > 2 && g.items.length % 3 === 2 ? ' is-flush-2' : '';
      return `
        <div class="studio-chapter">
          <div class="studio-chapter-head">
            <span class="chapter-idx">0${idx + 1}</span>
            <h3>${g.name}</h3>
            <p>${g.subtitle}</p>
            <i></i>
            <em>${g.items.length} 项</em>
          </div>
          <div class="comp-items-grid${flushCls}">
            ${g.items.map(it => `
              <article class="comp-item-tile">
                ${renderDashboardBlockPreview(it)}
                <div>
                  <div class="comp-item-top">
                    <div class="comp-item-name">${it.name}</div>
                    <span class="comp-item-var">${it.tag}</span>
                  </div>
                  <p class="comp-item-desc" style="margin-top:5px;">${escHtml(it.desc)}</p>
                </div>
                <div class="comp-item-foot">
                  <button type="button" class="comp-copy-btn" data-db-copy="${g.id}|${it.id}">复制提示词</button>
                  <button type="button" class="comp-ext-btn" data-open-kit="23-flagship-dashboard-suite">实景预览</button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderDy40Section() {
    const show = state.section === 'styles40';
    dy40Section.hidden = !show;
    if (!show) return;

    const volumes = window.STYLE_VOLUMES || [...new Set(DY40.map(x => x.group))].map(g => ({
      id: g, short: g.replace(/^\d+\s*·\s*/, ''), desc: '', accent: '#2B6CE4'
    }));

    dy40GroupPills.innerHTML = `
      <button type="button" class="cat-btn ${state.dy40Group === 'all' ? 'active' : ''}" data-dyg="all">全部分册 (${DY40.length})</button>
      ${volumes.map(v => {
        const cnt = DY40.filter(x => x.group === v.id).length;
        return `<button type="button" class="cat-btn ${state.dy40Group === v.id ? 'active' : ''}" data-dyg="${v.id}">${v.short} (${cnt})</button>`;
      }).join('')}
    `;

    const q = state.query.trim().toLowerCase();
    const visibleVols = volumes
      .filter(v => state.dy40Group === 'all' || v.id === state.dy40Group)
      .map((v, vIdx) => ({
        vol: v,
        num: String(volumes.findIndex(x => x.id === v.id) + 1).padStart(2, '0'),
        items: DY40.filter(s => {
          if (s.group !== v.id) return false;
          if (q && !(s.zh + ' ' + s.en + ' ' + s.summary + ' ' + s.keywords.join(' ') + ' ' + s.group).toLowerCase().includes(q)) return false;
          return true;
        })
      }))
      .filter(g => g.items.length > 0);

    const btnText = getTargetLabel(state.target);

    if (!visibleVols.length) {
      dy40Grid.innerHTML = `<div class="empty-note">没有找到匹配「${state.query}」的风格，换个关键词试试。</div>`;
      return;
    }

    dy40Grid.innerHTML = visibleVols.map(({ vol, num, items }) => {
      const flushCls = items.length > 2 && items.length % 3 === 2 ? ' is-flush-2' : '';
      return `
        <div class="studio-chapter">
          <div class="studio-chapter-head">
            <span class="chapter-idx">${num}</span>
            <h3>${vol.short}</h3>
            ${vol.desc ? `<p>${vol.desc}</p>` : ''}
            <i></i>
            <em>${items.length} 种</em>
          </div>
          <div class="dy40-grid${flushCls}">
            ${items.map(s => `
              <article class="dy40-card">
                <div class="dy40-thumb" data-open-dy40="${s.slug}">
                  <div class="dy40-stage" style="background:${s.vars['--s-bg']};color:${s.vars['--s-ink']};font-family:${s.vars['--s-font'] || 'inherit'};">
                    <div class="dy40-spec-top">
                      <span>${s.en}</span>
                      <span>${s.keywords[0] || s.zh}</span>
                    </div>
                    <strong>${s.headline}</strong>
                    <div class="dy40-mini-row">
                      <span class="dy40-mini-btn" style="background:${s.vars['--s-accent']};color:${s.vars['--s-accent-ink']};border-radius:${s.vars['--s-btn-r'] || '99px'};">${s.cta}</span>
                      <div style="display:flex;gap:4px;">${s.swatches.map(c => `<i style="width:11px;height:11px;border-radius:50%;background:${c};border:1px solid rgba(128,128,128,0.35);display:block;"></i>`).join('')}</div>
                    </div>
                  </div>
                </div>
                <div class="oil-meta">
                  <h3 style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span>${s.zh}</span>
                    ${s.masterRel ? '<span class="dy40-solo-pill">独立母版</span>' : `<small style="font-weight:500;color:var(--ink-3);font-size:11.5px;">${s.keywords[0] || ''}</small>`}
                  </h3>
                  <p>${s.summary}</p>
                </div>
                <div class="oil-actions">
                  <button type="button" class="btn-copy-main" data-copy-dy40="${s.slug}"><span>${btnText}</span></button>
                  <button type="button" class="btn-inspect" data-open-dy40="${s.slug}">实景预览</button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderCompExplorer() {
    const showComp = state.section === 'components';
    compExplorer.hidden = !showComp;
    renderLabRibbon();
    if (!showComp) return;

    const activeLibs = state.compLib === 'all'
      ? COMP_CATALOG
      : COMP_CATALOG.filter(l => l.libId === state.compLib);

    const allCats = [];
    activeLibs.forEach(lib => {
      lib.categories.forEach(cat => allCats.push({ lib, cat }));
    });
    if (state.compCat !== 'all' && !allCats.some(x => x.cat.id === state.compCat)) {
      state.compCat = 'all';
    }

    if (state.compLib === 'all') {
      compCatPills.hidden = true;
      compCatPills.innerHTML = '';
    } else {
      compCatPills.hidden = false;
      compCatPills.innerHTML = `
        <button type="button" class="cat-btn ${state.compCat === 'all' ? 'active' : ''}" data-compcat="all">全部分组 (${allCats.length})</button>
        ${allCats.map(({ cat }) => `
          <button type="button" class="cat-btn ${state.compCat === cat.id ? 'active' : ''}" data-compcat="${cat.id}">${cat.name}</button>
        `).join('')}
      `;
    }

    const q = state.query.trim().toLowerCase();
    const visibleGroups = allCats
      .filter(({ cat }) => state.compCat === 'all' || cat.id === state.compCat)
      .map(({ lib, cat }) => {
        const items = cat.items.filter(it => {
          if (!q) return true;
          return (it.name + ' ' + it.zh + ' ' + it.desc + ' ' + it.variants + ' ' + cat.name + ' ' + lib.libName).toLowerCase().includes(q);
        });
        return { lib, cat, items };
      })
      .filter(g => g.items.length > 0);

    if (!visibleGroups.length) {
      compGroups.innerHTML = `<div class="empty-note">没有找到匹配「${state.query}」的元件，换个关键词试试。</div>`;
      return;
    }

    compGroups.innerHTML = visibleGroups.map(({ lib, cat, items }, idx) => {
      const flushCls = items.length > 2 && items.length % 3 === 2 ? ' is-flush-2' : '';
      return `
        <div class="studio-chapter">
          <div class="studio-chapter-head">
            <span class="chapter-idx">${String(idx + 1).padStart(2, '0')}</span>
            <h3>${cat.name.replace(/\s*\(\d+\)\s*$/, '')}</h3>
            <p>${lib.libName}</p>
            <i></i>
            <em>${items.length} 项</em>
          </div>
          <div class="comp-items-grid${flushCls}">
            ${items.map(it => `
              <article class="comp-item-tile">
                ${renderCompPreview(lib, cat, it)}
                <div>
                  <div class="comp-item-top">
                    <div>
                      <div class="comp-item-name">${it.zh}</div>
                      <div class="comp-item-zh">${it.name}</div>
                    </div>
                    <span class="comp-item-var">${it.variants}</span>
                  </div>
                  <p class="comp-item-desc" style="margin-top:5px;">${escHtml(it.desc)}</p>
                </div>
                <div class="comp-item-foot">
                  <button type="button" class="comp-copy-btn" data-comp-copy="${lib.libId}|${cat.id}|${it.name}">复制提示词</button>
                  <button type="button" class="comp-ext-btn" data-open-kit="${it.kitId || cat.kitId || 'c3-heroui-pro'}">实景预览</button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function syncNavAndPillars() {
    document.querySelectorAll('#sectionNav button').forEach(b => {
      const on = b.dataset.section === state.section;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    if (globalSearchInput) {
      const placeholders = {
        masters: `搜索 ${STYLES.length + (SHOW_SHOWCASES ? SHOWCASES.length : 0)} 套视觉母版，如：蓝白液态玻璃 / 官网 / 看板 / App / 暗黑…`,
        dashboard: `搜索 ${DASHBOARD_MASTER_IDS.length} 套看板母版与 ${totalDbBlockCount} 项积木，如：蓝白 / 液态玻璃 / 表格…`,
        components: `搜索 ${totalCompCount} 项组件与光影动效，如：液态玻璃 / 边框流光 / 语音 / 开关…`,
        styles40: `搜索 ${DY40.length} 种视觉风格，如：蓝白液态玻璃 / 瑞士 / 赛博 / 暖纸…`,
        palettes: `搜索 ${PALETTES.length} 套配色方案，如：蓝白 / 莫兰迪 / 日系 / 暗夜 / #0A6CFF…`,
        ecosystem: `搜索 ${totalEcoCount} 项生态资源，如：0xCodila / Dinggao / Dribbble / Neat Icons / DESIGN.md…`
      };
      globalSearchInput.placeholder = placeholders[state.section] || placeholders.masters;
    }
    const footerSummary = document.getElementById('footerCountSummary');
    if (footerSummary) {
      footerSummary.textContent = `${STYLES.length + (SHOW_SHOWCASES ? SHOWCASES.length : 0)} 套母版 · ${totalCompCount} 项组件 · ${DY40.length} 种风格 · ${PALETTES.length} 套配色 · ${totalEcoCount} 项生态资源`;
    }
  }

  function renderShowcaseSection(curatedMatchedCount = 0) {
    const isAllMode = state.section === 'masters' && state.category === 'all';
    const isShowcaseOnly = state.section === 'masters' && state.category === 'showcase-all';
    const show = SHOW_SHOWCASES && (isAllMode || isShowcaseOnly);
    showcaseCatPills.hidden = !isShowcaseOnly;
    if (!show) {
      showcaseSection.hidden = true;
      if (showcaseChapterHead) showcaseChapterHead.hidden = true;
      return;
    }

    document.querySelectorAll('#showcaseCatPills .cat-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.scat === state.showcaseCat);
    });

    const q = state.query.trim().toLowerCase();
    const list = SHOWCASES.filter(w => {
      if (isShowcaseOnly && state.showcaseCat !== 'all' && w.oilCat !== state.showcaseCat) return false;
      if (q && !(w.name + ' ' + w.desc + ' ' + w.slug + ' ' + w.oilCatLabel).toLowerCase().includes(q)) return false;
      return true;
    });

    if (isAllMode && !list.length && curatedMatchedCount > 0) {
      showcaseSection.hidden = true;
      if (showcaseChapterHead) showcaseChapterHead.hidden = true;
      return;
    }

    showcaseSection.hidden = false;
    if (showcaseChapterHead) showcaseChapterHead.hidden = !isAllMode;
    if (showcaseChapterCount) showcaseChapterCount.textContent = `${list.length} 套`;

    const btnText = getTargetLabel(state.target);

    if (!list.length) {
      showcaseGrid.classList.remove('is-flush-2');
      showcaseGrid.innerHTML = `<div class="empty-note" style="grid-column:1/-1;">没有找到匹配「${state.query}」的实景母版，换个关键词试试。</div>`;
      return;
    }

    showcaseGrid.classList.toggle('is-flush-2', list.length > 2 && list.length % 3 === 2);
    showcaseGrid.innerHTML = list.map(w => `
      <article class="oil-card" data-showcase-id="${w.id}">
        <div class="oil-thumb" data-open-showcase="${w.id}">
          <img src="${w.coverUrl}" alt="${w.name} · ${w.desc}" loading="lazy" decoding="async">
          <div class="oil-thumb-badges" style="justify-content:flex-end;">
            <span class="oil-badge cat">${w.oilCatLabel}</span>
          </div>
        </div>
        <div class="oil-meta">
          <h3>${w.desc}</h3>
          <p style="font-family:var(--font-mono);font-size:11.5px;color:var(--ink-3);">${w.oilCatLabel} · 完整整页交互</p>
        </div>
        <div class="oil-actions">
          <button type="button" class="btn-copy-main" data-copy-showcase="${w.id}"><span>${btnText}</span></button>
          <button type="button" class="btn-inspect" data-open-showcase="${w.id}">实景预览</button>
        </div>
      </article>
    `).join('');
  }

  function matchStyleQuery(item, q) {
    if (!q) return true;
    const hay = [
      item.id, item.name, item.enName || '', item.code || '', item.categoryLabel || '',
      item.summary || '', ...(item.bestFor || [])
    ].join(' ').toLowerCase();
    return hay.includes(q);
  }

  function renderGallery() {
    syncNavAndPillars();

    const isMasters = state.section === 'masters';
    const isDashboard = state.section === 'dashboard';
    const isLibs = state.section === 'components';
    const isStyles40 = state.section === 'styles40';
    const isPalettes = state.section === 'palettes';
    const isEcosystem = state.section === 'ecosystem';
    const isShowcaseOnly = isMasters && state.category === 'showcase-all';
    const isDbBlocksOnly = isDashboard && state.dbCat !== 'masters-only';

    masterFilterRow.hidden = !isMasters;
    dbFilterRow.hidden = !isDashboard;
    compFilterRow.hidden = !isLibs;
    stylesFilterRow.hidden = !isStyles40;
    if (palFilterRow) palFilterRow.hidden = !isPalettes;
    if (ecoFilterRow) ecoFilterRow.hidden = !isEcosystem;

    const q = state.query.trim().toLowerCase();
    let items = [];
    if (isDashboard && !isDbBlocksOnly) {
      items = DASHBOARD_MASTER_IDS
        .map(id => STYLES.find(s => s.id === id))
        .filter(Boolean)
        .filter(s => matchStyleQuery(s, q));
    } else if (isMasters && !isShowcaseOnly) {
      items = STYLES.filter(s => {
        if (state.category === 'all' || state.category === 'curated') return true;
        if (state.category === 'blue-white') return Boolean(s.isBlueWhite);
        if (state.category === 'gemini-original') return s.category === 'gemini-original' || Boolean(s.isGeminiOriginal);
        if (state.category === 'tactile-layout') return s.category === 'tactile-layout' || s.id === '01-editorial-tactile';
        if (state.category === 'dashboard') return DASHBOARD_MASTER_IDS.includes(s.id) || s.category === 'dashboard';
        if (state.category === 'dark') return s.category === 'dark' || Boolean(s.isDark);
        return s.category === state.category;
      }).filter(s => matchStyleQuery(s, q));
    }

    const isAllWithQueryAndNoCurated = isMasters && state.category === 'all' && Boolean(q) && !items.length;
    const hideGallery = isStyles40 || isPalettes || isEcosystem || isLibs || isShowcaseOnly || isDbBlocksOnly || isAllWithQueryAndNoCurated;
    gallery.hidden = hideGallery;
    gallery.classList.remove('is-libs');

    const btnText = getTargetLabel(state.target);

    if (!hideGallery) {
      if (!items.length) {
        gallery.classList.remove('is-flush-2');
        gallery.innerHTML = `<div class="empty-note" style="grid-column:1/-1;">没有找到匹配「${state.query}」的母版，换个关键词试试。</div>`;
      } else {
        gallery.classList.toggle('is-flush-2', items.length > 2 && items.length % 3 === 2);
        gallery.innerHTML = items.map(item => `
          <article class="style-card" data-id="${item.id}">
            ${renderMiniArt(item)}
            <div class="card-body">
              <div class="card-title-row">
                <h2>${item.name}</h2>
                ${item.hasSuite
                  ? '<span class="suite-pill-badge">完整套件</span>'
                  : `<span class="card-cat">${item.categoryLabel || item.code}</span>`}
              </div>
              <p class="card-summary">${escHtml(item.summary)}</p>
              <div class="card-meta-strip">
                <div class="swatch-row">
                  ${item.swatches.map(sw => `
                    <button type="button" class="swatch-dot" style="background:${sw.value}" title="点击复制 ${sw.label} (${sw.value})" data-swatch="${sw.value}" data-swatch-label="${sw.label}" aria-label="复制 ${sw.label} ${sw.value}"></button>
                  `).join('')}
                </div>
                ${item.bestFor && item.bestFor[0] ? `<span class="card-tag-inline">${item.bestFor[0]}</span>` : ''}
              </div>
            </div>
            <div class="card-actions">
              <button type="button" class="btn-copy-main" data-copy-style="${item.id}">
                <svg class="icon" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                <span>${btnText}</span>
              </button>
              <button type="button" class="btn-inspect" data-open="${item.id}">实景预览</button>
            </div>
          </article>
        `).join('');
      }
    }

    renderShowcaseSection(items.length);
    renderDashboardBlocks();
    renderCompExplorer();
    renderDy40Section();
    renderPalettesSection();
    renderEcoSection();
  }

  function renderEcoSection() {
    if (!ecoSection || !ecoGroups) return;
    const show = state.section === 'ecosystem';
    ecoSection.hidden = !show;
    if (!show) return;

    if (ecoGroupPills) {
      ecoGroupPills.innerHTML = `
        <button type="button" class="cat-btn ${state.ecoGroup === 'all' ? 'active' : ''}" data-ecog="all">全部资源 (${totalEcoCount})</button>
        ${ECO_GROUPS.map(g => `
          <button type="button" class="cat-btn ${state.ecoGroup === g.id ? 'active' : ''}" data-ecog="${g.id}">${g.short} (${g.items.length})</button>
        `).join('')}
      `;
    }

    const q = state.query.trim().toLowerCase();
    const visibleGroups = ECO_GROUPS
      .filter(g => state.ecoGroup === 'all' || g.id === state.ecoGroup)
      .map(g => ({
        ...g,
        items: g.items.filter(it => {
          if (!q) return true;
          return `${it.code} ${it.badge} ${it.name} ${it.sub} ${it.desc} ${it.url || ''} ${g.name}`.toLowerCase().includes(q);
        })
      }))
      .filter(g => g.items.length > 0);

    if (!visibleGroups.length) {
      ecoGroups.innerHTML = `<div class="empty-note">没有找到匹配「${state.query}」的生态资源，换个关键词试试。</div>`;
      return;
    }

    ecoGroups.innerHTML = visibleGroups.map(g => {
      const flushCls = g.items.length > 2 && g.items.length % 3 === 2 ? ' is-flush-2' : '';
      return `
        <div class="studio-chapter">
          <div class="studio-chapter-head">
            <span class="chapter-idx">${g.num}</span>
            <h3>${g.name}</h3>
            <p>${g.subtitle}</p>
            <i></i>
            ${g.groupActionLabel ? `<button type="button" class="eco-chapter-btn" data-eco-group-act="${g.groupActionType}">${g.groupActionLabel}</button>` : ''}
            ${g.groupPreviewId ? `<button type="button" class="eco-chapter-btn ghost" data-open-kit="${g.groupPreviewId}">3D 展台预览</button>` : ''}
            <em>${g.items.length} 项</em>
          </div>
          <div class="eco-items-grid${flushCls}">
            ${g.items.map(it => `
              <article class="eco-card">
                <div class="eco-card-top">
                  <span class="eco-code">${it.code}</span>
                  <span class="comp-item-var">${it.badge}</span>
                </div>
                <div class="eco-card-body">
                  <h4>${escHtml(it.name)}</h4>
                  <div class="eco-sub">${escHtml(it.sub)}</div>
                  <p>${escHtml(it.desc)}</p>
                </div>
                <div class="eco-card-foot">
                  <button type="button" class="comp-copy-btn" data-eco-copy="${g.id}|${it.id}">复制指令</button>
                  ${it.previewId
                    ? `<button type="button" class="comp-ext-btn" data-open-kit="${it.previewId}">实景预览</button>`
                    : it.previewRel
                      ? `<button type="button" class="comp-ext-btn" data-open-eco="${g.id}|${it.id}">实景预览</button>`
                      : ''}
                  ${it.url
                    ? `<a class="comp-ext-btn eco-link-btn" href="${it.url}" target="_blank" rel="noopener">官网 ↗</a>`
                    : ''}
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderPalettesSection() {
    if (!palSection || !palGrid) return;
    const show = state.section === 'palettes';
    palSection.hidden = !show;
    if (!show) return;

    const q = state.query.trim().toLowerCase();
    const matched = PALETTES.filter(p => {
      if (state.palCat === 'featured' && !p.featured) return false;
      else if (state.palCat !== 'all' && state.palCat !== 'featured' && p.cat !== state.palCat) return false;
      if (q) {
        const hay = `${p.name} ${p.en} ${p.tag} ${p.colors.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!matched.length) {
      palGrid.classList.remove('is-flush-2');
      palGrid.innerHTML = `<div class="empty-note" style="grid-column:1/-1;">没有找到匹配「${state.query}」的配色方案，换个色系或关键词试试。</div>`;
      if (palLoadMore) palLoadMore.hidden = true;
      return;
    }

    const limit = q ? matched.length : state.palLimit;
    const shown = matched.slice(0, limit);
    const btnText = getTargetLabel(state.target);

    palGrid.classList.toggle('is-flush-2', shown.length > 2 && shown.length % 3 === 2);
    palGrid.innerHTML = shown.map(p => `
      <article class="pal-card" data-pal-id="${p.id}">
        <div class="pal-stripes">
          ${p.colors.map(hex => `<button type="button" class="pal-stripe" style="background:${hex}" data-copy-hex="${hex}" title="点击复制 ${hex}" aria-label="复制色值 ${hex}"><span>${hex}</span></button>`).join('')}
        </div>
        <div class="pal-meta">
          <div class="pal-meta-top">
            <h3>${p.name}</h3>
            <span class="pal-tag">${p.tag}</span>
          </div>
          <div class="pal-hexes">${p.colors.join(' · ')}</div>
        </div>
        <div class="pal-actions">
          <button type="button" class="btn-copy-main" data-copy-pal="${p.id}"><span>${btnText}</span></button>
          <button type="button" class="btn-inspect" data-open-pal="${p.id}">实景预览</button>
        </div>
      </article>
    `).join('');

    const remaining = matched.length - shown.length;
    if (palLoadMore) {
      palLoadMore.hidden = remaining <= 0;
      if (remaining > 0) {
        if (palMoreBtn) palMoreBtn.textContent = `加载更多（剩余 ${remaining} 套）`;
        if (palAllBtn) palAllBtn.textContent = `展开全部 ${matched.length} 套`;
      }
    }
  }

  function switchSection(sec, scrollTop = false) {
    state.section = sec;
    state.query = '';
    if (globalSearchInput) globalSearchInput.value = '';
    renderGallery();
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Event delegations
  labRibbon.addEventListener('click', e => {
    const b = e.target.closest('[data-open-lab]');
    if (b) openInspector(b.dataset.openLab);
  });

  gallery.addEventListener('click', e => {
    const sw = e.target.closest('[data-swatch]');
    if (sw) {
      e.stopPropagation();
      copyText(sw.dataset.swatch, null, `已复制色值 ${sw.dataset.swatchLabel}：${sw.dataset.swatch}`);
      return;
    }
    const copyBtn = e.target.closest('[data-copy-style]');
    if (copyBtn) {
      const s = findItem(copyBtn.dataset.copyStyle);
      if (!s) return;
      const prompt = window.buildDesignPrompt(s, {
        topic: state.topic,
        target: state.target,
        includeSuite: state.includeSuite || Boolean(s.hasSuite)
      });
      copyText(prompt, copyBtn, `已复制「${s.name}」提示词`);
      return;
    }
    const openEl = e.target.closest('[data-open]');
    if (openEl) openInspector(openEl.dataset.open);
  });

  showcaseGrid.addEventListener('click', e => {
    const copyBtn = e.target.closest('[data-copy-showcase]');
    if (copyBtn) {
      const w = findShowcase(copyBtn.dataset.copyShowcase);
      if (!w) return;
      const prompt = buildShowcasePrompt(w, {
        topic: state.topic,
        target: state.target,
        includeSuite: state.includeSuite
      });
      copyText(prompt, copyBtn, `已复制「${w.name}」复刻提示词`);
      return;
    }
    const openEl = e.target.closest('[data-open-showcase]');
    if (openEl) openShowcaseInspector(openEl.dataset.openShowcase);
  });

  dbGroups.addEventListener('click', e => {
    const kit = e.target.closest('[data-open-kit]');
    if (kit) { openInspector(kit.dataset.openKit); return; }
    const btn = e.target.closest('[data-db-copy]');
    if (!btn) return;
    const [gid, bid] = btn.dataset.dbCopy.split('|');
    const g = DB_BLOCKS.find(x => x.id === gid);
    const b = g?.items.find(x => x.id === bid);
    if (!g || !b) return;
    const prompt = window.buildDashboardBlockPrompt(g, b, { topic: state.topic, target: state.target });
    copyText(prompt, btn, `已复制看板积木「${b.name}」提示词`);
  });

  dy40Grid.addEventListener('click', e => {
    const copyBtn = e.target.closest('[data-copy-dy40]');
    if (copyBtn) {
      const s = findDy40(copyBtn.dataset.copyDy40);
      if (!s) return;
      const prompt = window.buildDouyinStylePrompt(s, {
        topic: state.topic,
        target: state.target,
        includeSuite: state.includeSuite
      });
      copyText(prompt, copyBtn, `已复制「${s.zh}」风格复刻提示词`);
      return;
    }
    const openEl = e.target.closest('[data-open-dy40]');
    if (openEl) openDy40Inspector(openEl.dataset.openDy40);
  });

  palGrid?.addEventListener('click', e => {
    const hexBtn = e.target.closest('[data-copy-hex]');
    if (hexBtn) {
      copyText(hexBtn.dataset.copyHex, null, `已复制色值 ${hexBtn.dataset.copyHex}`);
      return;
    }
    const copyBtn = e.target.closest('[data-copy-pal]');
    if (copyBtn) {
      const pal = findPalette(copyBtn.dataset.copyPal);
      if (!pal) return;
      const prompt = window.buildPalettePrompt(pal, { topic: state.topic, target: state.target, includeSuite: state.includeSuite });
      copyText(prompt, copyBtn, `已复制「${pal.name}」配色提示词`);
      return;
    }
    const openBtn = e.target.closest('[data-open-pal]');
    if (openBtn) openPaletteInspector(openBtn.dataset.openPal);
  });

  palMoreBtn?.addEventListener('click', () => {
    state.palLimit += 72;
    renderPalettesSection();
  });
  palAllBtn?.addEventListener('click', () => {
    state.palLimit = PALETTES.length;
    renderPalettesSection();
  });
  document.querySelectorAll('#palCatPills .cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.palCat = btn.dataset.pcat;
      state.palLimit = 72;
      document.querySelectorAll('#palCatPills .cat-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderPalettesSection();
    });
  });

  compGroups.addEventListener('click', e => {
    const kit = e.target.closest('[data-open-kit]');
    if (kit) { openInspector(kit.dataset.openKit); return; }
    const btn = e.target.closest('[data-comp-copy]');
    if (!btn) return;
    const [libId, catId, compName] = btn.dataset.compCopy.split('|');
    const lib = COMP_CATALOG.find(l => l.libId === libId);
    const cat = lib?.categories.find(c => c.id === catId);
    const comp = cat?.items.find(i => i.name === compName);
    if (!lib || !cat || !comp) return;
    const prompt = window.buildComponentPrompt(lib, cat, comp, {
      topic: state.topic,
      target: state.target
    });
    copyText(prompt, btn, `已复制「${comp.zh}」复刻提示词`);
  });

  ecoGroupPills?.addEventListener('click', e => {
    const b = e.target.closest('button[data-ecog]');
    if (!b) return;
    state.ecoGroup = b.dataset.ecog;
    renderEcoSection();
  });

  ecoGroups?.addEventListener('click', e => {
    const grpAct = e.target.closest('[data-eco-group-act]');
    if (grpAct) {
      if (grpAct.dataset.ecoGroupAct === 'copy-codila-all' && window.CODILA_FULL_PROMPT) {
        copyText(window.CODILA_FULL_PROMPT, grpAct, '已复制 @0xCodila 11 项组合提示词');
      } else if (grpAct.dataset.ecoGroupAct === 'copy-dinggao-spec' && window.DINGGAO_CONSTRAINTS_PROMPT) {
        copyText(window.DINGGAO_CONSTRAINTS_PROMPT, grpAct, '已复制定稿 Dinggao 5 条光学约束');
      }
      return;
    }
    const kit = e.target.closest('[data-open-kit]');
    if (kit) { openInspector(kit.dataset.openKit); return; }
    const openEco = e.target.closest('[data-open-eco]');
    if (openEco) {
      const [gid, iid] = openEco.dataset.openEco.split('|');
      openEcoInspector(gid, iid);
      return;
    }
    const copyBtn = e.target.closest('[data-eco-copy]');
    if (!copyBtn) return;
    const [gid, iid] = copyBtn.dataset.ecoCopy.split('|');
    const found = findEcoItem(gid, iid);
    if (!found) return;
    const prompt = window.buildEcosystemPrompt(found.group, found.item, { topic: state.topic });
    copyText(prompt, copyBtn, `已复制「${found.item.name}」指令`);
  });

  function getActivePageObj(item) {
    if (!item || !item.pages || !item.pages.length) return null;
    return item.pages[state.activePageIdx] || item.pages[0];
  }

  function syncModalPrompt() {
    if (!state.activeItemId) return;
    if (state.activeItemType === 'showcase') {
      const w = findShowcase(state.activeItemId);
      if (w) modalPromptPre.textContent = buildShowcasePrompt(w, { topic: state.topic, target: state.target, includeSuite: state.includeSuite });
      return;
    }
    if (state.activeItemType === 'dy40') {
      const s = findDy40(state.activeItemId);
      if (s) modalPromptPre.textContent = window.buildDouyinStylePrompt(s, { topic: state.topic, target: state.target, includeSuite: state.includeSuite });
      return;
    }
    if (state.activeItemType === 'palette') {
      const pal = findPalette(state.activeItemId);
      if (pal) modalPromptPre.textContent = window.buildPalettePrompt(pal, { topic: state.topic, target: state.target, includeSuite: state.includeSuite });
      return;
    }
    if (state.activeItemType === 'eco') {
      const found = findEcoItem(state.activeEcoGroupId, state.activeItemId);
      if (found) modalPromptPre.textContent = window.buildEcosystemPrompt(found.group, found.item, { topic: state.topic });
      return;
    }
    const item = findItem(state.activeItemId);
    if (!item) return;
    const activePage = getActivePageObj(item);
    modalPromptPre.textContent = window.buildDesignPrompt(item, {
      topic: state.topic,
      target: state.target,
      includeSuite: state.includeSuite,
      activePage
    });
  }

  function syncSuiteUI() {
    [suiteToggleBtn, modalSuiteBtn].forEach(btn => {
      btn.classList.toggle('on', state.includeSuite);
      btn.setAttribute('aria-pressed', String(state.includeSuite));
      const dot = btn.querySelector('.suite-dot');
      if (dot) dot.textContent = state.includeSuite ? '✓' : '';
    });
  }

  function syncTargetButtons() {
    document.querySelectorAll('#targetSeg .seg-btn, #modalTargetSeg .seg-btn').forEach(btn => {
      const on = btn.dataset.target === state.target;
      btn.classList.toggle('active', on);
      if (btn.hasAttribute('aria-selected')) btn.setAttribute('aria-selected', String(on));
    });
  }

  function renderSubpages(item) {
    if (!item.pages || !item.pages.length) {
      modalSubpages.hidden = true;
      modalSubpages.innerHTML = '';
      loadPreviewUrl(item.masterRel);
      return;
    }
    modalSubpages.hidden = false;
    modalSubpages.innerHTML = item.pages.map((p, idx) => `
      <button type="button" class="subpage-btn ${idx === state.activePageIdx ? 'active' : ''}" data-pidx="${idx}">${p.label}</button>
    `).join('');
    const cur = getActivePageObj(item);
    loadPreviewUrl(cur.rel);
    modalSubpages.querySelectorAll('.subpage-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activePageIdx = Number(btn.dataset.pidx);
        renderSubpages(item);
        syncModalPrompt();
      });
    });
  }

  function openInspector(itemId) {
    const item = findItem(itemId);
    if (!item) return;
    state.activeItemType = 'style';
    state.activeItemId = item.id;
    state.activePageIdx = 0;
    modalCode.textContent = item.categoryLabel || item.code;
    modalTitleText.textContent = item.name;
    modalTopicInput.value = state.topic;

    renderSubpages(item);

    modalSwatches.innerHTML = item.swatches.map(sw => `
      <button type="button" class="swatch-pill" data-val="${sw.value}" data-lbl="${sw.label}">
        <i style="background:${sw.value}"></i><span>${sw.label}</span><code>${sw.value}</code>
      </button>
    `).join('');
    modalSwatches.querySelectorAll('.swatch-pill').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.val, null, `已复制 ${btn.dataset.lbl}：${btn.dataset.val}`));
    });

    modalPhysics.innerHTML = item.physics.map(([k, v]) => `<div class="phys-box"><small>${escHtml(k)}</small><strong>${escHtml(v)}</strong></div>`).join('');

    syncTargetButtons();
    syncSuiteUI();
    syncModalPrompt();
    if (!dialog.open) dialog.showModal();
    initViewportForModal();
  }

  function openDy40Inspector(slug) {
    const s = findDy40(slug);
    if (!s) return;
    state.activeItemType = 'dy40';
    state.activeItemId = s.slug;
    modalCode.textContent = s.group.replace(/^\d+\s*·\s*/, '');
    modalTitleText.textContent = `${s.zh} · ${s.en}`;
    modalTopicInput.value = state.topic;
    modalSubpages.hidden = true;
    modalSubpages.innerHTML = '';

    const url = s.masterRel || `./masters/style-preview.html?style=${encodeURIComponent(s.slug)}`;
    loadPreviewUrl(url);

    modalSwatches.innerHTML = s.swatches.map((val, i) => `
      <button type="button" class="swatch-pill" data-val="${val}" data-lbl="色板 ${i+1}">
        <i style="background:${val}"></i><span>色板 ${i+1}</span><code>${val}</code>
      </button>
    `).join('');
    modalSwatches.querySelectorAll('.swatch-pill').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.val, null, `已复制 ${btn.dataset.val}`));
    });
    modalPhysics.innerHTML = [
      ['美学分组', s.group.replace(/^\d+\s*·\s*/, '')],
      ['核心特征', s.keywords.join(' / ')],
      ['代表圆角', s.vars['--s-card-r'] || '16px'],
      ['强调色值', s.accent]
    ].map(([k, v]) => `<div class="phys-box"><small>${k}</small><strong>${v}</strong></div>`).join('');

    syncTargetButtons();
    syncSuiteUI();
    syncModalPrompt();
    if (!dialog.open) dialog.showModal();
    initViewportForModal();
  }

  function openShowcaseInspector(id) {
    const w = findShowcase(id);
    if (!w) return;
    state.activeItemType = 'showcase';
    state.activeItemId = w.id;
    state.activePageIdx = 0;
    modalCode.textContent = w.oilCatLabel;
    modalTitleText.textContent = `${w.name} · ${w.desc}`;
    modalTopicInput.value = state.topic;
    modalSubpages.hidden = true;
    modalSubpages.innerHTML = '';

    loadPreviewUrl(w.liveUrl);

    modalSwatches.innerHTML = [
      ['暖纸画布', '#FAF8F1'],
      ['纯白内卡', '#FFFFFF'],
      ['炭黑主墨', '#242422'],
      ['松绿点缀', '#3D5A47']
    ].map(([lbl, val]) => `
      <button type="button" class="swatch-pill" data-val="${val}" data-lbl="${lbl}">
        <i style="background:${val}"></i><span>${lbl}</span><code>${val}</code>
      </button>
    `).join('');
    modalSwatches.querySelectorAll('.swatch-pill').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.val, null, `已复制 ${btn.dataset.lbl}：${btn.dataset.val}`));
    });

    modalPhysics.innerHTML = [
      ['案例名称', w.name],
      ['场景分类', w.oilCatLabel],
      ['交互形态', '完整整页在线实景'],
      ['全端适配', 'PC 1K 等比 · 平板 · 手机']
    ].map(([k, v]) => `<div class="phys-box"><small>${k}</small><strong>${v}</strong></div>`).join('');

    syncTargetButtons();
    syncSuiteUI();
    syncModalPrompt();
    if (!dialog.open) dialog.showModal();
    initViewportForModal();
  }

  function openEcoInspector(groupId, itemId) {
    const found = findEcoItem(groupId, itemId);
    if (!found || !found.item.previewRel) return;
    const { group, item } = found;
    state.activeItemType = 'eco';
    state.activeEcoGroupId = group.id;
    state.activeItemId = item.id;
    modalCode.textContent = item.badge || item.code;
    modalTitleText.textContent = item.previewTitle || item.name;
    modalTopicInput.value = state.topic;
    modalSubpages.hidden = true;
    modalSubpages.innerHTML = '';

    loadPreviewUrl(item.previewRel);

    modalSwatches.innerHTML = [
      ['纯白画布', '#FFFFFF'],
      ['晴白浅蓝', '#F0F7FF'],
      ['主焦晴蓝', '#2563EB'],
      ['深炭墨黑', '#111827']
    ].map(([lbl, val]) => `
      <button type="button" class="swatch-pill" data-val="${val}" data-lbl="${lbl}">
        <i style="background:${val}"></i><span>${lbl}</span><code>${val}</code>
      </button>
    `).join('');
    modalSwatches.querySelectorAll('.swatch-pill').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.val, null, `已复制 ${btn.dataset.lbl}：${btn.dataset.val}`));
    });

    modalPhysics.innerHTML = [
      ['资源所属', group.short],
      ['标签定位', item.badge],
      ['本地路径', item.sub],
      ['预览模式', '离线本地实时加载']
    ].map(([k, v]) => `<div class="phys-box"><small>${k}</small><strong>${v}</strong></div>`).join('');

    syncTargetButtons();
    syncSuiteUI();
    syncModalPrompt();
    if (!dialog.open) dialog.showModal();
    initViewportForModal();
  }

  function openPaletteInspector(id) {
    const pal = findPalette(id);
    if (!pal) return;
    state.activeItemType = 'palette';
    state.activeItemId = pal.id;
    modalCode.textContent = pal.tag;
    modalTitleText.textContent = `${pal.name} · ${pal.en}`;
    modalTopicInput.value = state.topic;
    modalSubpages.hidden = true;
    modalSubpages.innerHTML = '';

    const url = `./masters/palette-preview.html?id=${encodeURIComponent(pal.id)}`;
    loadPreviewUrl(url);

    modalSwatches.innerHTML = pal.colors.map((hex, i) => `
      <button type="button" class="swatch-pill" data-val="${hex}" data-lbl="色阶 ${i + 1}">
        <i style="background:${hex}"></i><span>色阶 ${i + 1}</span><code>${hex}</code>
      </button>
    `).join('');
    modalSwatches.querySelectorAll('.swatch-pill').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.val, null, `已复制色值 ${btn.dataset.val}`));
    });

    modalPhysics.innerHTML = [
      ['主画布 (60%)', pal.sem.bg],
      ['容器表面 (30%)', pal.sem.surface],
      ['核心强调 (10%)', pal.sem.accent],
      ['高对比正文', `${pal.sem.ink} (${pal.sem.isDark ? '暗底' : '浅底'})`]
    ].map(([k, v]) => `<div class="phys-box"><small>${k}</small><strong>${v}</strong></div>`).join('');

    syncTargetButtons();
    syncSuiteUI();
    syncModalPrompt();
    if (!dialog.open) dialog.showModal();
    initViewportForModal();
  }

  dialog.addEventListener('close', () => { dialog.returnValue = ''; });

  function onTopicChange(val) {
    state.topic = val;
    if (topicInput.value !== val) topicInput.value = val;
    if (modalTopicInput.value !== val) modalTopicInput.value = val;
    syncModalPrompt();
  }
  topicInput.addEventListener('input', e => onTopicChange(e.target.value));
  modalTopicInput.addEventListener('input', e => onTopicChange(e.target.value));

  function toggleSuite() {
    state.includeSuite = !state.includeSuite;
    syncSuiteUI();
    renderGallery();
    syncModalPrompt();
  }
  suiteToggleBtn.addEventListener('click', toggleSuite);
  modalSuiteBtn.addEventListener('click', toggleSuite);

  document.querySelectorAll('#sectionNav button').forEach(btn => {
    btn.addEventListener('click', () => switchSection(btn.dataset.section));
  });
  document.querySelectorAll('[data-jump-section]').forEach(btn => {
    btn.addEventListener('click', () => switchSection(btn.dataset.jumpSection, Boolean(btn.closest('footer'))));
  });
  document.getElementById('brandHomeBtn')?.addEventListener('click', e => {
    e.preventDefault();
    switchSection('masters', true);
  });

  document.querySelectorAll('#targetSeg .seg-btn, #modalTargetSeg .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.target = btn.dataset.target;
      syncTargetButtons();
      renderGallery();
      syncModalPrompt();
    });
  });

  globalSearchInput.addEventListener('input', e => {
    state.query = e.target.value;
    renderGallery();
  });

  document.querySelectorAll('#catPills .cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      document.querySelectorAll('#catPills .cat-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderGallery();
    });
  });

  document.querySelectorAll('#showcaseCatPills .cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.showcaseCat = btn.dataset.scat;
      if (state.category === 'dashboard') {
        state.category = 'showcase-all';
        document.querySelectorAll('#catPills .cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === 'showcase-all'));
        renderGallery();
      } else {
        renderShowcaseSection();
      }
    });
  });

  document.querySelectorAll('#dbCatPills .cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.dbCat = btn.dataset.dbcat;
      document.querySelectorAll('#dbCatPills .cat-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderGallery();
    });
  });

  dy40GroupPills.addEventListener('click', e => {
    const b = e.target.closest('button[data-dyg]'); if (!b) return;
    state.dy40Group = b.dataset.dyg;
    renderDy40Section();
  });

  document.querySelectorAll('#compLibTabs .cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.compLib = btn.dataset.lib;
      state.compCat = 'all';
      document.querySelectorAll('#compLibTabs .cat-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderGallery();
    });
  });
  compCatPills.addEventListener('click', e => {
    const b = e.target.closest('button[data-compcat]');
    if (!b) return;
    state.compCat = b.dataset.compcat;
    renderCompExplorer();
  });

  const VIEWPORT_SPECS = {
    desktop: { w: 1920, h: 1080, label: 'PC 1K · 1920×1080' },
    tablet:  { w: 820,  h: 1180, label: '平板 · 820×1180' },
    mobile:  { w: 390,  h: 844,  label: '手机 · 390×844' }
  };
  let userPickedViewport = false;

  function applyViewportScale() {
    if (!previewStage || !iframeFrame || !masterIframe) return;
    const spec = VIEWPORT_SPECS[state.viewport] || VIEWPORT_SPECS.desktop;
    iframeFrame.classList.toggle('mobile', state.viewport === 'mobile');
    iframeFrame.classList.toggle('tablet', state.viewport === 'tablet');

    const cs = getComputedStyle(previewStage);
    const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    const availW = Math.max(240, previewStage.clientWidth - padX);
    const availH = Math.max(240, previewStage.clientHeight - padY);

    const scale = state.viewport === 'desktop'
      ? Math.min(availW / spec.w, availH / spec.h, 1)
      : Math.min(availW / spec.w, 1);

    const frameW = Math.round(spec.w * scale);
    const frameH = state.viewport === 'desktop'
      ? Math.round(spec.h * scale)
      : availH;

    iframeFrame.style.width = `${frameW}px`;
    iframeFrame.style.height = `${frameH}px`;

    masterIframe.style.width = `${spec.w}px`;
    masterIframe.style.height = state.viewport === 'desktop'
      ? `${spec.h}px`
      : `${Math.ceil(availH / scale)}px`;
    masterIframe.style.transform = `scale(${scale})`;

    if (viewportReadout) {
      const pct = Math.round(scale * 100);
      viewportReadout.textContent = pct < 100 ? `${spec.label} · 等比 ${pct}%` : `${spec.label} · 100%`;
    }
  }

  function syncViewportButtons() {
    document.querySelectorAll('#viewportSeg .seg-btn').forEach(b => {
      const on = b.dataset.vp === state.viewport;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
  }

  function initViewportForModal() {
    if (!userPickedViewport) {
      state.viewport = window.innerWidth <= 680 ? 'mobile' : 'desktop';
    }
    syncViewportButtons();
    requestAnimationFrame(() => applyViewportScale());
  }

  if (typeof ResizeObserver !== 'undefined' && previewStage) {
    new ResizeObserver(() => {
      if (dialog.open) applyViewportScale();
    }).observe(previewStage);
  }

  if (modalExpandBtn && modalBody) {
    modalExpandBtn.addEventListener('click', () => {
      const wide = modalBody.classList.toggle('is-wide');
      modalExpandBtn.setAttribute('aria-pressed', String(wide));
      if (modalExpandLabel) modalExpandLabel.textContent = wide ? '显示参数' : '展开大图';
      requestAnimationFrame(() => applyViewportScale());
    });
  }

  document.querySelectorAll('#viewportSeg .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      userPickedViewport = true;
      state.viewport = btn.dataset.vp;
      syncViewportButtons();
      applyViewportScale();
    });
  });

  document.getElementById('modalCopyPromptBtn').addEventListener('click', (e) => {
    if (!state.activeItemId) return;
    const label = state.activeItemType === 'showcase'
      ? findShowcase(state.activeItemId)?.name
      : state.activeItemType === 'dy40'
        ? findDy40(state.activeItemId)?.zh
        : state.activeItemType === 'palette'
          ? findPalette(state.activeItemId)?.name
          : state.activeItemType === 'eco'
            ? findEcoItem(state.activeEcoGroupId, state.activeItemId)?.item?.name
            : findItem(state.activeItemId)?.name;
    copyText(modalPromptPre.textContent, e.currentTarget, `已复制「${label || '当前'}」完整提示词`);
  });

  document.getElementById('modalCopyPathBtn').addEventListener('click', (e) => {
    if (!state.activeItemId) return;
    if (state.activeItemType === 'showcase') {
      const w = findShowcase(state.activeItemId);
      if (w) copyText(w.liveUrl, e.currentTarget, `已复制实景页面地址：${w.liveUrl}`);
      return;
    }
    if (state.activeItemType === 'dy40') {
      const s = findDy40(state.activeItemId);
      const rel = (s && s.masterRel) || `./masters/style-preview.html?style=${encodeURIComponent(state.activeItemId)}`;
      const url = new URL(rel, window.location.href).href;
      copyText(url, e.currentTarget, '已复制实景预览链接');
      return;
    }
    if (state.activeItemType === 'palette') {
      const rel = `./masters/palette-preview.html?id=${encodeURIComponent(state.activeItemId)}`;
      const url = new URL(rel, window.location.href).href;
      copyText(url, e.currentTarget, '已复制实景预览链接');
      return;
    }
    if (state.activeItemType === 'eco') {
      const found = findEcoItem(state.activeEcoGroupId, state.activeItemId);
      if (found?.item?.previewRel) {
        const url = new URL(found.item.previewRel, window.location.href).href;
        copyText(url, e.currentTarget, '已复制本地实景预览链接');
      }
      return;
    }
    const item = findItem(state.activeItemId);
    if (!item) return;
    const p = getActivePageObj(item);
    const rel = p ? p.rel : item.masterRel;
    const url = new URL(rel, window.location.href).href;
    copyText(url, e.currentTarget, '已复制实景预览链接');
  });

  document.getElementById('copySkillTipBtn').addEventListener('click', (e) => {
    const topic = state.topic.trim() || '【填入页面主题】';
    const extra = state.includeSuite ? '，并同步配套完成总览 Dashboard + 业务列表 + 设置页 + 登录页全家桶' : '';
    const text = `请以资深主设计师身份为「${topic}」做高完成度 UI/UX 前端设计${extra}：

### 1. 两阶段规划与定稿去 AI 模板味校准
- **先选型 / 拆解再落代码**：参考统一前端设计 Skill（\`~/.gemini/config/skills/gemini-design/SKILL.md\`），先明确 4–6 枚精确色板（90/7/3 比例）、字阶层次与唯一核心视觉记忆点，彻底剔除等大圆角 SaaS 小卡片堆砌、无意义全大写英文眉标、廉价紫蓝霓虹渐变与空洞营销词。
- **定稿 Dinggao 物理与光学判断**：单点大胆（如蓝白光学液态玻璃、k=13 指数阻尼跟手、逢 5 精密游标刻度、深黑舞台冰蓝到钴蓝单焦点），动态光效上的文字强制垫暗色径向光晕兜底清晰度。

### 2. 现代 Web 平台与双端真机验收标准
- 优先使用 **Modern Web Guidance** 原生能力（\`<dialog closedby="any">\` + 焦点回退、原生 \`<input type="range">\`、Container Queries、\`prefers-reduced-motion\`），数字与编号统一开启 \`tabular-nums\`，严守同心圆角（\`R_内 = R_外 - padding\`）与 16/24/32/40px 离散尺寸。
- 严格在 PC 1K（1440×900 / 1920×1080）、平板端与手机端（390×844）通过真实浏览器完成主交互点击与截屏验收，零横向溢出、零控制台报错。`;
    copyText(text, e.currentTarget, '已复制全局设计提示词');
  });

  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeBtn = document.getElementById('themeToggleBtn');
  const themeLabel = document.getElementById('themeToggleLabel');
  const themeIconMoon = document.getElementById('themeIconMoon');
  const themeIconSun = document.getElementById('themeIconSun');

  function getRenderedDark() {
    if (metaScheme.content === 'dark') return true;
    if (metaScheme.content === 'light') return false;
    return false;
  }

  function syncThemeUI() {
    const isDark = getRenderedDark();
    themeLabel.textContent = isDark ? '浅色模式' : '深色模式';
    if (themeIconSun) themeIconSun.toggleAttribute('hidden', !isDark);
    if (themeIconMoon) themeIconMoon.toggleAttribute('hidden', isDark);
    if (themeBtn) themeBtn.title = isDark ? '切换至极简浅色模式' : '切换至极简深色模式';
  }

  themeBtn.addEventListener('click', () => {
    const next = getRenderedDark() ? 'light' : 'dark';
    metaScheme.content = next;
    try { localStorage.setItem('studio-puresky-scheme', next); } catch (_) {}
    syncThemeUI();
    showToast(next === 'dark' ? '已切换至晴夜深色模式' : '已切换至晴白真圆模式');
  });

  const backTopBtn = document.getElementById('backTopBtn');
  if (backTopBtn) {
    const syncBackTop = () => backTopBtn.classList.toggle('show', window.scrollY > 520);
    window.addEventListener('scroll', syncBackTop, { passive: true });
    backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    syncBackTop();
  }

  syncThemeUI();
  renderGallery();
})();
