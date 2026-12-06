import type { NonNullThemeKey } from '../store/useGalaxyStore';

export type GuideAction =
  | { type: 'open-project'; value: string }
  | { type: 'select-release'; value: string }
  | { type: 'select-skill'; value: string }
  | { type: 'focus-field'; value: string };

export type GuideTarget = {
  id: string;
  label: string;
  theme: NonNullThemeKey;
  keywords: string[];
  description: string;
  selector?: string;
  openAction?: GuideAction;
};

export type PetMood = 'idle' | 'curious' | 'guiding' | 'success' | 'thinking';

export type GuideMessage = {
  id: string;
  theme?: NonNullThemeKey | 'HOME';
  mood: PetMood;
  text: string;
};

export const guideTargets: GuideTarget[] = [
  {
    id: 'theme-identity',
    label: '身份主页',
    theme: 'identity',
    keywords: ['身份', '关于', '介绍', '你是谁', '个人', 'profile', 'identity'],
    description: '这里是 Dazzle 的身份、工程习惯和近期成长。',
  },
  {
    id: 'identity-profile',
    label: '工程师简介',
    theme: 'identity',
    keywords: ['简介', '工程师', '全栈', 'ai 工具', '产品体验', '自动化'],
    description: '这块说明站主的核心角色和做事方式。',
  },
  {
    id: 'identity-modules',
    label: '身份模块',
    theme: 'identity',
    keywords: ['身份模块', '角色卡', '身份卡', '固定身份', '脑机', '超频'],
    description: '这里可以切换不同身份角色，还藏着一个交互核心。',
  },
  {
    id: 'identity-overclock',
    label: '脑机超频核心',
    theme: 'identity',
    keywords: ['脑机', '超频', 'core', 'cpu', 'telemetry', '互动'],
    description: '这是身份页里最像控制台的小交互。',
  },
  {
    id: 'identity-growth',
    label: '成长与证书',
    theme: 'identity',
    keywords: ['证书', '获奖', '成长', '比赛', '二等奖', '计算机设计大赛'],
    description: '这里记录了最近的比赛成果，也能打开证书预览。',
  },
  {
    id: 'identity-missions',
    label: '当前任务',
    theme: 'identity',
    keywords: ['当前任务', 'mission', '目标', '计划'],
    description: '这里说明接下来正在持续推进的方向。',
  },
  {
    id: 'theme-creations',
    label: '作品档案',
    theme: 'creations',
    keywords: ['作品', '项目', 'creations', 'archive', '案例', '看作品'],
    description: '作品页展示项目能力、设计取舍和技术栈。',
  },
  {
    id: 'creations-search',
    label: '作品搜索',
    theme: 'creations',
    keywords: ['搜索项目', '筛选项目', '找项目', '项目搜索'],
    description: '可以按项目、技术栈或关键词过滤作品档案。',
  },
  {
    id: 'project-agentdesk',
    label: 'AgentDesk 项目',
    theme: 'creations',
    keywords: ['agentdesk', 'agentdesk 项目', 'agentdesk 0.11.4', '编程工作台', '多 agent 编程', '终端接管', '任务分工', '断点续传'],
    description: '查看 AgentDesk 桌面工作台的自定义分工、终端接管和断线接续。',
    openAction: { type: 'open-project', value: 'AgentDesk' },
  },
  {
    id: 'project-huawei-ict',
    label: '政务资产认知与可进化决策智能体',
    theme: 'creations',
    keywords: ['huaweict', '华为 ict', '华为 ict 大赛', '政务项目', '跨文档问答', 'v4.0.2'],
    description: '华为 ICT 大赛团队项目，展示跨文档问答、引用核验和冻结语料评测。',
    openAction: { type: 'open-project', value: '政务资产认知与可进化决策智能体' },
  },
  {
    id: 'project-profit',
    label: '利润助手项目',
    theme: 'creations',
    keywords: ['利润助手', '记账', 'sqlite', 'android', '桌面', '家庭利润'],
    description: '家庭利润记账工具，最新 Windows 和 Android 源码支持离线记账与自建服务同步。',
    openAction: { type: 'open-project', value: '利润助手' },
  },
  {
    id: 'project-smart-care',
    label: '智能照护小程序',
    theme: 'creations',
    keywords: ['智能照护', '照护小程序', 'smart-care', '服药提醒', 'sos 告警'],
    description: '用模拟记录与设备演示服药、语音提醒和 SOS 的微信小程序原型。',
    openAction: { type: 'open-project', value: '智能照护小程序' },
  },
  {
    id: 'project-wificonnect',
    label: 'Windows 校园网自连工具',
    theme: 'creations',
    keywords: ['wificonnect', '校园网', '开机联网', 'wifi 自连', 'windows 任务计划'],
    description: '用 Windows 计划任务恢复已配置的校园 Wi-Fi 连接。',
    openAction: { type: 'open-project', value: 'Windows 校园网自连工具' },
  },
  {
    id: 'project-secretary',
    label: 'Dazzle Secretary Pro',
    theme: 'creations',
    keywords: ['secretary', '团支书', '名单', 'ocr', '完成率', '提醒'],
    description: '名单核查、OCR 识别和提醒话术生成工具。',
    openAction: { type: 'open-project', value: 'Dazzle Secretary Pro' },
  },
  {
    id: 'project-vision',
    label: '视觉识别系统 3.0',
    theme: 'creations',
    keywords: ['视觉识别', 'k210', 'canmv', 'yolo', '视障', '老年'],
    description: '获奖的胸挂式智能设备视觉识别项目。',
    openAction: { type: 'open-project', value: '视觉识别系统 3.0' },
  },
  {
    id: 'project-tunnel',
    label: '内网穿透控制台项目',
    theme: 'creations',
    keywords: ['内网穿透', '公网', 'tunnel', 'cloudflare tunnel', 'pinggy'],
    description: '把本地端口公网映射做成可保存、可复用的控制台。',
    openAction: { type: 'open-project', value: '内网穿透控制台' },
  },
  {
    id: 'project-monitor',
    label: '本机检测项目',
    theme: 'creations',
    keywords: ['本机检测', '系统监测', 'cpu', '内存', '代理出口'],
    description: 'macOS 原生悬浮系统监测工具。',
    openAction: { type: 'open-project', value: '本机检测' },
  },
  {
    id: 'project-mailweek',
    label: 'Mailweek 项目',
    theme: 'creations',
    keywords: ['mailweek', '邮件', '周报', 'imap', 'ollama', '只读', 'p0', '邮件 agent', '快捷预设', '数字键'],
    description: '本地只读的 Ollama 邮件审查 Agent，用自适应终端界面和 1 / 2 / 3 全局快捷预设整理优先级登记簿。',
    openAction: { type: 'open-project', value: 'Mailweek' },
  },
  {
    id: 'project-tokenbar',
    label: 'TokenBar 项目',
    theme: 'creations',
    keywords: ['tokenbar', 'codex token', 'token 统计', '菜单栏', '系统托盘', 'windows', '实时额度', '热力图', '本地用量'],
    description: '原生 macOS 菜单栏与 Windows 系统托盘 Codex Token 统计工具，提供今日、本周与本月本地用量视图，并在 Windows 查看实时额度。',
    openAction: { type: 'open-project', value: 'TokenBar' },
  },
  {
    id: 'project-detail',
    label: '项目详情弹窗',
    theme: 'creations',
    keywords: ['项目详情', '需求', '解决问题', '关键设计', '技术栈'],
    description: '打开项目卡后，这里会展示需求、问题、设计和亮点。',
  },
  {
    id: 'theme-stack',
    label: '技术栈星图',
    theme: 'stack',
    keywords: ['技术栈', '技能', 'stack', '星图', '技能星图', '关系图', '图谱', 'obsidian'],
    description: '技术栈可在关系图谱和技能星图之间切换，支持拖拽、缩放和查看详情。',
  },
  {
    id: 'stack-map',
    label: '技能星图',
    theme: 'stack',
    keywords: ['星图', '拖拽', '缩放', '技能节点', 'constellation'],
    description: '可选择关系图谱或技能星图，拖动和缩放以探索技能节点。',
  },
  {
    id: 'skill-python',
    label: 'Python 技能节点',
    theme: 'stack',
    keywords: ['python', '数据', '脚本', 'fastapi', 'pandas'],
    description: 'Python 是贯穿多个工具项目的主力工程语言。',
    openAction: { type: 'select-skill', value: 'python' },
  },
  {
    id: 'skill-typescript',
    label: 'TypeScript / JavaScript 节点',
    theme: 'stack',
    keywords: ['typescript', 'javascript', 'react', 'vue', '前端'],
    description: '这里说明网页交互和控制台前端能力。',
    openAction: { type: 'select-skill', value: 'typescript' },
  },
  {
    id: 'skill-ocr',
    label: 'OCR 技能节点',
    theme: 'stack',
    keywords: ['ocr', 'paddleocr', 'tesseract', '识别', '名单'],
    description: 'OCR 能力连接了截图、名单核查和文本结构化。',
    openAction: { type: 'select-skill', value: 'ocr' },
  },
  {
    "id": "skill-cpp-dsa",
    "label": "C++ 与数据结构",
    "theme": "stack",
    "keywords": [
      "c++",
      "cpp",
      "数据结构",
      "算法",
      "栈",
      "队列"
    ],
    "description": "用 C++ 练习基础算法，并结合课程巩固栈、队列和串的概念。",
    "openAction": {
      "type": "select-skill",
      "value": "cpp-dsa"
    }
  },
  {
    "id": "skill-kotlin",
    "label": "Android 应用实践",
    "theme": "stack",
    "keywords": [
      "kotlin",
      "compose",
      "android",
      "安卓"
    ],
    "description": "已在利润助手 Android 端使用 Kotlin 与 Jetpack Compose，持续完善移动端交互与数据流程。",
    "openAction": {
      "type": "select-skill",
      "value": "kotlin"
    }
  },
  {
    "id": "skill-spring-boot",
    "label": "Java Web 与后端分层",
    "theme": "stack",
    "keywords": [
      "java",
      "spring",
      "spring boot",
      "mybatis",
      "后端学习"
    ],
    "description": "从 Java Web 原理学习 Spring Boot，当前重心是理解请求链路与分层职责。",
    "openAction": {
      "type": "select-skill",
      "value": "spring-boot"
    }
  },
  {
    "id": "skill-ml-regression",
    "label": "销量预测与模型评估",
    "theme": "stack",
    "keywords": [
      "机器学习",
      "销量预测",
      "walmart",
      "回归",
      "模型评估"
    ],
    "description": "以 Walmart 销量预测为学习场景，理解数据探索、特征工程与回归评估的完整流程。",
    "openAction": {
      "type": "select-skill",
      "value": "ml-regression"
    }
  },
  {
    id: 'skill-electron',
    label: 'Electron / Node.js',
    theme: 'stack',
    keywords: ['electron', 'node.js', '跨平台桌面', '桌面客户端'],
    description: '查看 AgentDesk 的桌面端和本机 Bridge 实践。',
    openAction: { type: 'select-skill', value: 'electron' },
  },
  {
    id: 'skill-terminal-pty',
    label: 'node-pty / xterm.js',
    theme: 'stack',
    keywords: ['node-pty', 'xterm.js', '伪终端', '交互式终端'],
    description: '查看 AgentDesk 如何运行终端进程、接收流式输出并支持操作接管。',
    openAction: { type: 'select-skill', value: 'terminal-pty' },
  },
  {
    id: 'skill-nexent-mcp',
    label: 'Nexent / MCP',
    theme: 'stack',
    keywords: ['nexent', 'mcp', 'mcp 工具', '证据核验', '引用核验', '跨文档检索'],
    description: '查看政务知识问答中的结构化工具、检索、核验和补查。',
    openAction: { type: 'select-skill', value: 'nexent-mcp' },
  },
  {
    id: 'skill-wechat-miniprogram',
    label: '微信原生小程序',
    theme: 'stack',
    keywords: ['微信小程序', '微信原生小程序', 'wxml', 'wxss', '小程序开发'],
    description: '查看智能照护原型的原生小程序与接口契约实践。',
    openAction: { type: 'select-skill', value: 'wechat-miniprogram' },
  },
  {
    "id": "skill-multi-agent",
    "label": "多 Agent 协作与知识问答",
    "theme": "stack",
    "keywords": [
      "multi-agent",
      "多agent",
      "多 agent",
      "多 agent 协作",
      "任务编排",
      "知识更新"
    ],
    "description": "结合 AgentDesk 与政务知识问答项目，查看任务分工、隔离执行和可核验的输出。",
    "openAction": {
      "type": "select-skill",
      "value": "multi-agent"
    }
  },
  {
    "id": "skill-codex-skills",
    "label": "AI 协作工程与工作区",
    "theme": "stack",
    "keywords": [
      "codex skills",
      "worktree",
      "工作区",
      "协作工程"
    ],
    "description": "将项目发现、角色配置、独立 worktree 和任务初始化封装为可安装、可复用的 Skill。",
    "openAction": {
      "type": "select-skill",
      "value": "codex-skills"
    }
  },
  {
    id: 'theme-orbit',
    label: '软件与 Skill 分栏',
    theme: 'orbit',
    keywords: ['发行', '下载', '软件', 'skill', '多 agent', '分栏', 'orbit', 'release', '找下载'],
    description: '软件发行与 Codex Skill 分享位于两个独立栏位。',
  },
  {
    id: 'orbit-kind-switcher',
    label: '发行分类切换',
    theme: 'orbit',
    keywords: ['软件栏', 'skill 栏', '切换分类', '软件发行', 'skill 分享'],
    description: '使用这里的两个栏位，在软件发行和 Skill 分享之间切换。',
  },
  {
    id: 'orbit-search',
    label: '发行搜索',
    theme: 'orbit',
    keywords: ['搜索软件', '搜索 skill', '搜索下载', '筛选发行', '找 apk', '找 dmg', '找 zip'],
    description: '搜索只过滤当前选中的软件栏或 Skill 栏，不会跨栏混排。',
  },
  {
    id: 'release-agentDesk',
    label: 'AgentDesk 安装包',
    theme: 'orbit',
    keywords: ['agentdesk 安装包', 'agentdesk 下载', '下载 agentdesk', 'agentdesk dmg', 'agentdesk exe', 'agentdesk windows', 'agentdesk macos', 'agentdesk 迁移版'],
    description: '下载 AgentDesk v0.2.7 公开通用迁移版的 Apple Silicon DMG 或 Windows x64 EXE。',
    openAction: { type: 'select-release', value: 'agentDesk' },
  },
  {
    id: 'release-profit',
    label: '利润助手下载',
    theme: 'orbit',
    keywords: ['下载利润助手', '利润助手下载', '利润助手 windows', '利润助手 exe', 'android apk', '安卓 apk', 'apk', '记账下载'],
    description: '这里提供利润助手旧版本地 macOS 安装包和 Android APK，以及 Windows 构建记录。',
    openAction: { type: 'select-release', value: 'profit' },
  },
  {
    id: 'release-secretary',
    label: 'Dazzle Secretary 下载',
    theme: 'orbit',
    keywords: ['secretary 下载', '名单工具下载', 'ocr 工具下载', 'windows zip'],
    description: '这里提供 Secretary 的 macOS、Windows 和 Android 包。',
    openAction: { type: 'select-release', value: 'secretary' },
  },
  {
    id: 'release-mailweek',
    label: 'Mailweek 发行节点',
    theme: 'orbit',
    keywords: ['mailweek dmg', 'mailweek 下载', '邮件工具', '邮件 agent', 'ollama 邮件'],
    description: '这里介绍 Mailweek v0.3.3 的全局快捷预设、运行要求、安全边界和 macOS DMG 下载。',
    openAction: { type: 'select-release', value: 'mailweek' },
  },
  {
    id: 'release-tokenBar',
    label: 'TokenBar 发行节点',
    theme: 'orbit',
    keywords: ['tokenbar dmg', 'tokenbar zip', 'tokenbar windows', 'tokenbar 下载', 'codex token', 'token 统计', '菜单栏工具', '系统托盘', 'win-x64', '便携版'],
    description: '这里介绍 TokenBar v0.1.0 的原始 usage 计量、本地隐私边界、系统要求，以及 Apple Silicon DMG 和 Windows x64 便携版 ZIP 下载。',
    openAction: { type: 'select-release', value: 'tokenBar' },
  },
  {
    id: 'release-multiAgentWorkspace',
    label: '多 Agent Workspace Skill',
    theme: 'orbit',
    keywords: ['多 agent skill', 'multi-agent workspace', 'codex skill', 'orchestrator', 'worktree', 'skill zip', '下载 skill'],
    description: '这里介绍 Universal Codex Multi-Agent Workspace 的项目发现、强制分派、独立 worktree、线程初始化、行为证据校验和 ZIP 下载。',
    openAction: { type: 'select-release', value: 'multiAgentWorkspace' },
  },
  {
    id: 'release-download-primary',
    label: '主下载按钮',
    theme: 'orbit',
    keywords: ['下载按钮', '主下载', 'dmg', 'zip', '下载安装包', '下载 skill'],
    description: '主下载按钮会跟随当前选中的发行节点变化。',
  },
  {
    id: 'release-checksum',
    label: 'SHA-256 校验',
    theme: 'orbit',
    keywords: ['sha', 'sha256', '校验', '哈希', '安全'],
    description: '下载后可以用这里的 SHA-256 校验文件完整性。',
  },
  {
    id: 'release-diagnostics',
    label: '发行诊断控制',
    theme: 'orbit',
    keywords: ['诊断', '扫描', 'ping', '轨道通信', '重力'],
    description: '这是发行页的轨道通信诊断和重力标定交互。',
  },
  {
    id: 'theme-signal',
    label: '联系与共创',
    theme: 'signal',
    keywords: ['联系', '留言', '邮箱', '共创', '合作', 'signal', '联系你'],
    description: '这里可以了解适合联系的事项并发送消息。',
  },
  {
    id: 'signal-open-channels',
    label: '适合联系的事情',
    theme: 'signal',
    keywords: ['适合联系', '合作', '项目', '问题', '咨询'],
    description: '这里说明哪些类型的消息最适合发来。',
  },
  {
    id: 'signal-boundaries',
    label: '联系边界',
    theme: 'signal',
    keywords: ['边界', '说明', '不适合', '提前说明'],
    description: '发送消息前可以先看这里的边界说明。',
  },
  {
    id: 'signal-contact-info',
    label: '联系响应说明',
    theme: 'signal',
    keywords: ['邮箱', '回复', '24 小时', '响应'],
    description: '这里说明表单会直达邮箱以及大致回复节奏。',
  },
  {
    id: 'contact-name',
    label: '姓名输入',
    theme: 'signal',
    keywords: ['姓名', '名字', 'name'],
    description: '从这里填写你的名字。',
    openAction: { type: 'focus-field', value: 'contact-name' },
  },
  {
    id: 'contact-email',
    label: '邮箱输入',
    theme: 'signal',
    keywords: ['邮箱', 'email', '你的邮箱'],
    description: '这里填写回复用邮箱。',
    openAction: { type: 'focus-field', value: 'contact-email' },
  },
  {
    id: 'contact-message',
    label: '消息输入',
    theme: 'signal',
    keywords: ['消息', '留言', 'message', '告诉我'],
    description: '这里写下具体想法或问题。',
    openAction: { type: 'focus-field', value: 'contact-message' },
  },
  {
    id: 'signal-submit',
    label: '发送按钮',
    theme: 'signal',
    keywords: ['发送', '提交', 'launch', 'transmission'],
    description: '填写完成后，从这里发射信号。',
  },
];

export const petPrompts: GuideMessage[] = [
  { id: 'home-1', theme: 'HOME', mood: 'curious', text: '我可以带你看作品、找下载，或者直接跳到联系表单。' },
  { id: 'identity-1', theme: 'identity', mood: 'idle', text: '这里有身份模块、获奖证书和当前任务。想看哪一块？' },
  { id: 'creations-1', theme: 'creations', mood: 'idle', text: '作品档案可以搜索，也可以让我直接打开某个项目详情。' },
  { id: 'stack-1', theme: 'stack', mood: 'idle', text: '技能星图支持拖拽和缩放。我可以帮你找 Electron、Nexent 或微信小程序节点。' },
  { id: 'orbit-1', theme: 'orbit', mood: 'idle', text: '试试“AgentDesk EXE”或“多 Agent Skill ZIP”，我会打开对应的发行节点。' },
  { id: 'signal-1', theme: 'signal', mood: 'idle', text: '联系页在这里。需要的话我可以帮你定位到邮箱或消息输入框。' },
  { id: 'success', mood: 'success', text: '定位完成。扫描框闪过的地方就是目标区域。' },
  { id: 'fail', mood: 'curious', text: '我暂时没匹配到那个目标。可以试试“看作品”“找下载”“联系我”。' },
];
