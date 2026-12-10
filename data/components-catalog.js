// Unified First-Party Component & Motion System — 198 Visualized Components across 6 Core Collections
// Design Studio — Unified Component & Motion Catalog

window.GEMINI_COMPONENTS_CATALOG = [
  {
    libId: 'sys-motion',
    libName: '实时动效与光影',
    badge: '51 项动效 · 4 大分组',
    localKitRel: './components/c4-libraries-dev.html',
    localKitAbs: '/Users/missher/Documents/GeminiDesign/components/c4-libraries-dev.html',
    accent: '#7C3AED',
    summary: '涵盖 6 项定稿 Dinggao 物理光学动效与 3D 拆层配方、23 项实时光学折射液态玻璃与边框流光、16 项东方纸感卡片编排，以及 6 项确定性种子驱动的生成式算法艺术画布引擎。',
    categories: [
      {
        id: 'motion-dinggao',
        name: '定稿 Dinggao 光学动效与 3D 拆层配方 (6)',
        kitId: '55-dinggao-optical-motion',
        items: [
          { name: 'Refractive Liquid Glass Dock', zh: '液态玻璃折射悬浮 Dock', variants: '定稿光学', desc: '纯白舞台 + 纯黑线性图标 + k=13 帧率无关指数阻尼跟手 + RGB 边缘色散与 5 秒闲置巡航', kitId: '55-dinggao-optical-motion', snippet: "// 帧率无关指数阻尼指针跟随:\nconst alpha = 1 - Math.exp(-13 * Math.min(dt, 0.05));\ncurrent += (target - current) * alpha;" },
          { name: 'Magnetic Vernier Caliper', zh: '磁力游标精密刻度尺', variants: '定稿刻度', desc: '逢 5 加长加亮 + 两端平滑渐隐 + 指针惯性拖拽 + tabular-nums 等宽不抖宽数值读数', kitId: '55-dinggao-optical-motion', snippet: "// 逢 5 主刻度加长加亮，配合 edgeFade = Math.max(0, 1 - Math.pow(dist / halfW, 1.8))" },
          { name: 'Deep Black AI Fluid Orb', zh: '深黑舞台 AI 思考流体环', variants: '定稿流体', desc: '#050608 纯黑舞台 + 冰蓝到钴蓝单焦点多轨流体环，中心文字垫暗色径向光晕兜底可读性', kitId: '55-dinggao-optical-motion', snippet: "/* 动态背景上文字暗晕兜底 */\nbackground: radial-gradient(circle, rgba(5,6,8,0.84) 0%, rgba(5,6,8,0.52) 60%, transparent 100%);" },
          { name: '3D Exploded Layer Inspector', zh: '3D 四层爆炸拆层检查器', variants: '3D 拆层', desc: '原生 <dialog closedby=\"any\"> 内置 preserve-3d 四层 UI 平面，支持拖拽与 Rotate / Separate 双滑杆', kitId: '53-codila-design-kit', snippet: "transform: rotateX(56deg) rotateZ(var(--rot)); /* 子层 translateZ(calc(var(--sep) * idx)) */" },
          { name: 'Spring Deck & Bento Switch', zh: '弹簧叠卡与 Bento 双视图', variants: '卡片编排', desc: '同心圆角三层叠卡配浮动磨砂筛选 Dock，一键在弹簧叠卡与多列 Bento 网格之间无缝切换', kitId: '53-codila-design-kit', snippet: "transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1);" },
          { name: 'Interactive Absence Timeline', zh: '多维筛选排班审批时间轴', variants: '看板交互', desc: '17 日网格时间轴配周末斜纹、今日竖线、四类请假胶囊实时联动与点击缺勤条在线审批弹窗', kitId: '54-employee-roster-dashboard', snippet: "/* 窄条防裁切：标签 min-width:0 + ellipsis，状态胶囊 flex-shrink:0 */" }
        ]
      },
      {
        id: 'motion-shaders',
        name: 'AI 实时光影、边框流光与光学玻璃 (23)',
        kitId: 'c4-libraries-dev',
        items: [
          { name: 'Dark Optical Liquid Glass', zh: '暗调光学折射液态玻璃壳', variants: '光学折射', desc: '连续超圆角 .glassEffect(.clear) 光学折射窗壳 + 24 阶 smoothstep 暗色羽化层，同时附 Web 与 SwiftUI 实现', kitId: '24-dark-optical-liquid-glass', snippet: "// macOS 26+ SwiftUI:\nlet shape = RoundedRectangle(cornerRadius: 24, style: .continuous)\nColor.clear.glassEffect(.clear, in: shape)\n  .overlay { LinearGradient(stops: smoothstepDarkStops, startPoint: .top, endPoint: .bottom).clipShape(shape) }" },
          { name: 'Refractive Glass Capsule', zh: '液态折射分离暗底胶囊', variants: '玻璃控件', desc: '将半透明暗底与 .glassEffect(.clear) 分离合成的顶栏按钮与切换胶囊，不发灰不发白', kitId: '24-dark-optical-liquid-glass', snippet: "// Capsule().fill(Color.black.opacity(0.28)) + .glassEffect(.clear, in: Capsule())" },
          { name: 'Border beam', zh: '边框彩虹流光束', variants: '流光边框', desc: '一道柔和幻彩霓虹光束沿着 AI 输入框与卡片圆角边缘连续巡游', kitId: 'c4-libraries-dev', install: 'npm install border-beam', snippet: "import { BorderBeam } from 'border-beam';\n<BorderBeam><YourCard>Content</YourCard></BorderBeam>" },
          { name: 'Dual Orbit Beam', zh: '双轨对旋激光光束卡', variants: '流光边框', desc: '青色与紫红双轨激光彗星反向环绕同心暗卡，呈现高能流水线质感', kitId: 'c4-libraries-dev', snippet: "// 参考 c4-libraries-dev.html 的 .dob-card 双 conic-gradient 反向旋转实现" },
          { name: 'Spotlight Border', zh: '光标聚光追踪边框', variants: '流光边框', desc: '移动指针时 radial-gradient 聚光实时照亮 Bento 网格 1.5px 边框与表面', kitId: 'c4-libraries-dev', snippet: "// pointermove 写入 --sx / --sy 驱动多卡同步聚光边框照明" },
          { name: 'Prismatic Card Edge', zh: '棱镜彩虹呼吸边框', variants: '流光边框', desc: '全周长柔和光谱棱镜渐隐呼吸流光，突出 AI 部署成功与旗舰结果卡', kitId: 'c4-libraries-dev', snippet: "// 2px 棱镜光谱渐变外壳 + background-position 缓慢漂移呼吸" },
          { name: 'Laser Scan Reveal', zh: '激光扫描光幕揭示', variants: '扫描光效', desc: '水平青绿激光光束平滑扫过代码块与骨架区，点击可切换高速扫描', kitId: 'c4-libraries-dev', snippet: "// 扫描光幕 + 荧光投影扫过代码校验区" },
          { name: 'Thinking orbs', zh: '3D 粒子思考轨球', variants: 'Canvas 3D', desc: '9 种手调状态的 3D 银白粒子球体，配 Solving… / Thinking… 状态胶囊', kitId: 'c4-libraries-dev', install: 'npm install thinking-orbs', snippet: "import { ThinkingOrb } from 'thinking-orbs';\n<ThinkingOrb state=\"solving\" size={64} />" },
          { name: 'Gooey', zh: '液态融合粘球', variants: 'SVG 滤镜', desc: 'SVG feColorMatrix 滤镜驱动的果冻粘连分裂按钮，文字保持锐利', kitId: 'c4-libraries-dev', install: 'npm install liquid-gooey', snippet: "import { Liquid } from 'liquid-gooey';\n<Liquid blur={6} contrast={18} fill=\"#202020\">\n  <Liquid.Item x={open ? -54 : 0} y={open ? -34 : 0} transition=\"bouncy\"><button>…</button></Liquid.Item>\n</Liquid>" },
          { name: 'Voice', zh: '声浪底部虹光胶囊', variants: '音频联动', desc: '录音胶囊与输入框底边随麦克风音量实时升起的多彩霓虹光晕', kitId: 'c4-libraries-dev', install: 'npm install voice-glow', snippet: "import { VoiceBeam, useMicrophone } from 'voice-glow';\nconst mic = useMicrophone();\n<VoiceBeam stream={mic.stream} type=\"pill\"><RecordingPill /></VoiceBeam>" },
          { name: 'Voice ring', zh: '多层彩虹等离子环', variants: '光谱光环', desc: '随说话频率弯曲变色的玻璃光谱光环（支持 Ring / Mono 双模式）', kitId: 'c4-libraries-dev', install: 'npm install voice-ring', snippet: "import { VoiceRing } from 'voice-ring';\n<VoiceRing size={240} state=\"listening\" level={() => level} />" },
          { name: 'Distortion waves', zh: '液态波纹边缘转场', variants: '状态转场', desc: '彩色波浪从点击按钮处推开整页并在四边留下发光液态晕染', kitId: 'c4-libraries-dev', install: 'npm install distortion-waves', snippet: "import { DistortionWave } from 'distortion-waves';\n<DistortionWave revealed={sent} source={btnRef} revealedContent={<Receipt />}><Review /></DistortionWave>" },
          { name: 'Bot avatars', zh: '毛绒 3D 动态 AI 头像', variants: '指针追眼', desc: '18 种毛绒 3D 造型（Clover/Flower/Star 等），工作时跳跃、眼神追随光标', kitId: 'c4-libraries-dev', install: 'npm install bot-avatars', snippet: "import { BotAvatar } from 'bot-avatars';\n<BotAvatar type=\"clover\" state={busy ? 'working' : 'default'} size={96} />" },
          { name: 'Liquid Metal', zh: '液态铬银发送环钮', variants: '液态金属', desc: '实时 WebGL 液态铬银环与幻彩微光发送按钮，边缘随交互形变', kitId: 'c4-libraries-dev', install: 'npm install metal-fx', snippet: "import { MetalFx } from 'metal-fx';\n<MetalFx preset=\"chromatic\" variant=\"circle\" innerShadow strength={0.9}><button>↑</button></MetalFx>" },
          { name: 'Image generation', zh: '沸腾像素马赛克显影', variants: '着色器显影', desc: '像素马赛克扰动着色器平滑显影溶解为真实生成图片', kitId: 'c4-libraries-dev', install: 'npm install img-fx three', snippet: "import { ImageGeneration } from 'img-fx';\n<ImageGeneration preset=\"pixels-organic\" images={['/img/a.jpg']} autoReveal><div style={{width:320,height:320}} /></ImageGeneration>" },
          { name: 'Neural Mesh Field', zh: '神经网络突触粒子网', variants: 'Canvas 交互', desc: '28 节点实时连线形成青紫突触网络，指针靠近触发自然引力汇聚', kitId: 'c4-libraries-dev', snippet: "// Canvas 2D 节点碰撞 + 欧氏距离动态连线 + 指针引力场" },
          { name: 'Aurora Mesh Canvas', zh: '极光流体网格背景', variants: '流体着色器', desc: '蓝、紫、翠三色极光光团在暗底有机漂移，上方托举磨砂 AI 胶囊', kitId: 'c4-libraries-dev', snippet: "// Canvas 2D 径向渐变多色光团实时缓动 + backdrop-filter 磨砂前景" },
          { name: 'Holographic Foil', zh: '全息彩虹箔 3D 倾角卡', variants: '3D 折射', desc: '指针驱动 3D 透视倾角，叠加 color-dodge 彩虹全息高光折射扫面', kitId: 'c4-libraries-dev', snippet: "// pointermove 驱动 --rx / --ry 透视倾角与 --hx / --hy 彩虹高光" },
          { name: 'Kinetic Wave Bars', zh: '28 轨幻彩声波光柱', variants: '音频频谱', desc: '对称分布的 28 根霓虹频谱光柱实时律动，点击激发全局脉冲波', kitId: 'c4-libraries-dev', snippet: "// Canvas 2D 正弦包络对称频谱柱 + 点击 waveBoost 衰减脉冲" },
          { name: 'Quantum Portal Ring', zh: '量子粒子涡旋轨道环', variants: '粒子涡旋', desc: '64 颗光谱粒子绕双层轨道高速旋涡流转，点击进入超频跃迁态', kitId: 'c4-libraries-dev', snippet: "// Canvas 2D 拖尾粒子轨道环 + warp 超频速度状态切换" },
          { name: 'Magnetic UI', zh: '点阵 N/S 磁极引力场', variants: '物理感知', desc: '实时牵引点阵磁力线与 data-magnetic 界面元素的磁吸物理场', kitId: 'c4-libraries-dev', install: 'npx skills add Jakubantalik/Libraries.dev', snippet: "import { useMagneticPull } from 'magnetkit';\nuseMagneticPull(containerRef);" },
          { name: 'Voice position', zh: 'L / F / R 半圆声源雷达', variants: '空间雷达', desc: '半圆刻度点阵雷达实时探测说话方位（左/前/右）并驱动光束指向', kitId: 'c4-libraries-dev', install: 'npx skills add Jakubantalik/Libraries.dev', snippet: "// 结合 VoiceRing direction (-1 ~ +1) 与点阵半圆雷达 Canvas 渲染 L / F / R 空间声源" },
          { name: 'Mood recognition', zh: '端侧准星情绪读数 HUD', variants: '态势感知', desc: '点阵坐标追踪准星与 CALM / NEUTRAL 情绪多维读数实时调节氛围色', kitId: 'c4-libraries-dev', install: 'npx skills add Jakubantalik/Libraries.dev', snippet: "// 实时输出情绪维度与 X/Y 准星连线 HUD，驱动界面色调与情绪反馈" }
        ]
      },
      {
        id: 'motion-choreography',
        name: '卡片编排与纸感空间转场 (16)',
        kitId: 'c1-oiloil-ui',
        items: [
          { name: '叠卡滑走', zh: 'Swipe Card Stack', variants: '物理卡片', desc: '往哪边甩，卡片就顺着速度向量飞走并由下方卡片自然补位', kitId: 'c1-oiloil-ui' },
          { name: '扇形展开', zh: 'Fan Spread Deck', variants: '折扇展开', desc: '一叠卡片像折扇一样在手里平滑摊开挑选，再次点按优雅收拢', kitId: 'c1-oiloil-ui' },
          { name: '翻转卡片', zh: '3D Flip & Sheen', variants: '3D 翻转', desc: '藏家卡与会员卡 3D 翻转并带细腻微光扫过卡面', kitId: 'c1-oiloil-ui' },
          { name: '环形轮播', zh: 'Orbital Gallery', variants: '弧线轨道', desc: '一圈画作卡片绕弧线平滑转到视觉正前方并放大聚焦', kitId: 'c1-oiloil-ui' },
          { name: '滚动叠放', zh: 'Sticky Stack Cards', variants: '书册叠放', desc: '页面滚动时新卡顺滑盖住旧卡，形成有层次的书册堆叠', kitId: 'c1-oiloil-ui' },
          { name: '卡片展开成整页', zh: 'Shared Element Expand', variants: '共享元素', desc: '从列表卡片原点无缝放大展开为完整详情页，拒绝生硬跳切', kitId: 'c1-oiloil-ui' },
          { name: '一镜到底购物链路', zh: 'Seamless Checkout Flow', variants: '连续动效', desc: '选品 → 放大详情 → 收进购物袋 → 订单完成零割裂体验', kitId: 'c1-oiloil-ui' },
          { name: '画作划动视差', zh: 'Artwork Brush Parallax', variants: '微景深', desc: '指针轻划表面触发温和景深与柔和光线微移', kitId: 'c1-oiloil-ui' },
          { name: '油画渐变外框内卡', zh: 'Painterly Frame Card', variants: '画纸容器', desc: '26px 低饱和莫兰迪油画渐变外框包裹 18px 纯白圆角内卡', kitId: 'c1-oiloil-ui' },
          { name: '深色模式丝滑切换', zh: 'View Transition Theme', variants: '主题转场', desc: '圆形扩散或柔和过渡的无闪烁明暗主题切换', kitId: 'c1-oiloil-ui' },
          { name: '相册原位放大', zh: 'Album Lightbox Zoom', variants: '灯箱过渡', desc: '从缩略图网格原位置平滑放大至全屏画廊灯箱', kitId: 'c1-oiloil-ui' },
          { name: '看板提拉落位', zh: 'Kanban Lift & Drop', variants: '拖拽物理', desc: '拎起微倾与阴影抬升，松手时带阻尼弹簧精准落位', kitId: 'c1-oiloil-ui' },
          { name: '堆叠通知展开', zh: 'Notification Stack', variants: '层级展开', desc: '多条通知自然堆叠，点按或悬停平滑展开逐条处理', kitId: 'c1-oiloil-ui' },
          { name: '冰川冷石企业画风', zh: 'Glacial Mineral Theme', variants: '官网氛围', desc: '冷静克制、自带信任感的建筑与矿石光影层次', kitId: 'c1-oiloil-ui' },
          { name: '暗房银盐科技画风', zh: 'Silver Darkroom Theme', variants: '官网氛围', desc: '深邃利落、突出真实产品 UI 界面的暗房层次', kitId: 'c1-oiloil-ui' },
          { name: '晴空版画轻盈画风', zh: 'Daylight Print Theme', variants: '官网氛围', desc: '明快轻盈、像画册一样全程同调统一的品牌质感', kitId: 'c1-oiloil-ui' }
        ]
      },
      {
        id: 'motion-generative',
        name: '生成式算法艺术与画廊色域引擎 (6)',
        kitId: '47-algorithmic-art-studio',
        items: [
          { name: 'Organic Flow Field', zh: '有机湍流噪声流场', variants: 'Canvas 流场', desc: '确定性种子 + 多层噪声构建不可见矢量流场，数千粒子沿势能沉积流动肌理并响应光标引力', kitId: '47-algorithmic-art-studio', snippet: "// mulberry32(seed) + 2-octave value noise vector field + pointer gravity" },
          { name: 'Quantum Harmonics Grid', zh: '量子相位干涉曼陀罗', variants: '相位干涉', desc: '二维离散点阵按三源正弦相位实时干涉共振，相长亮起晶核、相消留出静谧呼吸空间', kitId: '47-algorithmic-art-studio', snippet: "// 3-source sine phase interference wave grid with real-time pointer wave source" },
          { name: 'Recursive Golden Tree', zh: '黄金比例递归分形树', variants: '递归分形', desc: '按黄金分割系数逐级细分生长的有机枝杈，叠加微幅风场相位摆动与末梢光点', kitId: '47-algorithmic-art-studio', snippet: "// Deterministic golden-ratio recursive branch subdivision with subtle sine sway" },
          { name: 'Dipole Vector Field', zh: '多极引力磁力迹线场', variants: '力场动力', desc: '正负偶极与旋转涡场交织成无形力学网格，粒子沿磁力迹线穿梭并实时追随指针引力', kitId: '47-algorithmic-art-studio', snippet: "// Multi-pole inverse-square attract/repel + rotational vortex field particle traces" },
          { name: 'Stochastic Crystal Lattice', zh: '随机松弛多边形晶格', variants: '随机结晶', desc: '随机种核经松弛排斥达成稳态平衡，动态晶界连线自然结晶出矿物几何网络', kitId: '47-algorithmic-art-studio', snippet: "// Seeded relaxation node packing + proximity crystalline lattice connections" },
          { name: 'Chromatic Field Canvas', zh: 'Albers 嵌套色域海报框', variants: '画廊哲学', desc: '90% 空间色域张力 + 10% 精炼锚点文字的博物馆级色彩交互构图模块', kitId: '49-canvas-visual-philosophy', snippet: "// Nested asymmetric chromatic field squares inspired by Josef Albers color interaction" }
        ]
      }
    ]
  },
  {
    libId: 'sys-ai',
    libName: 'AI 智能体与对话',
    badge: '26 项组件 · 2 大分组',
    localKitRel: './components/c3-heroui-pro.html',
    localKitAbs: '/Users/missher/Documents/GeminiDesign/components/c3-heroui-pro.html',
    accent: '#006FEE',
    summary: '覆盖从提示词输入、模型切换、思维链折叠、工具调用、敏感操作审批到上下文占用与多模型对比的完整 AI 界面元件。',
    categories: [
      {
        id: 'ai-core',
        name: '对话流、思维链与审批组件 (18)',
        kitId: 'c3-heroui-pro',
        items: [
          { name: 'Approval Card', zh: 'Agent 审批确认卡', variants: '3 变体', desc: '敏感工具调用前的批准 / 拒绝交互卡，参数清晰可见', kitId: 'c3-heroui-pro' },
          { name: 'Chain Of Thought', zh: '思维链折叠步进', variants: '2 变体', desc: '展示 AI 逐步检索与分析的折叠时间线', kitId: 'c3-heroui-pro' },
          { name: 'Chat Attachment', zh: '对话附件胶囊', variants: '3 变体', desc: '图片、PDF 与代码文件预览芯片', kitId: 'c3-heroui-pro' },
          { name: 'Chat Conversation', zh: '完整对话消息流', variants: '3 变体', desc: '自动滚底、分轮次对齐的高可读聊天容器', kitId: 'c3-heroui-pro' },
          { name: 'Chat List View', zh: '历史会话侧边栏', variants: '2 变体', desc: '按今日/昨日分组的对话管理侧边列表', kitId: 'c3-heroui-pro' },
          { name: 'Chat Loader', zh: 'AI 响应加载态', variants: '1 变体', desc: '温和呼吸点阵与思考状态胶囊占位', kitId: 'c3-heroui-pro' },
          { name: 'Chat Message', zh: '对话消息气泡', variants: '4 变体', desc: '用户与助手双角色高可读消息气泡排版', kitId: 'c3-heroui-pro' },
          { name: 'Chat Message Actions', zh: '消息快捷操作栏', variants: '3 变体', desc: '复制、重新生成、点赞点踩悬浮工具条', kitId: 'c3-heroui-pro' },
          { name: 'Chat Source', zh: '引用来源卡片', variants: '4 变体', desc: '网页引用角标与可展开来源卡片组', kitId: 'c3-heroui-pro' },
          { name: 'Chat Tool', zh: '工具调用状态块', variants: '6 变体', desc: '函数入参、执行耗时与返回结果折叠块', kitId: 'c3-heroui-pro' },
          { name: 'Code Block', zh: '代码块与一键复制', variants: '1 变体', desc: '带语言标、等宽行号与复制反馈的代码盒', kitId: 'c3-heroui-pro' },
          { name: 'Loader', zh: '多形态加载指示器', variants: '4 变体', desc: '旋转环、波形与脉冲加载动效', kitId: 'c3-heroui-pro' },
          { name: 'Markdown', zh: '流式 Markdown 渲染', variants: '3 变体', desc: '标题、表格、引用与列表精致流式排版', kitId: 'c3-heroui-pro' },
          { name: 'Model Selector', zh: '多模型下拉选择器', variants: '4 变体', desc: '带能力徽章、上下文窗与速度标签的选择器', kitId: 'c3-heroui-pro' },
          { name: 'Prompt Input', zh: 'AI 提示词输入框', variants: '9 变体', desc: '支持深度搜索开关、附件、语音与发送钮', kitId: 'c3-heroui-pro' },
          { name: 'Prompt Suggestion', zh: '提示词推荐胶囊', variants: '2 变体', desc: '零门槛快捷问题胶囊列表', kitId: 'c3-heroui-pro' },
          { name: 'Reasoning', zh: '深度思考计时面板', variants: '4 变体', desc: '带耗时计数与平滑展开的推理折叠区', kitId: 'c3-heroui-pro' },
          { name: 'Text Shimmer', zh: '文字流光扫过态', variants: '1 变体', desc: 'AI 思考中的细腻银白光泽扫过文字', kitId: 'c3-heroui-pro' }
        ]
      },
      {
        id: 'ai-workbench',
        name: '高阶 AI 工作台扩展元件 (8)',
        kitId: 'c2-bencho-kit',
        items: [
          { name: 'Context meter', zh: 'AI 上下文占用仪', variants: '分段进度', desc: '分色展示对话 / 文件 / 工具 / 记忆 Token 占比与一键压缩', kitId: 'c2-bencho-kit' },
          { name: 'Generate', zh: '微光一键生成钮', variants: '状态变形', desc: '微光扫边与生成中自动变形的行动主钮', kitId: 'c2-bencho-kit' },
          { name: 'ASCII wake', zh: '字符波浪唤醒场', variants: '交互画布', desc: '鼠标划过产生 ASCII 字符涟漪波纹的极客背景场', kitId: 'c2-bencho-kit' },
          { name: 'Multi-Model Arena', zh: '多模型并行对比窗', variants: '双栏评测', desc: '同题双列并行输出流，支持速度、耗时与偏好一键打分', kitId: 'c3-heroui-pro' },
          { name: 'Tool Execution Tree', zh: '多步工具调用树', variants: '链路视图', desc: '树状展示主 Agent 与子任务并行调用耗时及返回摘要', kitId: 'c3-heroui-pro' },
          { name: 'Voice Waveform Input', zh: '语音实时波形输入条', variants: '语音交互', desc: '实时柱状声波频谱 + 转写预览文本 + 取消/发送胶囊', kitId: 'c4-libraries-dev' },
          { name: 'Agent Replay Scrubber', zh: '智能体执行回放轴', variants: '时间回溯', desc: '拖动时间刻度逐步回放 Agent 操作节点与界面快照', kitId: 'c2-bencho-kit' },
          { name: 'Streaming AI Reply', zh: '防跳屏流式回复块', variants: '克制输出', desc: '温和脉冲平滑转流式渐显，杜绝滚动抖动与排版闪跳', kitId: 'c1-oiloil-ui' }
        ]
      }
    ]
  },
  {
    libId: 'sys-charts',
    libName: '数据图表与监控',
    badge: '24 项组件 · 3 大分组',
    localKitRel: './components/c5-quotaview-kit.html',
    localKitAbs: '/Users/missher/Documents/GeminiDesign/components/c5-quotaview-kit.html',
    accent: '#10B981',
    summary: '涵盖折线、面积、堆叠柱、雷达与径向仪表全系图表，以及原生暗黑配额监控、成本脉搏柱图与异常告警遥测微件。',
    categories: [
      {
        id: 'charts-core',
        name: '通用数据可视化图表 (10)',
        kitId: 'c3-heroui-pro',
        items: [
          { name: 'Area Chart', zh: '面积趋势图', variants: '6 变体', desc: '渐变柔边面积曲线与多系列走势对比', kitId: 'c3-heroui-pro' },
          { name: 'Bar Chart', zh: '圆角柱状图', variants: '8 变体', desc: '堆叠、分组与悬停聚焦的高质感柱条', kitId: 'c3-heroui-pro' },
          { name: 'Chart Tooltip', zh: '图表浮层提示', variants: '7 变体', desc: '跟随光标的磨砂多维数据浮窗', kitId: 'c3-heroui-pro' },
          { name: 'Composed Chart', zh: '组合复合图表', variants: '5 变体', desc: '柱状 + 折线 + 面积混合指标图', kitId: 'c3-heroui-pro' },
          { name: 'Line Chart', zh: '折线走势图', variants: '10 变体', desc: '平滑曲线与基准虚线对比', kitId: 'c3-heroui-pro' },
          { name: 'Pie Chart', zh: '环形 / 饼图', variants: '7 变体', desc: '中心等宽数值的环形占比分布', kitId: 'c3-heroui-pro' },
          { name: 'Radar Chart', zh: '多维雷达图', variants: '5 变体', desc: '多指标能力评估蛛网图', kitId: 'c3-heroui-pro' },
          { name: 'Radial Chart', zh: '径向仪表环', variants: '5 变体', desc: '目标达成率半圆/整圆进度环', kitId: 'c3-heroui-pro' },
          { name: 'Stacked bars', zh: '交互堆叠柱状图', variants: '分类占比', desc: '分类占比柱条悬停聚焦与数值平滑切换', kitId: 'c2-bencho-kit' },
          { name: 'Revenue Chart Morph', zh: '周期弹性变形柱图', variants: '切换动画', desc: '日/周/月切换时柱条与总额同步弹性形变更新', kitId: 'c1-oiloil-ui' }
        ]
      },
      {
        id: 'charts-telemetry',
        name: '原生暗黑配额与监控微件 (8)',
        kitId: 'c5-quotaview-kit',
        items: [
          { name: 'Quota Progress Card', zh: '每周额度绿色进度卡', variants: '原生暗黑', desc: '97% 剩余大字 + 翠绿进度条 + 近1天/30天/累计三联读数', kitId: 'c5-quotaview-kit' },
          { name: 'Account Metal Badge', zh: '账户 Pro 5x 金属铭牌', variants: '原生暗黑', desc: '账户等级 + 积分余额 + 拉丝金属卡片图标与重置统计', kitId: 'c5-quotaview-kit' },
          { name: 'Cost Sparkline Card', zh: '成本估算竖条柱状卡', variants: '原生暗黑', desc: '左 30 天估算总额 + 中间 22 根极简竖条分布 + 右侧单日均值', kitId: 'c5-quotaview-kit' },
          { name: 'Token Heatmap Grid', zh: 'Token 活动贡献热力图', variants: '双色切换', desc: '每天/每周/累计切换 + 银白/钴蓝双色贡献矩阵热力图', kitId: 'c5-quotaview-kit' },
          { name: 'Agent Switcher Bar', zh: '多引擎胶囊切换条', variants: '交互导航', desc: '总览 + 多推理引擎即时切源并联动刷新全部遥测卡片', kitId: 'c5-quotaview-kit' },
          { name: 'Floating Quota Pill', zh: '底部灵动额度浮标胶囊', variants: '桌面挂件', desc: '绿环呼吸指示 + 周额度百分比 + 重置倒计时常驻胶囊', kitId: 'c5-quotaview-kit' },
          { name: 'Smoked Native Shell', zh: '原生烟熏暗黑面板壳体', variants: '窗口容器', desc: '26px 圆角 + 极细 10% 顶光描边 + 返回/置顶/刷新原生控件', kitId: 'c5-quotaview-kit' },
          { name: 'Multi-Agent Overview', zh: '全平台用量汇总视图', variants: '数据聚合', desc: '跨工作区合并计算总消耗、总费用与综合剩余额度看板', kitId: 'c5-quotaview-kit' }
        ]
      },
      {
        id: 'charts-analytics',
        name: '高阶业务分析卡片 (6)',
        kitId: '23-flagship-dashboard-suite',
        items: [
          { name: 'Conversion Funnel', zh: '漏斗转化阶梯图', variants: '业务增长', desc: '分阶段转化率阶梯条与相邻环节流失率高亮提示', kitId: '23-flagship-dashboard-suite' },
          { name: 'Metric Delta Ribbon', zh: '同比环比指标带', variants: '紧凑概览', desc: '单行 4 指标轻隔断数据带，高效收纳核心经营数字', kitId: '23-flagship-dashboard-suite' },
          { name: 'Live Throughput Stream', zh: '实时吞吐折线窗', variants: '运维监控', desc: '带 P50 / P95 延迟参考线的实时请求吞吐波形视口', kitId: '23-flagship-dashboard-suite' },
          { name: 'Anomaly Alert Pulse', zh: '异常告警脉搏卡', variants: '风险监测', desc: '低噪告警汇总卡片，按严重度分层并提供一键静音/处理', kitId: '23-flagship-dashboard-suite' },
          { name: 'Rolling counter', zh: '机械翻滚计数器', variants: '动态数字', desc: '每位数字独立垂直平滑滚动的实时金额与指标读数', kitId: 'c2-bencho-kit' },
          { name: 'Asset swap', zh: '双资产丝滑兑换卡', variants: '金融交互', desc: '点击翻转箭头的上下互换货币/模型额度换算面板', kitId: 'c2-bencho-kit' }
        ]
      }
    ]
  },
  {
    libId: 'sys-data',
    libName: '业务数据与卡片',
    badge: '34 项组件 · 3 大分组',
    localKitRel: './components/c3-heroui-pro.html',
    localKitAbs: '/Users/missher/Documents/GeminiDesign/components/c3-heroui-pro.html',
    accent: '#0EA5E9',
    summary: '覆盖企业级数据表格、拖拽看板、目录树、时间轴、等高 KPI 矩阵、3D 倾角画册卡以及高转化定价/对比卡片。',
    categories: [
      {
        id: 'data-display',
        name: '结构化数据展示组件 (18)',
        kitId: 'c3-heroui-pro',
        items: [
          { name: 'Agenda', zh: '日程议程视图', variants: '时间排期', desc: '按时间轴排列的会议与日程圆角卡', kitId: 'c3-heroui-pro' },
          { name: 'Action Bar', zh: '悬浮批量操作条', variants: '批处理', desc: '多选条目后底部弹出的磨砂胶囊工具条', kitId: 'c3-heroui-pro' },
          { name: 'Carousel', zh: '丝滑轮播画廊', variants: '6 变体', desc: '卡片视口磁吸对齐与指示点轮播', kitId: 'c3-heroui-pro' },
          { name: 'Data Grid', zh: '企业级数据表格', variants: '14 变体', desc: '支持筛选、排序、列显隐与行操作的高质感表格', kitId: 'c3-heroui-pro' },
          { name: 'Empty State', zh: '优雅空状态页', variants: '8 变体', desc: '带克制图标与明确行动按钮的空占位卡片', kitId: 'c3-heroui-pro' },
          { name: 'File Tree', zh: '折叠文件目录树', variants: '11 变体', desc: '带层级导线与文件类型图标的项目目录树', kitId: 'c3-heroui-pro' },
          { name: 'Floating TOC', zh: '悬浮文章目录', variants: '10 变体', desc: '随滚动自动高亮当前章节的右侧导览条', kitId: 'c3-heroui-pro' },
          { name: 'Holo Card', zh: '全息折射光效卡', variants: '8 变体', desc: '随鼠标角度变化柔和微光的质感卡片', kitId: 'c3-heroui-pro' },
          { name: 'Hover Card', zh: '悬停资料预览卡', variants: '6 变体', desc: '悬停实体自动展开的人物与项目概览卡', kitId: 'c3-heroui-pro' },
          { name: 'Kanban', zh: '多列拖拽看板', variants: '4 变体', desc: '任务状态列、标签与优先级圆滑看板', kitId: 'c3-heroui-pro' },
          { name: 'Item Card', zh: '通用业务单卡', variants: '12 变体', desc: '商品、文档、成员、媒体通用同心圆滑卡', kitId: 'c3-heroui-pro' },
          { name: 'Item Card Group', zh: '等高卡片组合网格', variants: '12 变体', desc: '强制等高齐平的多卡网格容器', kitId: 'c3-heroui-pro' },
          { name: 'KPI', zh: '核心指标单卡', variants: '9 变体', desc: '等宽大数字 + 环比徽章 + 迷你走势曲线', kitId: 'c3-heroui-pro' },
          { name: 'KPI Group', zh: '四列指标矩阵组', variants: '3 变体', desc: '仪表盘顶部 4 列联动指标卡片组', kitId: 'c3-heroui-pro' },
          { name: 'List View', zh: '结构化列表视图', variants: '5 变体', desc: '可勾选、带头像与右侧快捷操作的干净列表', kitId: 'c3-heroui-pro' },
          { name: 'Map', zh: '交互地图与定位卡', variants: '10 变体', desc: '门店距离、配送切换与标记点定位卡片', kitId: 'c3-heroui-pro' },
          { name: 'Timeline', zh: '事件时间轴', variants: '8 变体', desc: '版本日志、订单进度与操作审计流', kitId: 'c3-heroui-pro' },
          { name: 'Widget', zh: '桌面微件面板', variants: '8 变体', desc: '天气、音乐、日历、通知等方圆微件', kitId: 'c3-heroui-pro' }
        ]
      },
      {
        id: 'data-media-cards',
        name: '质感媒体与交互画廊卡 (10)',
        kitId: 'c2-bencho-kit',
        items: [
          { name: 'Card swap', zh: '叠卡平滑换张', variants: '景深切换', desc: '点击或拖动切换前后景卡片的景深动画', kitId: 'c2-bencho-kit' },
          { name: 'Tilt card', zh: '3D 跟随倾角卡', variants: '透视微光', desc: '指针跟随透视倾斜与表面柔和反光扫过', kitId: 'c2-bencho-kit' },
          { name: 'Image compare', zh: '左右拖拽前后对比', variants: '分屏滑杆', desc: '修图与改版前后分屏滑杆对比组件', kitId: 'c2-bencho-kit' },
          { name: 'Image accordion', zh: '手风琴画廊展开', variants: '宽幅展开', desc: '悬停或点击平滑撑开宽幅画面的手风琴画廊', kitId: 'c2-bencho-kit' },
          { name: 'Aspect ratio', zh: '画幅比例实时切框', variants: '比例形变', desc: '1:1 / 16:9 / 4:3 画框平滑形变选择器', kitId: 'c2-bencho-kit' },
          { name: 'Folding bill', zh: '折叠账单小票卡', variants: '折痕展开', desc: '带折痕展开动效的精致费用明细单', kitId: 'c2-bencho-kit' },
          { name: 'Glass bubble', zh: '液态玻璃气泡卡', variants: '折射边框', desc: '轻透高光折射边缘的悬浮玻璃气泡', kitId: 'c2-bencho-kit' },
          { name: 'Heat map', zh: '圆角活跃热力图', variants: '打卡矩阵', desc: '高密度打卡与提交频次圆角方块矩阵', kitId: 'c2-bencho-kit' },
          { name: 'Parallax Cover Card', zh: '视差封面画册卡', variants: '视觉展示', desc: '内置图片轻视差、同心内嵌文字层与悬停呼吸影', kitId: 'c1-oiloil-ui' },
          { name: 'Masonry Showcase Grid', zh: '等高齐平作品网格', variants: '自适应列', desc: '支持 3/4 列切换、末行自动补齐的零参差作品画廊', kitId: '21-tactile-80-70-ncards' }
        ]
      },
      {
        id: 'data-business',
        name: '高频产品与商业化卡片 (6)',
        kitId: '23-flagship-dashboard-suite',
        items: [
          { name: 'Pricing Tier Highlight', zh: '定价分级高亮卡', variants: '商业转化', desc: '月付/年付平滑切换 + 主推档位描边高亮 + 权益列表', kitId: '23-flagship-dashboard-suite' },
          { name: 'Metric Bento Well', zh: '同心圆角数据凹槽', variants: '暖纸触感', desc: '浅暖纸与深海暗色交替内槽构成的标志性视觉锚点', kitId: '01-editorial-tactile' },
          { name: 'Changelog Release Card', zh: '版本发布更新卡', variants: '产品动态', desc: '版本号徽章、日期与新增/优化/修复分类清单卡', kitId: '23-flagship-dashboard-suite' },
          { name: 'Profile Identity Card', zh: '创作者名片与徽章卡', variants: '用户资料', desc: '高质感个人名片、在线指示环与核心数据三联统计', kitId: '23-flagship-dashboard-suite' },
          { name: 'Comparison Spec Matrix', zh: '方案规格对比矩阵', variants: '功能对比', desc: '粘性表头与清晰对勾/数值对比的产品规格表', kitId: 'c3-heroui-pro' },
          { name: 'Testimonial Editorial Card', zh: '克制引用评价卡', variants: '口碑展示', desc: '大留白引用正文 + 头像职位底栏的杂志感评价卡', kitId: 'c1-oiloil-ui' }
        ]
      }
    ]
  },
  {
    libId: 'sys-forms',
    libName: '表单与触感控件',
    badge: '35 项组件 · 3 大分组',
    localKitRel: './components/c2-bencho-kit.html',
    localKitAbs: '/Users/missher/Documents/GeminiDesign/components/c2-bencho-kit.html',
    accent: '#F59E0B',
    summary: '涵盖分组设置开关、取色器、拖拽上传、波浪刻度滑杆、液态粘滞开关、滑动解锁、电子签名板与高阶日期/密钥输入框。',
    categories: [
      {
        id: 'forms-precision',
        name: '精密表单与设置行控件 (11)',
        kitId: 'c3-heroui-pro',
        items: [
          { name: 'Cell Color Picker', zh: '单元格取色器', variants: '6 变体', desc: '色块网格 + HEX 输入紧凑取色设置行', kitId: 'c3-heroui-pro' },
          { name: 'Cell Select', zh: '分组行选择器', variants: '7 变体', desc: '设置页风格的整行下拉选择控件', kitId: 'c3-heroui-pro' },
          { name: 'Cell Slider', zh: '行内滑块调节器', variants: '7 变体', desc: '带实时等宽数值读数的行级滑块', kitId: 'c3-heroui-pro' },
          { name: 'Cell Switch', zh: '分组设置开关行', variants: '7 变体', desc: '左标题说明 + 右触觉弹簧开关设置行', kitId: 'c3-heroui-pro' },
          { name: 'Checkbox Button Group', zh: '多选卡片按钮组', variants: '11 变体', desc: '可选中描边高亮的多选圆角卡片组', kitId: 'c3-heroui-pro' },
          { name: 'Drop Zone', zh: '文件拖拽上传区', variants: '9 变体', desc: '虚线柔和框 + 多文件上传进度队列', kitId: 'c3-heroui-pro' },
          { name: 'Inline Select', zh: '行内嵌入选择器', variants: '5 变体', desc: '融入句子或表头中的轻量下拉选单', kitId: 'c3-heroui-pro' },
          { name: 'Native Select', zh: '美化原生下拉框', variants: '12 变体', desc: '移动端体验最佳的圆角原生选择框', kitId: 'c3-heroui-pro' },
          { name: 'Number Stepper', zh: '数值步进微调器', variants: '13 变体', desc: '加减圆钮 + 居中数字等宽步进器', kitId: 'c3-heroui-pro' },
          { name: 'Radio Button Group', zh: '单选卡片方案组', variants: '12 变体', desc: '定价方案与配送方式单选卡片组', kitId: 'c3-heroui-pro' },
          { name: 'Rich Text Editor', zh: '现代富文本编辑器', variants: '8 变体', desc: '悬浮工具栏与斜杠指令的现代编辑器', kitId: 'c3-heroui-pro' }
        ]
      },
      {
        id: 'forms-tactile',
        name: '高触感微交互控件 (14)',
        kitId: 'c2-bencho-kit',
        items: [
          { name: 'Search', zh: '⌘K 居中胶囊搜索', variants: '快捷键', desc: '快捷键唤醒、实时高亮与零抖动建议列表', kitId: 'c2-bencho-kit' },
          { name: 'Create menu', zh: '变形展开新建菜单', variants: '弹簧形变', desc: '从单个加号按钮弹簧形变为多操作面板', kitId: 'c2-bencho-kit' },
          { name: 'One-time code', zh: '验证码弹性输入格', variants: 'OTP 输入', desc: '逐格弹跳聚焦与粘贴自动填充验证码', kitId: 'c2-bencho-kit' },
          { name: 'Label input', zh: '标签胶囊多值输入', variants: '标签输入', desc: '回车生成可退格删除的圆润标签输入框', kitId: 'c2-bencho-kit' },
          { name: 'Wake slider', zh: '波浪刻度触觉滑杆', variants: '物理波形', desc: '拖动时附近刻度竖线如水波起伏的滑块', kitId: 'c2-bencho-kit' },
          { name: 'Liquid toggle', zh: '液态粘滞开关', variants: '物理拉丝', desc: '切换瞬间带液滴拉丝形变的物理开关', kitId: 'c2-bencho-kit' },
          { name: 'Magnetic select', zh: '磁吸选项切换条', variants: '光标磁吸', desc: '滑块随光标轻微磁吸偏移的选择栏', kitId: 'c2-bencho-kit' },
          { name: 'Slide to confirm', zh: '滑动解锁确认条', variants: '防误触', desc: '用于支付与删除的高安全防误触滑动确认', kitId: 'c2-bencho-kit' },
          { name: 'Signature pad', zh: '丝滑电子手写签名板', variants: '压感笔锋', desc: '平滑贝塞尔曲线拟合的电子手写签名画板', kitId: 'c2-bencho-kit' },
          { name: 'Palette', zh: '色板切换调色盘', variants: '主题换色', desc: '一键切换全局强调色与实时预览色环', kitId: 'c2-bencho-kit' },
          { name: 'Backup Switch & Sync', zh: '备份开关与同步环', variants: '状态联动', desc: '开关开启后即时联动进度环与完成对勾', kitId: 'c1-oiloil-ui' },
          { name: 'Sliding Time Segment', zh: '日周月平滑分段器', variants: '联动图表', desc: '滑动胶囊跟随切换并联动下方图表刷新', kitId: 'c1-oiloil-ui' },
          { name: 'File Upload Progress', zh: '上传进度胶囊转场', variants: '进度反馈', desc: '拖入反馈、进度填充与完成胶囊态平滑转换', kitId: 'c1-oiloil-ui' },
          { name: 'Search & Skeleton', zh: '搜索与柔和骨架屏', variants: '零闪烁', desc: '无闪烁柔和骨架屏平滑淡入真实卡片内容', kitId: 'c1-oiloil-ui' }
        ]
      },
      {
        id: 'forms-workflow',
        name: '流程清单与高阶输入元件 (10)',
        kitId: 'c2-bencho-kit',
        items: [
          { name: 'Todo tower', zh: '层叠任务塔清单', variants: '折叠动效', desc: '完成一项即优雅折叠下落的任务积木塔', kitId: 'c2-bencho-kit' },
          { name: 'Checklist', zh: '划线动效待办清单', variants: '顺滑划线', desc: '勾选瞬间顺滑划过删除线并柔化已完成项', kitId: 'c2-bencho-kit' },
          { name: 'Time scrubber', zh: '精密时间轴拨盘', variants: '帧级刻度', desc: '刻度对齐且带实时帧读数的时间拖拽尺', kitId: 'c2-bencho-kit' },
          { name: 'Step player', zh: '分步演示播放器', variants: '自动轮播', desc: '自动轮播并可手动点选步骤的流程条', kitId: 'c2-bencho-kit' },
          { name: 'Action node', zh: '工作流节点连接卡', variants: '编排节点', desc: 'AI 编排流程中的触发器与动作状态节点', kitId: 'c2-bencho-kit' },
          { name: 'Date Range Picker', zh: '双月日期区间选择器', variants: '日历选区', desc: '带近7天/30天快捷预设的双月平滑区间日历', kitId: '23-flagship-dashboard-suite' },
          { name: 'Slash Command Menu', zh: '斜杠快捷指令浮单', variants: '文档编辑', desc: '输入 / 即时呼出的分组插入块与 AI 润色菜单', kitId: 'c3-heroui-pro' },
          { name: 'API Key Masked Input', zh: '脱敏密钥复制输入框', variants: '安全凭证', desc: '默认星号脱敏展示，支持明文切换、复制与轮换', kitId: '23-flagship-dashboard-suite' },
          { name: 'Dual Range Slider', zh: '双端区间范围滑杆', variants: '双滑块', desc: '用于价格与延迟筛选的双拇指精确范围轨道', kitId: 'c2-bencho-kit' },
          { name: 'Tag Filter Combobox', zh: '可检索多标签组合框', variants: '多选检索', desc: '支持键盘筛选、多标签胶囊回显与一键清空', kitId: 'c3-heroui-pro' }
        ]
      }
    ]
  },
  {
    libId: 'sys-nav',
    libName: '导航与协作框架',
    badge: '34 项组件 · 2 大分组',
    localKitRel: './components/c2-bencho-kit.html',
    localKitAbs: '/Users/missher/Documents/GeminiDesign/components/c2-bencho-kit.html',
    accent: '#18181B',
    summary: '涵盖 80% 悬浮顶栏、悬停展开顶栏、左右侧导航壳、全局命令面板、放大底部 Dock 以及实时语音协作与微反馈控件。',
    categories: [
      {
        id: 'nav-shells',
        name: '应用框架与导航布局壳 (13)',
        kitId: '23-flagship-dashboard-suite',
        items: [
          { name: 'AppLayout', zh: '全响应应用外壳', variants: '14 变体', desc: '侧边栏 + 顶栏 + 主画布多形态自适应骨架', kitId: 'c3-heroui-pro' },
          { name: 'Top 80% Floating Pill Nav', zh: '80% 宽悬浮胶囊顶栏', variants: '旗舰布局', desc: '居中占视口 80% 的磨砂悬浮胶囊导航，搭配 70% 内容区收束', kitId: '21-tactile-80-70-ncards' },
          { name: 'Hover-Expand Dynamic Topbar', zh: '悬停展开灵动顶栏', variants: '极简收起', desc: '默认紧凑收起如灵动岛，光标移入丝滑舒展全部频道文字', kitId: '15-tactile-top-hover-expand' },
          { name: 'Collapsible Icon Rail', zh: '可折叠图标窄轨侧栏', variants: '工作台壳', desc: '宽栏与图标窄轨双态丝滑折叠，最大化主画布视野', kitId: '12-tactile-left-sidebar' },
          { name: 'Right Assistant Split Shell', zh: '右侧助手双栏框架', variants: '策展双栏', desc: '左侧主内容流 + 右侧常驻导航/AI 助手悬浮侧栏', kitId: '13-tactile-right-sidebar' },
          { name: 'Command', zh: '⌘K 全局指令面板', variants: '9 变体', desc: '模糊检索、分组快捷键与键盘上下导航', kitId: 'c3-heroui-pro' },
          { name: 'Context Menu', zh: '右键上下文菜单', variants: '7 变体', desc: '带子菜单、分隔线与快捷键提示的精致菜单', kitId: 'c3-heroui-pro' },
          { name: 'Navbar', zh: '悬浮顶部导航栏', variants: '7 变体', desc: '磨砂圆角顶栏与移动端抽屉菜单', kitId: 'c3-heroui-pro' },
          { name: 'Segment', zh: '弹簧滑动分段器', variants: '11 变体', desc: '多标签丝滑位移纯白胶囊滑块', kitId: 'c3-heroui-pro' },
          { name: 'Sidebar', zh: '多级分组侧边导航', variants: '16 变体', desc: '带徽标计数、分组折叠与底部账户区的侧栏', kitId: 'c3-heroui-pro' },
          { name: 'Stepper', zh: '多步骤引导条', variants: '19 变体', desc: '横向 / 纵向向导进度与步骤校验状态', kitId: 'c3-heroui-pro' },
          { name: 'Breadcrumb Trail', zh: '层级面包屑导航条', variants: '路径定位', desc: '长路径自动折叠下拉的多级页面定位条', kitId: 'c3-heroui-pro' },
          { name: 'Sheet & Popover Origin', zh: '原点生长抽屉与浮层', variants: '动效规范', desc: '菜单与抽屉严格从触发按钮处平滑生长展开', kitId: 'c1-oiloil-ui' }
        ]
      },
      {
        id: 'nav-collab-feedback',
        name: '实时协作、反馈与物理手势 (21)',
        kitId: 'c2-bencho-kit',
        items: [
          { name: 'Huddle', zh: '实时语音协作胶囊', variants: '在线协作', desc: '在线头像叠放、呼吸状态与一键加入语音条', kitId: 'c2-bencho-kit' },
          { name: 'Assignees', zh: '成员指派堆叠选单', variants: '负责人组', desc: '点击弹出平滑勾选的负责人头像组', kitId: 'c2-bencho-kit' },
          { name: 'Voice note', zh: '语音备忘录波形条', variants: '音频波形', desc: '可点击播放进度与动态竖条声波胶囊', kitId: 'c2-bencho-kit' },
          { name: 'Emoji reactions', zh: '弹性表情回应条', variants: '互动计数', desc: '轻快弹跳叠加计数的协作回应栏', kitId: 'c2-bencho-kit' },
          { name: 'Like', zh: '微粒飞溅点赞钮', variants: '粒子回弹', desc: '按压爆裂粒子与心形回弹反馈', kitId: 'c2-bencho-kit' },
          { name: 'Now playing', zh: '正在播放灵动微条', variants: '媒体胶囊', desc: '迷你封面旋转、均衡器跳动与切歌胶囊', kitId: 'c2-bencho-kit' },
          { name: 'Toast stack', zh: '可展开堆叠通知', variants: '通知栈', desc: '悬停自动扇形摊开的多层悬浮通知栈', kitId: 'c2-bencho-kit' },
          { name: 'Emoji Reaction Button', zh: '表情互动统计钮', variants: '4 变体', desc: '带数字滚动与选中高亮的表情胶囊', kitId: 'c3-heroui-pro' },
          { name: 'Number Value', zh: '数值格式化动画', variants: '8 变体', desc: '货币、百分比平滑滚动数字组件', kitId: 'c3-heroui-pro' },
          { name: 'Pressable Feedback', zh: '按压物理微反馈', variants: '17 变体', desc: '按压微缩、波纹与光晕弹性反馈', kitId: 'c3-heroui-pro' },
          { name: 'Rating', zh: '星级评分交互', variants: '12 变体', desc: '支持半星、悬停预览与统计分布', kitId: 'c3-heroui-pro' },
          { name: 'Trend Chip', zh: '涨跌趋势徽章', variants: '6 变体', desc: '绿涨红跌带箭头的柔和胶囊指标', kitId: 'c3-heroui-pro' },
          { name: 'Resizable', zh: '可拖拽分屏面板', variants: '7 变体', desc: '工作台双栏与三栏自由拖拽调宽', kitId: 'c3-heroui-pro' },
          { name: 'Emoji Picker', zh: '表情检索浮层', variants: '4 变体', desc: '分类快速检索与最近使用面板', kitId: 'c3-heroui-pro' },
          { name: 'Magnifying dock', zh: '放大交互底部坞', variants: '物理 Dock', desc: '鼠标划过图标按距离平滑放大的悬浮底栏', kitId: 'c2-bencho-kit' },
          { name: 'Pull to refresh', zh: '阻尼下拉刷新器', variants: '橡胶阻尼', desc: '拉出橡胶拉伸感并回弹触发刷新的列表顶', kitId: 'c2-bencho-kit' },
          { name: 'Slingshot', zh: '弹弓拖拽物理释放', variants: '弹性轨迹', desc: '带拉力轨迹线与弹性回弹的趣味交互', kitId: 'c2-bencho-kit' },
          { name: 'Eye tracker', zh: '光标追踪小眼睛', variants: '拟人微件', desc: '双瞳随鼠标位置平滑转动的拟人微件', kitId: 'c2-bencho-kit' },
          { name: 'Particles', zh: '交互微粒力场', variants: '点阵交互', desc: '指针排斥或吸引的轻盈极简粒子点阵', kitId: 'c2-bencho-kit' },
          { name: 'Dragging ball', zh: '惯性投掷物理球', variants: '碰撞反弹', desc: '边缘碰撞反弹与摩擦减速的拖拽球体', kitId: 'c2-bencho-kit' },
          { name: 'Message Send Flight', zh: '消息轻快飞入动效', variants: '发送过渡', desc: '输入框文字轻快上浮并稳定落位到消息气泡', kitId: 'c1-oiloil-ui' }
        ]
      }
    ]
  }
];

function resolveKitUrl(kitId, fallbackRel) {
  const map = {
    'c1-oiloil-ui': './components/c1-oiloil-ui.html',
    'c2-bencho-kit': './components/c2-bencho-kit.html',
    'c3-heroui-pro': './components/c3-heroui-pro.html',
    'c4-libraries-dev': './components/c4-libraries-dev.html',
    'c5-quotaview-kit': './components/c5-quotaview-kit.html',
    '24-dark-optical-liquid-glass': './masters/24-dark-optical-liquid-glass.html',
    '23-flagship-dashboard-suite': './masters/23-flagship-dashboard-suite.html',
    '21-tactile-80-70-ncards': './masters/21-tactile-80-70-ncards.html',
    '15-tactile-top-hover-expand': './masters/15-tactile-top-hover-expand.html',
    '12-tactile-left-sidebar': './masters/12-tactile-left-sidebar.html',
    '13-tactile-right-sidebar': './masters/13-tactile-right-sidebar.html',
    '01-editorial-tactile': './masters/01-editorial-tactile-suite/index.html',
    '47-algorithmic-art-studio': './masters/47-algorithmic-art-studio.html',
    '48-theme-factory-studio': './masters/48-theme-factory-studio.html',
    '49-canvas-visual-philosophy': './masters/49-canvas-visual-philosophy.html'
  };
  const rel = map[kitId] || fallbackRel || './components/c4-libraries-dev.html';
  try {
    if (typeof window !== 'undefined' && window.location && /^https?:/i.test(window.location.href)) {
      return new URL(rel, window.location.href).href;
    }
  } catch (_) {}
  return rel;
}

window.buildComponentPrompt = function (lib, cat, comp, options = {}) {
  const topic = (options.topic || '').trim() || '我的前端工作台';
  const target = options.target || 'codex';
  const baseHeader = `${lib.libName} · ${comp.name}（${comp.zh}）`;
  const kitUrl = resolveKitUrl(comp.kitId || cat.kitId, lib.localKitRel);
  const realCodeBlock = comp.install || comp.snippet
    ? `\n### 安装包与调用代码（React 项目可直接接入对应动效与交互）\n${comp.install ? `- 安装命令：\`${comp.install}\`\n` : ''}\`\`\`tsx\n${comp.snippet || ''}\n\`\`\`\n- 若当前为纯原生 HTML / 无构建工具项目，请直接用零依赖 Canvas / SVG 滤镜 / CSS 物理动画实现完整动效，严禁退化成静态占位块。\n`
    : '';

  if (target === 'tokens') {
    return `/* ${baseHeader} */\n/* 实景参考：${kitUrl} */\n${comp.install ? `/* React 安装：${comp.install} */\n` : ''}${comp.snippet ? comp.snippet : `/* 设计规格：${comp.desc} (${comp.variants}) */`}`;
  }
  if (target === 'deepseek') {
    return `请为「${topic}」输出一个零依赖、可直接离线运行的单文件 HTML 组件实现，**1:1 真实还原 ${baseHeader}** 的完整动画与交互质感（严禁用静态假图敷衍）：\n- 组件效果：${comp.desc}（${comp.variants}）\n- 体系规范：${lib.summary}\n${comp.snippet ? `- 参考交互结构：\n\`\`\`tsx\n${comp.snippet}\n\`\`\`\n` : ''}- 要求：如涉及粒子球/雷达/磁力线/毛绒追眼/马赛克显影请用真实 HTML5 Canvas 实现，如涉及液态融合请用真实 SVG feGaussianBlur + feColorMatrix 实现，严格适配 PC 1K (1920×1080) 等比自适应、平板端与 390×844 手机端 零溢出。`;
  }
  if (target === 'react') {
    return `请为「${topic}」接入真实可用的 React 版本 **${baseHeader}** 组件：\n- 实景互动参考：\`${kitUrl}\`\n- 核心表现：${comp.desc}（${comp.variants}）${realCodeBlock}\n- 交付要求：确保真实动效运行流畅、交互完整可操作，并在 PC 1K (1920×1080) 等比自适应、平板端与 390×844 手机端 实测验证。`;
  }
  return `请为「${topic}」真实落地组件 **${baseHeader}**（必须做出真实的动态与交互效果，不可只画静态占位框）：

### 1. 参照基准
- **1:1 实景可交互参考页**：\`${kitUrl}\`
- **所属体系规范**：${lib.summary}${realCodeBlock}
### 2. 组件特征与去模板味验收
- **目标组件**：${comp.name}（${comp.zh} · ${comp.variants}）
- **核心表现**：${comp.desc}
- **克制原则**：动效仅服务于核心交互与视觉焦点，严禁给无关卡片乱加机械跳动或堆砌无意义英文装饰标签；原生 HTML 项目严格使用真实 Canvas / SVG 滤镜 / CSS 物理动画落地，并在 PC 1K (1920×1080) 等比自适应、平板端与 390×844 手机端零溢出。`;
};
