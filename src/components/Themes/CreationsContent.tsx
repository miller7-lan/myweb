import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { Activity, ArrowRight, Bot, Calculator, ChartNoAxesColumnIncreasing, Cpu, Eye, FolderSearch, HeartPulse, MailSearch, Moon, Network, Route, Search, SearchCode, Terminal, Wifi, Workflow, X, type LucideIcon } from 'lucide-react';
import { useGalaxyStore } from '../../store/useGalaxyStore';
import type { DownloadableReleaseKey } from '../../data/releases';
import { visibleBySort, type CreationAddon } from '../../data/siteContent';
import { useSiteContent } from '../../utils/useSiteContent';

type Project = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  desc: string;
  requirements: string[];
  problem: string;
  design: string[];
  techStack: string[];
  highlights: string[];
  releaseTarget?: DownloadableReleaseKey;
};

const projects: Project[] = [
  {
    title: 'AgentDesk',
    subtitle: '多 Agent 编程工作台 · macOS / Windows',
    icon: Terminal,
    desc: '在 macOS 和 Windows 桌面工作台中连接 Codex、Claude Code、Grok Build 和 Antigravity，让它们在获准访问的本机项目上协作。GitHub 源码已更新到 0.11.4，项目仍在持续开发与自用验证。',
    requirements: [
      '独立保存各模型会话，流式展示回复与工具执行',
      '允许用户接管和交还同一个交互式终端',
      '按任务类型设置成员顺序和模型，跟踪规划、开发、审查与验收进度',
    ],
    problem: '让多个编程助手围绕同一个代码仓库协作，同时让用户看得到执行过程、能接管终端、能审核改动。',
    design: [
      'Electron 客户端通过本机 Bridge 访问授权文件和工具链，远端服务管理模型会话与任务调度',
      '用 node-pty 和 xterm.js 呈现共享终端，支持重连、调整尺寸和中断命令',
      '用 Git worktree 隔离群聊任务，验证后的补丁经用户确认再应用到本机项目',
      '断网时暂停需要本机的步骤，恢复连接后接续任务。客户端更新支持断点续传',
    ],
    techStack: ['JavaScript', 'Electron', 'Node.js', 'node-pty', 'xterm.js', 'Git worktree', 'SSH'],
    highlights: ['自定义分工', '多泳道任务轨迹', '断线接续'],
    releaseTarget: 'agentDesk',
  },
  {
    title: '政务资产认知与可进化决策智能体',
    subtitle: '华为 ICT 大赛团队项目 · V4.0.2 初赛提交版',
    icon: Workflow,
    desc: '以居民身份证换领的公开材料为试点，使用 Nexent、MCP 工具与 Skills 组织跨文档问答，把检索结果、逐条核验和补查接进同一流程。',
    requirements: [
      '从适用范围内的多份材料检索依据，保留可回查的来源',
      '逐条核对答案与引用，依据缺失时补查或停止作答',
      '冻结语料、智能体配置和评测输入，便于团队复现同一版本',
    ],
    problem: '当同一事项的条件和办理规则分散在多份文件时，如何把答案与可核验的具体证据对应起来。',
    design: [
      '将范围判断和初次检索放在作答前，将引用核验、补查和结论取舍放在作答后',
      '为知识条目记录来源和版本，更新候选进入人工复核',
      '为提交版本冻结语料，保留对照评测与复现记录',
    ],
    techStack: ['Python', 'Nexent', 'MCP', 'Skills', 'Pydantic', 'Docker Compose', 'pytest'],
    highlights: ['跨文档检索', '逐条核验', '冻结评测'],
  },
  {
    title: '视觉识别系统 3.0',
    subtitle: 'Awarded Wearable Assistive IoT Device',
    icon: Eye,
    desc: '面向视障与老年群体的胸挂式智能设备项目，以 K210/CanMV 边缘视觉识别为核心，判断前方障碍物，并为雷达距离融合和语音播报预留接口。',
    requirements: [
      '围绕胸挂式辅助设备构建可部署的障碍物识别链路',
      '训练并转换适配 K210 的 YOLO2 Tiny kmodel',
      '识别目标聚焦为单类 obstacle，降低边缘设备推理负担',
      '在计算机设计大赛场景中说明物联网应用价值和后续设备协同方案',
    ],
    problem: '把“能不能提前感知障碍物”这个真实辅助场景，拆成可训练、可部署、可展示的边缘视觉与物联网设备方案。',
    design: [
      '用单类 obstacle 降低标注和推理复杂度',
      '把训练、模型转换和设备端脚本拆成可复现文档',
      '为胸挂式硬件形态、雷达距离融合与扬声器播报预留后续接口',
    ],
    techStack: ['Python', 'YOLO2 Tiny', 'K210', 'CanMV', 'IoT', 'Assistive Tech'],
    highlights: ['省级赛二等奖', '边缘视觉', '胸挂式设备'],
  },
  {
    title: 'Dazzle Secretary Pro',
    subtitle: '团支部名单核查工具',
    icon: Bot,
    desc: '从群接龙、OCR 文本或 Excel 粘贴内容中识别已完成人员，自动生成未完成名单、完成率和提醒话术。',
    requirements: [
      '支持班团支书和年团支书两种底册模式',
      '通过底册匹配、Ollama 解析和 OCR 识别处理不同输入来源',
      '对 OCR 疑似错字姓名做模糊修正，并输出可复制提醒话术',
    ],
    problem: '把团支书反复核对名单、截图识别、催办提醒的手工流程变成一套可复用工具。',
    design: [
      '按班级/年级身份拆分底册，避免不同使用者的数据混在一起',
      '用直接匹配、AI 解析和 OCR 兜底覆盖不同输入质量',
      '结果直接生成完成率和提醒话术，减少二次整理',
    ],
    techStack: ['Python', 'Streamlit', 'PaddleOCR', 'Tesseract', 'Ollama', 'pandas'],
    highlights: ['OCR 识别', 'AI 解析', '名单核查'],
    releaseTarget: 'secretary',
  },
  {
    title: '爬虫小程序',
    subtitle: 'PyQt Request Playground',
    icon: SearchCode,
    desc: '一个轻量桌面请求工具，支持输入网址、选择 GET/POST、填写 JSON 参数，并在界面中预览响应内容。',
    requirements: [
      '加载 Qt Designer 生成的本地 UI 文件',
      '支持 GET 和 POST 请求，并带基础 User-Agent',
      '对空 URL、JSON 格式错误和请求异常提供界面提示',
    ],
    problem: '用一个桌面小工具快速验证接口请求，避免每次都切换到命令行或写临时脚本。',
    design: [
      '界面和请求逻辑分离，UI 文件由 Qt Designer 维护',
      '对 GET/POST、JSON 参数和响应预览做最小闭环',
      '把错误直接反馈到界面，降低调试中断感',
    ],
    techStack: ['Python', 'PyQt6', 'requests', 'JSON', 'Qt Designer'],
    highlights: ['桌面 GUI', 'HTTP 请求', '异常反馈'],
  },
  {
    title: '利润助手',
    subtitle: '离线优先账本 · 桌面 / Android',
    icon: Calculator,
    desc: '家庭利润记账工具，提供分类录入、利润公式、趋势看板与报表导出。最新源码的 Windows 和 Android 端支持离线记账，联网后可通过自建服务同步。',
    requirements: [
      '通过 SQLite 保留本地账本，支持桌面与 Android 互相导入账本',
      '支持自定义一级/二级分类、可配置利润公式和 Excel 报表导出',
      '联网后同步每日账目、分类和公式，保留被覆盖版本以便追溯',
    ],
    problem: '把零散表格变成桌面和手机都能使用的账本，降低重复录入和手动传文件的成本。',
    design: [
      '桌面端使用 PySide6 和 openpyxl，Android 端以 Kotlin 和 Jetpack Compose 提供原生交互',
      '自建 Python 同步服务通过 HTTPS 同步，按日处理冲突并记录历史版本',
      '用跨端测试核对公式规则，Windows 构建在 GitHub Actions 中运行测试和打包自检',
    ],
    techStack: ['Python', 'PySide6', 'openpyxl', 'Kotlin', 'Jetpack Compose', 'SQLite', 'GitHub Actions'],
    highlights: ['离线记账', '可选跨端同步', '公式规则一致性'],
    releaseTarget: 'profit',
  },
  {
    title: '智能照护小程序',
    subtitle: '微信小程序 · 交互原型',
    icon: HeartPulse,
    desc: '面向家属的照护工具原型，集中展示照护对象、服药记录和 SOS 提醒，覆盖新增对象、历史记录和照护设置等流程。',
    requirements: [
      '按照护对象组织提醒、历史和联系人',
      '预览语音提醒、设备配对及 SOS 处理流程',
      '为后续接入后端和硬件约定数据结构与 API',
    ],
    problem: '在接入药盒和告警设备之前，先验证家属从收到提醒到查看状态、联系照护对象的操作流程。',
    design: [
      '用微信原生组件实现总览、服药记录和告警等页面',
      '以模拟记录、设备和通话预览关键交互',
      '维护前端、后端和数据库的接口文档，供后续联调',
    ],
    techStack: ['微信小程序', 'JavaScript', 'WXML', 'WXSS'],
    highlights: ['照护总览', '提醒与告警', 'API 契约'],
  },
  {
    title: 'Tokens Monitor',
    subtitle: 'Multi-model Token Monitoring',
    icon: Activity,
    desc: '面向多模型调用的 token 消耗实时监测工具，后端提供仪表盘、日志和 WebSocket 推送，桌面启动器自动打开本地 Dashboard。',
    requirements: [
      '本地启动 FastAPI 服务并自动创建 SQLite 数据库',
      '通过 WebSocket 向仪表盘实时推送 token 消耗与事件状态',
      '桌面启动器自动寻找可用端口并打开浏览器 Dashboard',
    ],
    problem: '把多模型使用时分散、不可见的 token 消耗变成可观察、可回放、可预警的数据面板。',
    design: [
      '后端按 dashboard、logs、websocket 拆分路由职责',
      '数据默认落在用户 Application Support，避免污染项目目录',
      '启动器自动处理端口冲突，让工具更接近普通桌面应用体验',
    ],
    techStack: ['Python', 'FastAPI', 'Uvicorn', 'SQLAlchemy', 'SQLite', 'WebSocket'],
    highlights: ['实时监测', '本地仪表盘', 'Token 成本'],
  },
  {
    title: 'TokenBar',
    subtitle: 'Native Codex Token Usage · macOS Menu Bar / Windows Tray',
    icon: ChartNoAxesColumnIncreasing,
    desc: '原生 macOS 菜单栏与 Windows 系统托盘 Token 统计工具，从本机 Codex sessions 的实际 usage 增量汇总今日、当前自然周和当前自然月消耗；Windows 版还能读取当前 ChatGPT 套餐的 Codex 实时额度。',
    requirements: [
      '区分输入、缓存输入、输出和推理输出，避免子集重复计入总量',
      '以累计 usage 差额和单次 usage 检查点保证重复扫描幂等',
      '用中文弹窗展示今日明细、本周柱形图与本月日历热力格',
      'Windows 版通过本机已登录的 codex app-server 读取额度，不复制 auth.json、访问令牌或账户资料',
      '只在本机保存汇总索引，不保存对话正文；本地 Token 统计无需联网或 API Key',
    ],
    problem: 'Codex 会写入准确的 Token usage，但日常使用中缺少一个不打断工作流、又能按自然日期查看趋势的本地入口。',
    design: [
      '用 SwiftUI MenuBarExtra 和 LSUIElement 构建无 Dock 图标的 380×500 菜单栏弹窗',
      '以 SQLite 记录文件偏移、inode、当前模型和累计检查点，同时保留已统计历史',
      '用 FSEvents 防抖监听日志追加，配合 60 秒轻量校对保持数据更新',
      '通过 UsageProvider 适配器边界为 Claude、Gemini 等后续数据源预留扩展位',
      'Windows x64 版使用 .NET 10 自包含发布，便携 ZIP 解压后可直接运行',
    ],
    techStack: ['Swift 6', 'SwiftUI', 'AppKit', '.NET 10', 'SQLite', 'FSEvents', 'SMAppService'],
    highlights: ['原始 Usage', '跨平台常驻', 'Windows 实时额度'],
    releaseTarget: 'tokenBar',
  },
  {
    title: 'Mailweek',
    subtitle: 'Local Read-only Email Agent · macOS CLI',
    icon: MailSearch,
    desc: '本地、只读的邮件审查 Agent，通过 IMAP 与本机 Ollama 把一周邮件整理成可筛选的优先级登记簿，让重要邮件、待回复事项和截止日期先被看见。',
    requirements: [
      '支持 QQ、Gmail、Outlook、iCloud、网易及自定义 IMAP 账户',
      '按 P0–P4、是否需要行动、截止时间和主题生成稳定登记簿',
      '自适应终端信息层级，并以 Mac 数字键 1 / 2 / 3 联动全局快捷预设',
      '在终端内完成账户切换、筛选、详情查看和自然语言审查',
      '提供稳定 JSON 命令与合成质量套件，便于自动化和准确度回归',
    ],
    problem: '邮件数量增加后，账户安全、项目回复和正式账单容易被营销与通知淹没；同时又不希望把完整邮箱交给云端服务处理。',
    design: [
      '所有 IMAP 文件夹以 readonly 打开，正文使用 BODY.PEEK，工具表不提供发送、删除、移动或标记能力',
      '按任务只暴露 3–5 个带类型工具，由宿主固定邮件身份、校验结构并隔离账户、文件夹和 UID',
      '4B 负责逐封分类，输出不完整时由 9B 自动复核；11 类合成用例作为准确度门禁',
      '仅缓存进程内邮件元数据，正文、模型思维和审查结果在退出后清除且不落盘',
    ],
    techStack: ['Python', 'Typer', 'Rich', 'IMAPClient', 'Ollama', 'Pydantic', 'macOS Keychain'],
    highlights: ['本地只读', '1 / 2 / 3 全局快捷', '4B→9B 复核'],
    releaseTarget: 'mailweek',
  },
  {
    title: 'DevEnv Master',
    subtitle: '全局虚拟环境管理',
    icon: FolderSearch,
    desc: '扫描多个代码根目录，识别 Python、Node.js、Rust、C++ 项目和环境目录，辅助清理本地开发环境占用。',
    requirements: [
      '按语言识别项目、依赖文件和环境目录',
      '汇总环境大小、活跃时间和缺失环境状态',
      '提供 dry-run 深度清理，避免误删前没有预览',
    ],
    problem: '解决本机长期开发后虚拟环境、node_modules、构建缓存散落各处且难以判断是否还能删除的问题。',
    design: [
      '用规则表统一描述不同语言的项目特征和环境目录',
      '并行扫描多个根目录，按语言聚合项目状态',
      '清理前自动生成环境说明或进入 dry-run，给危险操作加缓冲',
    ],
    techStack: ['Python', 'Streamlit', 'pathlib', 'concurrent.futures', 'CLI'],
    highlights: ['环境扫描', '磁盘清理', '开发工具'],
  },
  {
    title: '本机检测',
    subtitle: 'macOS Floating System Monitor',
    icon: Cpu,
    desc: 'macOS 原生悬浮检测工具，实时查看 CPU、内存、网络、热状态和代理出口 IP，用轻量窗口承载本机状态。',
    requirements: [
      '实时采集 CPU、内存、网络速率与系统热状态',
      '以悬浮窗口展示关键指标，适合长时间任务旁路观察',
      '提供代理出口 IP 查询和本机运行状态快速判断',
    ],
    problem: '把 Activity Monitor、网络测速和代理出口确认这些分散动作收束成一个随手可看的本机状态面板。',
    design: [
      '使用 SwiftUI/AppKit 构建 macOS 原生 LSUIElement 应用',
      '按 MetricCollector 拆分采集职责，降低指标扩展成本',
      '用本地采集优先的方式减少常驻工具对系统的额外负担',
    ],
    techStack: ['Swift', 'SwiftUI', 'AppKit', 'Combine', 'Mach API', 'URLSession'],
    highlights: ['系统监测', '悬浮窗口', 'macOS 原生'],
    releaseTarget: 'localMonitor',
  },
  {
    title: '防待机工具集',
    subtitle: 'macOS / Windows Keep Awake',
    icon: Moon,
    desc: '为 macOS 和 Windows 分别实现的防熄屏待机工具，用于长时间下载、演示、编译或监控场景。',
    requirements: [
      '支持一直保持唤醒或按自定义时长倒计时',
      '停止或退出时恢复系统默认电源行为',
      'Windows 版本支持托盘常驻、快捷时长和安全退出',
    ],
    problem: '让长时间任务不再被系统睡眠或熄屏打断，同时避免永久修改系统电源计划。',
    design: [
      'macOS 版本使用系统 caffeinate，轻量且不改系统配置',
      'Windows 版本调用 SetThreadExecutionState，按运行状态临时声明唤醒需求',
      '把倒计时、无限保持、托盘退出都收束到明确的开始/停止状态机',
    ],
    techStack: ['Swift', 'caffeinate', 'C#', '.NET 8', 'WPF', 'Win32 API'],
    highlights: ['防熄屏', '跨平台', '托盘常驻'],
  },
  {
    title: '代理路线控制台',
    subtitle: 'Proxy Route Control',
    icon: Route,
    desc: 'macOS 原生代理与下载路线分析工具，管理本机代理端口、目标域名测速，并可生成直连/代理下载命令。',
    requirements: [
      '检测 Shadowrocket HTTP、SOCKS 等本机代理端口状态',
      '对 GitHub、npm、PyPI、Google AI 等目标做直连/代理测速',
      '接入 Gemini 或本地规则生成下载路线和终端命令',
    ],
    problem: '面对不同下载源和代理节点时，减少手动试错，快速判断应该直连、走代理还是换节点。',
    design: [
      '用 Swift/AppKit 构建原生桌面控制台，减少 WebView 依赖',
      '测速结果与端口状态共同输入 AI Advisor，输出可执行但不改全局配置的建议',
      'API Key 使用钥匙串保存，下载动作前弹窗确认',
    ],
    techStack: ['Swift', 'AppKit', 'URLSession', 'Keychain', 'Gemini API', 'curl/aria2c'],
    highlights: ['代理测速', 'AI 路由', '下载命令'],
  },
  {
    title: '内网穿透控制台',
    subtitle: 'Intranet Tunnel UI',
    icon: Network,
    desc: '用于管理本地端口公网映射的桌面控制台，支持保存目标服务、启动隧道、复制公网访问地址。',
    requirements: [
      '将 Vue 前端打包进 pywebview 桌面壳',
      '支持配置目标端口、工作目录、启动命令和服务商',
      '管理 Cloudflare Tunnel、Pinggy 等隧道生命周期',
    ],
    problem: '把临时公开本地 Web 服务这件事从命令行流程变成可保存、可复用、可视化的控制台。',
    design: [
      '桌面端内置静态服务器托管 SPA，避免额外部署前端',
      '目标配置写入用户目录，便于重复启动常用服务',
      '系统 API 同时负责目标校验、进程管理、隧道启动和设置持久化',
    ],
    techStack: ['Vue 3', 'Element Plus', 'Vite', 'Python', 'pywebview', 'PyInstaller'],
    highlights: ['内网穿透', '桌面控制台', '服务编排'],
    releaseTarget: 'tunnel',
  },
  {
    title: 'Windows 校园网自连工具',
    subtitle: 'wificonnect · Windows 开机联网',
    icon: Wifi,
    desc: 'Windows 开机时自动连接已配置的校园 Wi-Fi，并用用户自己的账号完成门户登录，让机器可以在登录界面联网。',
    requirements: [
      '在用户登录前由 Windows 计划任务启动',
      '先检查目标 Wi-Fi 和实际联网状态，再执行登录',
      '断网时限时重试，联网或超时即退出',
    ],
    problem: '让无人值守的 Windows 电脑在重启后恢复校园网连接，减少必须到现场登录的情况。',
    design: [
      '用 PowerShell 注册任务并限制配置目录的访问权限',
      '日志仅记录步骤、结果和耗时，测试使用模拟响应',
      '用 PyInstaller 打包为可由计划任务启动的 EXE',
    ],
    techStack: ['Python', 'requests', 'PowerShell', 'Windows 任务计划程序', 'PyInstaller'],
    highlights: ['开机自连', '限时重试', '受保护的配置目录'],
  },
];

const projectGuideIds: Record<string, string> = {
  AgentDesk: 'project-agentdesk',
  '政务资产认知与可进化决策智能体': 'project-huawei-ict',
  '智能照护小程序': 'project-smart-care',
  'Windows 校园网自连工具': 'project-wificonnect',
  '视觉识别系统 3.0': 'project-vision',
  'Dazzle Secretary Pro': 'project-secretary',
  '利润助手': 'project-profit',
  'TokenBar': 'project-tokenbar',
  'Mailweek': 'project-mailweek',
  '本机检测': 'project-monitor',
  '内网穿透控制台': 'project-tunnel',
};

const ProjectDetailBubble: React.FC<{
  project: Project | null;
  onClose: () => void;
  onOpenRelease: (target: NonNullable<Project['releaseTarget']>) => void;
}> = ({ project, onClose, onOpenRelease }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (project && containerRef.current) {
      gsap.fromTo(containerRef.current,
        { opacity: 0, scale: 0.95, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'power4.out' }
      );

      gsap.fromTo(containerRef.current.querySelectorAll('.stagger-item'),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power3.out', delay: 0.1 }
      );
    }
  }, [project]);

  if (!project) return null;

  const handleClose = () => {
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.3,
        ease: 'power3.inOut',
        onComplete: onClose,
      });
    } else {
      onClose();
    }
  };

  const Icon = project.icon;

  return createPortal(
    <div className="fixed inset-0 z-[160] flex items-center justify-center pointer-events-none px-4">
      <div className="project-detail-backdrop absolute inset-0 pointer-events-auto" onClick={handleClose} />

      <div
        ref={containerRef}
        className="hud-panel relative w-[calc(100vw-32px)] md:w-[600px] max-h-[75vh] flex flex-col rounded-[28px] p-6 md:p-8 pointer-events-auto overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        data-guide-id="project-detail"
        style={{
          ['--theme-color' as string]: '#93c5fd',
          ['--hud-x' as string]: '92%',
          ['--hud-y' as string]: '8%',
        }}
      >
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors duration-300 z-10"
          aria-label="关闭项目详情"
        >
          <X size={18} />
        </button>

        <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col space-y-5">
          <div className="stagger-item pr-8">
            <div className="hud-kicker mb-4">
              <span className="hud-dot" />
              <span>PROJECT BLACK BOX</span>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/[0.08] flex items-center justify-center mb-5 shadow-[0_0_32px_rgba(147,197,253,0.1)]">
              <Icon size={26} className="text-gray-100" />
            </div>
            <h2 className="text-2xl font-light text-gray-100 tracking-widest mb-1">{project.title}</h2>
            <div className="text-sm text-gray-400 tracking-wide">{project.subtitle}</div>
          </div>

          <p className="stagger-item text-xs text-gray-300 font-light leading-relaxed border-l-2 border-white/10 pl-3 py-1">
            {project.desc}
          </p>

          <div className="stagger-item pt-2">
            <h4 className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">需求 · Requirements</h4>
            <ul className="space-y-1.5">
              {project.requirements.map((item) => (
                <li key={item} className="text-xs text-gray-400 font-light flex items-start">
                  <span className="text-gray-600 mr-2 text-[10px] mt-0.5">■</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="stagger-item pt-2 border-t border-white/5">
            <h4 className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">解决问题 · Problem Solved</h4>
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="stagger-item pt-2 border-t border-white/5">
            <h4 className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">关键设计 · Key Design</h4>
            <ul className="space-y-1.5">
              {project.design.map((item) => (
                <li key={item} className="text-xs text-gray-400 font-light flex items-start">
                  <span className="text-gray-600 mr-2">›</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="stagger-item pt-2 border-t border-white/5">
            <h4 className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">技术栈 · Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="text-[11px] text-gray-300 bg-white/5 border border-white/[0.05] px-2 py-1 rounded-md tracking-wide">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="stagger-item pt-2 border-t border-white/5">
            <h4 className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">亮点 · Highlights</h4>
            <div className="flex flex-wrap gap-2">
              {project.highlights.map((highlight) => (
                <span key={highlight} className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-md">
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          {project.releaseTarget && (
            <div className="stagger-item pt-2 border-t border-white/5">
              <button
                type="button"
                onClick={() => onOpenRelease(project.releaseTarget!)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-black text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                <span>查看发行页面</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

const CreationCard: React.FC<{ project: Project; index: number; copy: boolean; onOpen: () => void }> = ({ project, index, copy, onOpen }) => {
  const Icon = project.icon;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="creation-card creation-strip-card scan-card group min-h-[23rem] text-left p-7 md:p-8 backdrop-blur-md focus:outline-none"
      data-guide-id={copy ? undefined : projectGuideIds[project.title]}
      aria-hidden={copy || undefined}
      tabIndex={copy ? -1 : undefined}
      style={{ ['--theme-color' as string]: '#93c5fd' }}
    >
      <div className="absolute right-6 top-6 text-[10px] font-light tracking-[0.24em] text-gray-600 transition-colors group-hover:text-blue-200/70">
        FILE {String(index + 1).padStart(2, '0')}
      </div>

      <div className="relative text-gray-100 mb-7 bg-white/5 w-16 h-16 flex items-center justify-center rounded-2xl border border-white/[0.08] shadow-[inset_0_0_24px_rgba(255,255,255,0.03),0_0_28px_rgba(147,197,253,0.08)] transition-transform duration-300 group-hover:scale-105">
        <Icon size={30} />
      </div>

      <div className="relative">
        <div className="hud-kicker mb-3">
          <span className="hud-dot opacity-80" />
          <span>MISSION LOG</span>
        </div>
        <h3 className="text-2xl text-white font-light tracking-wide mb-2">
          {project.title}
        </h3>
        <div className="text-xs text-gray-500 tracking-widest uppercase mb-4">
          {project.subtitle}
        </div>

        <p className="text-gray-400 font-light leading-relaxed mb-8 min-h-[96px]">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.highlights.map((tag) => (
            <span key={tag} className="hud-chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
};

/*
 * One row of the creations archive, drifting slowly sideways in a loop
 * (direction -1 is to the left). The set of cards is drawn twice so the
 * loop has no seam; the copy is hidden from screen readers and the tab
 * order. It stops while hovered, focused or `paused`, and can be dragged.
 * A set that fits on screen (a short search result) stands still, centred.
 */
const stripSpeed = { desktop: 28, mobile: 20 }; // px per second

const CreationStrip: React.FC<{
  direction: -1 | 1;
  paused: boolean;
  count: number;
  renderSet: (copy: boolean) => React.ReactNode;
}> = ({ direction, paused, count, renderSet }) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [looping, setLooping] = useState(false);
  const pausedRef = useRef(paused);
  const motion = useRef({ offset: 0, hover: false, focus: false, visible: true, drag: null as null | { x: number; offset: number; moved: boolean }, suppressClick: false });

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Loop only when one set is wider than the strip.
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const measure = () => {
      const cards = track.children as HTMLCollectionOf<HTMLElement>;
      const lastCard = cards[count - 1];
      if (!lastCard) return;
      const setWidth = lastCard.offsetLeft + lastCard.offsetWidth - cards[0].offsetLeft;
      setLooping(setWidth > viewport.clientWidth + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [looping, count]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const state = motion.current;
    if (!looping) {
      state.offset = 0;
      gsap.set(track, { clearProps: 'transform' });
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const visibility = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
    });
    visibility.observe(viewport);

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const cards = track.children as HTMLCollectionOf<HTMLElement>;
      // One set plus the gap before the copy.
      const setWidth = cards[count] ? cards[count].offsetLeft - cards[0].offsetLeft : 0;
      const still = reduced || state.hover || state.focus || state.drag || pausedRef.current || !state.visible || document.hidden;
      if (!still) {
        const speed = window.innerWidth <= 768 ? stripSpeed.mobile : stripSpeed.desktop;
        state.offset += direction * speed * dt;
      }
      if (setWidth > 0) {
        // Keep the offset in (-setWidth, 0] so the copy always fills the gap.
        state.offset = ((state.offset % setWidth) - setWidth) % setWidth;
      }
      track.style.transform = `translate3d(${state.offset}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
    };
  }, [looping, direction, count]);

  const onPointerDown = (event: React.PointerEvent) => {
    if (!looping || (event.pointerType === 'mouse' && event.button !== 0)) return;
    motion.current.drag = { x: event.clientX, offset: motion.current.offset, moved: false };
  };
  const onPointerMove = (event: React.PointerEvent) => {
    const drag = motion.current.drag;
    if (!drag) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 5) {
      drag.moved = true;
      viewportRef.current?.setPointerCapture(event.pointerId);
    }
    if (drag.moved) motion.current.offset = drag.offset + dx;
  };
  const endDrag = () => {
    const drag = motion.current.drag;
    motion.current.drag = null;
    if (drag?.moved) {
      // The click that ends a drag shouldn't open a card.
      motion.current.suppressClick = true;
      window.setTimeout(() => { motion.current.suppressClick = false; }, 0);
    }
  };

  // Bring a card reached with Tab fully into view.
  const onFocus = (event: React.FocusEvent) => {
    motion.current.focus = true;
    const viewport = viewportRef.current;
    if (!looping || !viewport) return;
    const box = viewport.getBoundingClientRect();
    const card = (event.target as HTMLElement).getBoundingClientRect();
    if (card.left < box.left + 16) motion.current.offset += box.left + 24 - card.left;
    else if (card.right > box.right - 16) motion.current.offset -= card.right - box.right + 24;
  };

  return (
    <div
      ref={viewportRef}
      className={`creation-strip ${looping ? 'is-looping' : 'is-still'}`}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') motion.current.hover = true; }}
      onPointerLeave={() => { motion.current.hover = false; }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClickCapture={(event) => {
        if (motion.current.suppressClick) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      onFocus={onFocus}
      onBlur={() => { motion.current.focus = false; }}
    >
      <div ref={trackRef} className="creation-strip-track">
        {renderSet(false)}
        {looping && renderSet(true)}
      </div>
    </div>
  );
};

export const CreationsContent: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const siteContent = useSiteContent();
  const setActiveTheme = useGalaxyStore((state) => state.setActiveTheme);
  const dynamicProjects = useMemo(
    () => visibleBySort<CreationAddon>(siteContent.creationAddons).map<Project>((addon) => ({
      title: addon.title,
      subtitle: addon.subtitle || 'Portfolio Addon',
      icon: FolderSearch,
      desc: addon.description,
      requirements: ['后台补充作品介绍，可实时更新展示。'],
      problem: addon.description,
      design: addon.highlights.length ? addon.highlights : ['作为补充作品条目展示，不绑定发行下载页。'],
      techStack: addon.highlights.length ? addon.highlights : ['Portfolio'],
      highlights: addon.highlights.length ? addon.highlights : ['新增作品'],
    })),
    [siteContent.creationAddons],
  );
  const allProjects = useMemo(() => [...projects, ...dynamicProjects], [dynamicProjects]);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProjects = normalizedQuery
    ? allProjects.filter((project) => [
      project.title,
      project.subtitle,
      project.desc,
      project.problem,
      ...project.highlights,
      ...project.techStack,
      ...project.requirements,
      ...project.design,
    ].join(' ').toLowerCase().includes(normalizedQuery))
    : allProjects;

  useEffect(() => {
    const preferredProject = window.sessionStorage.getItem('preferredCreationProject');
    if (!preferredProject) {
      return;
    }

    const project = allProjects.find((item) => item.title === preferredProject);
    window.sessionStorage.removeItem('preferredCreationProject');
    if (project) {
      const timer = window.setTimeout(() => setSelectedProject(project), 0);
      return () => window.clearTimeout(timer);
    }
  }, [allProjects]);

  useEffect(() => {
    const handleGuideOpen = (event: WindowEventMap['galaxy-guide-open']) => {
      const action = event.detail.target.openAction;
      if (action?.type !== 'open-project') return;
      const project = allProjects.find((item) => item.title === action.value);
      if (project) {
        setSearchQuery('');
        setSelectedProject(project);
      }
    };

    window.addEventListener('galaxy-guide-open', handleGuideOpen);
    return () => window.removeEventListener('galaxy-guide-open', handleGuideOpen);
  }, [allProjects]);

  const openReleasePage = (target: NonNullable<Project['releaseTarget']>) => {
    window.sessionStorage.setItem('preferredOrbitTab', target);
    setSelectedProject(null);
    setActiveTheme('orbit');
  };

  return (
    <div className="w-full relative">
      <div className="section-heading mb-12">
        <div className="hud-kicker mb-4">
          <span className="hud-dot" />
          <span>CREATIONS ARCHIVE</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-4">精选作品</h2>
        <p className="text-lg md:text-xl text-gray-400 font-light">探索各项目的实现与设计取舍，在项目详情中查看软件发行。</p>
      </div>

      <div className="hud-panel mb-8 flex flex-col gap-4 rounded-3xl p-4 md:flex-row md:items-center md:justify-between" data-guide-id="creations-search">
        <label className="relative flex min-h-12 flex-1 items-center">
          <Search size={18} className="absolute left-4 text-gray-500" />
          <input
            type="search"
            aria-label="搜索作品"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="搜索项目、技术栈、关键词..."
            className="hud-search"
          />
        </label>
        <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em] text-gray-500 md:justify-end">
          <span>{filteredProjects.length} / {allProjects.length} Files</span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="rounded-full border border-white/10 px-3 py-2 text-gray-400 transition-colors hover:border-white/20 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="creation-strips">
          {[0, 1].map((row) => {
            const items = filteredProjects
              .map((project, index) => ({ project, index }))
              .filter(({ index }) => index % 2 === row);
            if (items.length === 0) return null;
            return (
              <CreationStrip
                key={row}
                direction={row === 0 ? -1 : 1}
                paused={selectedProject !== null}
                count={items.length}
                renderSet={(copy) => items.map(({ project, index }) => (
                  <CreationCard
                    key={project.title}
                    project={project}
                    index={index}
                    copy={copy}
                    onOpen={() => setSelectedProject(project)}
                  />
                ))}
              />
            );
          })}
        </div>
      ) : (
        <div className="hud-panel flex min-h-[18rem] flex-col items-center justify-center rounded-3xl p-8 text-center">
          <Search size={30} className="mb-4 text-gray-500" />
          <div className="hud-kicker mb-3">
            <span className="hud-dot" />
            <span>NO MATCHING FILES</span>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-gray-400">
            没有找到匹配的项目。可以试试搜索 Python、AI、桌面、代理、OCR、Token 等关键词。
          </p>
        </div>
      )}

      <ProjectDetailBubble
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenRelease={openReleasePage}
      />
    </div>
  );
};
