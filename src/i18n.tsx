import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Language = 'zh' | 'en';
export type Theme = 'Light' | 'System' | 'Dark';
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (text: string) => string };
type ThemeContextValue = { theme: Theme; setTheme: (theme: Theme) => void };

const zh: Record<string, string> = {
  'Workspace': '工作区', 'Development': '开发配置', 'Capabilities': '扩展能力', 'System': '系统',
  'Workspaces': '工作区', 'Engines': '引擎', 'Models': '模型', 'Projects': '项目', 'Extensions': '扩展', 'Index & Knowledge': '索引与知识库', 'Monitor': '监控', 'Settings': '设置',
  'Select CLI engine': '选择 CLI 引擎', 'Minimize window': '最小化窗口', 'Maximize or restore window': '最大化或还原窗口', 'Close window': '关闭窗口', 'Available in the desktop app': '仅桌面版可用', 'Demo state · v0.5.2': '演示状态 · v0.5.2',
  'Configure model providers, API credentials and model mappings.': '配置模型服务商、API 凭据和模型映射。', 'Provider': '服务商', 'Add Provider': '添加服务商', 'Enabled': '已启用', 'Disabled': '已停用', 'Enable': '启用', 'API Base URL': 'API 基础地址', 'Leave empty to use the default API endpoint': '留空以使用默认 API 地址', 'API Key': 'API 密钥', 'Get API Key': '获取 API 密钥', 'or': '或', 'Use Subscription': '使用订阅', 'Enter API key (stored only in this demo UI)': '输入 API 密钥（仅保存在演示界面内存中）', 'Prototype only — no credentials are sent or persisted.': '仅为原型演示——不会发送或持久化凭据。', 'Show API key': '显示 API 密钥', 'Hide API key': '隐藏 API 密钥', 'Models Mapping': '模型映射', 'Map provider models to engine roles': '将服务商模型映射到引擎角色', 'Default': '默认', 'Fast': '快速', 'Reasoning': '推理', '★ Default': '★ 默认', 'No models configured for this provider.': '此服务商尚未配置模型。', 'Model identifier': '模型标识符', 'Add Model': '添加模型', 'Local prototype state only. Settings and credentials are not saved or transmitted.': '仅为本地原型状态。设置和凭据不会保存或传输。', 'Model parameters': '模型参数', 'demo configuration': '演示配置', 'Done': '完成', 'Context window': '上下文窗口', 'Temperature': '温度', 'Maximum output tokens': '最大输出 Token 数',
  'Organize projects and choose default engine configurations.': '整理项目并选择默认引擎配置。', 'New workspace': '新建工作区', 'Your workspaces': '你的工作区', 'Workspace settings are local demo data.': '工作区设置为本地演示数据。', 'Name': '名称', 'Project count': '项目数', 'Default engine': '默认引擎', 'Last accessed': '最近访问', 'Configure': '配置', 'projects': '个项目', 'Create workspace': '创建工作区', 'Workspace name': '工作区名称', 'Create': '创建', 'Configure workspace': '配置工作区', 'Changes stay in local prototype state.': '更改仅保留在当前原型会话中。', 'Cancel': '取消', 'Save changes': '保存更改', 'Recent activity': '最近活动', 'Recent workspace access (sample data).': '最近的工作区访问记录（示例数据）。', 'opened in OMP CLI': '在 OMP CLI 中打开', 'project configuration updated': '项目配置已更新',
  'Manage external CLI tools used by your workspaces. This is a local UI demo; no CLI is detected or launched.': '管理工作区使用的外部 CLI 工具。这是本地界面演示，不会检测或启动 CLI。', 'Detect engines': '检测引擎', 'Detection is disabled in this frontend-only prototype.': '此纯前端原型未启用检测。', 'Engine inventory': '引擎列表', 'Sample entries · no local system probing': '示例条目 · 不会探测本机系统', 'Detected in demo': '演示中标记为已检测', 'Future integration': '计划后续集成', 'Demo': '演示', 'Future': '后续计划', 'configuration': '配置', 'Primary engine · all values shown are illustrative.': '主引擎 · 所有值均为示例。', 'Future engine placeholder · no compatibility claim.': '未来引擎占位项 · 不代表兼容性承诺。', 'Mock data': '模拟数据', 'Version': '版本', 'Executable path': '可执行文件路径', 'Working directory': '工作目录', 'Environment variables': '环境变量', 'Local editor only — no variables are applied': '仅为本地编辑器内容，不会应用变量', 'Startup options': '启动选项', 'Process status': '进程状态', 'Demo state: running': '演示状态：运行中', 'Not running': '未运行', 'Not verified in prototype': '原型中未验证', 'Stop demo state': '停止演示状态', 'Start demo state': '启动演示状态', 'This button changes only the local demo state.': '此按钮只改变本地演示状态。',
  'Configure local project associations and model profiles.': '配置本地项目关联和模型配置。', 'Add project': '添加项目', 'Project list': '项目列表', 'Project paths and profiles shown here are sample data.': '此处显示的项目路径和配置均为示例数据。', 'Project': '项目', 'Project model profile': '模型配置', 'Updated': '更新时间', 'Edit project': '编辑项目', 'Changes remain in local prototype state.': '更改仅保留在当前原型会话中。', 'Project name': '项目名称', 'Project path': '项目路径', 'Add': '添加', 'Default model profile': '默认模型配置', 'Manage': '管理', 'Index this project': '索引此项目', 'Not started': '尚未开始', 'Git status': 'Git 状态', 'Not queried': '未查询', 'Access scope': '访问范围', 'Not configured': '未配置', 'Nothing is scanned or accessed.': '不会扫描或访问任何内容。',
  'Manage skills, MCP servers, hooks and extensions. All states are demo data.': '管理技能、MCP 服务器、钩子和扩展。所有状态均为演示数据。', 'Add extension': '添加扩展', 'Extension inventory': '扩展列表', 'No extension is installed, connected or executed by this prototype.': '此原型不会安装、连接或执行任何扩展。', 'All': '全部', 'Skills': '技能', 'MCP Servers': 'MCP 服务器', 'Hooks': '钩子', 'Search extensions': '搜索扩展', 'Demo connected': '演示：已连接', 'Configure extension': '配置扩展', 'Remove': '移除', 'Remove extension': '移除扩展', 'Remove from local demo state?': '从本地演示状态中移除？', 'Extension configuration': '扩展配置', 'Configuration is local prototype state; no connection or install action is performed.': '配置仅保存在本地原型状态中；不会连接或安装。', 'Display name': '显示名称', 'Description': '说明', 'Add extension entry': '添加扩展条目', 'Add a local placeholder entry. Nothing is installed.': '添加本地占位条目，不会安装任何内容。', 'Category': '类别', 'Add entry': '添加条目', 'No matching extensions.': '没有匹配的扩展。',
  'Review project index state and knowledge sources. No files are read in this demo.': '查看项目索引状态和知识来源。此演示不会读取文件。', 'Project index': '项目索引', 'Sample status · not connected to a filesystem': '示例状态 · 未连接文件系统', 'Not indexed': '尚未索引', 'files indexed': '个文件已索引', 'last indexed': '上次索引', 'progress': '进度', 'Start demo indexing': '开始演示索引', 'Cancel demo state': '取消演示状态', 'No files were read; reindex is unavailable in this UI-only prototype.': '未读取任何文件；纯界面原型不支持重建索引。', 'Index settings': '索引设置', 'Local prototype preferences': '本地原型偏好设置', 'Include documentation': '包含文档', 'Include test files': '包含测试文件', 'Ignore patterns': '忽略规则', 'Edit patterns': '编辑规则', 'Ignore patterns are not applied in this prototype.': '此原型不会应用忽略规则。', 'Knowledge base': '知识库', 'Example entries; sources are not loaded from disk.': '示例条目；不会从磁盘加载来源。', 'Entry': '条目', 'Type': '类型', 'Source files': '来源文件', 'View': '查看', 'No entries match this search.': '没有匹配的条目。', 'Architecture overview': '架构概览', 'Coding conventions': '编码规范', 'API decisions': 'API 决策', 'Document': '文档', 'Rule': '规则', 'Decision': '决策',
  'Illustrative process and usage summaries. No host processes or provider usage are monitored.': '进程和用量概览示例。不会监控主机进程或服务商用量。', '24 hours': '24 小时', '7 days': '7 天', '30 days': '30 天', 'Processes': '进程数', 'No live process access': '未访问实时进程', 'CPU': 'CPU', 'Not measured': '未测量', 'Memory': '内存', 'Token usage': 'Token 用量', 'Provider data unavailable': '无服务商数据', 'Estimated cost': '预估费用', 'Not calculated': '未计算', 'Recent execution records': '最近执行记录', 'sample records only': '仅示例记录', 'Prototype workspace opened': '打开了原型工作区', 'Demo only': '仅演示', 'Not executed': '未执行', 'No active task': '没有活动任务', 'Task execution is owned by external CLIs.': '任务执行由外部 CLI 负责。', 'Process snapshot': '进程快照', 'Runtime controls are unavailable in the frontend prototype.': '前端原型不提供运行时控制。', 'Active tasks': '活动任务', 'Last refresh': '上次刷新', 'Manual sample': '手动示例', 'Logs': '日志', 'Mock logs can be filtered locally.': '模拟日志可在本地筛选。', 'All levels': '所有级别', 'Info': '信息', 'Warn': '警告', 'Error': '错误', 'Filter logs': '筛选日志', 'Demo session initialized.': '演示会话已初始化。', 'No indexing activity in frontend demo.': '前端演示中没有索引活动。', 'Connection test is not available in this version.': '此版本不支持连接测试。', 'Yesterday': '昨天', 'Today': '今天', 'Selected range': '所选时间范围',
  'Configure application preferences. Changes are temporary and remain in this browser session.': '配置应用偏好设置。更改暂存于当前会话中。', 'Basic preferences': '基本偏好设置', 'Show advanced settings': '显示高级设置', 'Show advanced': '显示高级选项', 'General': '常规', 'Language': '语言', 'Launch on startup': '开机启动', 'Minimize to tray': '最小化到托盘', 'Appearance': '外观', 'Theme': '主题', 'Dark': '深色', 'Light': '浅色', 'Compact density': '紧凑布局', 'Storage': '存储', 'Data directory': '数据目录', 'Clear local cache': '清除本地缓存', 'Security & permissions': '安全与权限', 'Credential storage': '凭据存储', 'OS credential store': '操作系统凭据库', 'Confirm sensitive actions': '确认敏感操作', 'Notifications': '通知', 'Task completion': '任务完成', 'Error notifications': '错误通知', 'Updates': '更新', 'Update channel': '更新通道', 'Stable': '稳定版', 'Check for updates': '检查更新', 'Advanced': '高级', 'Debug logging': '调试日志', 'Reset preferences': '重置偏好设置', 'is disabled in this frontend-only prototype.': '在此纯前端原型中不可用。', 'Prototype only. Settings are not written to disk and credentials are not stored.': '仅为原型演示。设置不会写入磁盘，也不会存储凭据。', 'English': 'English', '中文': '中文', 'Set': '设为', 'as default': '设为默认', 'Edit': '编辑', 'parameters': '参数', 'Manage mapping for': '管理映射：', 'model mapping': '模型映射', 'from this local demo?': '从本地演示数据中移除？', 'New model identifier': '新模型标识符', 'Toggle sidebar': '切换侧边栏',
};

const extraZh: Record<string, string> = {
  'Custom Provider': '自定义服务商', 'Skill': '技能', 'MCP Server': 'MCP 服务器', 'Hook': '钩子', 'Extension': '扩展',
  'Read and write files in approved project directories.': '在授权的项目目录中读取和写入文件。',
  'Inspect repositories, issues and pull requests.': '查看代码仓库、Issue 和 Pull Request。',
  'Review a pull request for correctness and risk.': '检查 Pull Request 的正确性和风险。',
  'Run local checks before a commit is created.': '创建提交前运行本地检查。',
  'Search knowledge entries': '搜索知识条目', 'Search knowledge': '搜索知识库', 'Rebuild index': '重建索引',
  'Demo state only. No scanning process was started.': '仅为演示状态。未启动扫描进程。',
  'Today, 10:32 AM': '今天 10:32', '10:42 AM': '10:42', 'Dec 20': '12 月 20 日', 'Just now': '刚刚', 'Today': '今天',
  'Personal · opened in OMP CLI': '个人空间 · 在 OMP CLI 中打开', 'Client work · project configuration updated': '客户项目 · 项目配置已更新',
  'Project defaults': '项目默认值', 'Applied only in this UI prototype': '仅应用于此界面原型',
  'Default project engine': '默认项目引擎', 'Project settings': '项目设置', 'No directory is scanned or modified.': '不会扫描或修改任何目录。',
  'Project environment editor is a local-only prototype.': '项目环境变量编辑器仅为本地原型。',
  'Enter a display name and a local path. Nothing is scanned or accessed.': '请输入显示名称和本地路径。不会扫描或访问任何内容。',
  'My project': '我的项目', 'editor opens as a local prototype only.': '编辑器仅为本地原型。',
  'Set': '设为', 'as default': '设为默认', 'Edit': '编辑', 'parameters': '参数', 'Manage mapping for': '管理映射：', 'model mapping': '模型映射', 'from this local demo?': '从本地演示数据中移除？', 'New model identifier': '新模型标识符', 'Toggle sidebar': '切换侧边栏',
  'Monitor time range': '监控时间范围', 'Selected range': '所选时间范围', 'sample records only': '仅示例记录', 'Filter by log level': '按日志级别筛选', 'No matching log entries.': '没有匹配的日志条目。',
  'Dec 18': '12 月 18 日', 'INFO': '信息', 'WARN': '警告', 'ERROR': '错误', 'Index': '索引', 'sample': '示例', 'sample knowledge entry.': '示例知识条目。', 'Today, 10:42 AM': '今天 10:42', 'Configuration details': '配置详情',
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('zh');
  const [theme, setTheme] = useState<Theme>(() => {
    const storedTheme = window.localStorage.getItem('theme');
    return storedTheme === 'Light' || storedTheme === 'System' || storedTheme === 'Dark' ? storedTheme : 'Light';
  });
  useEffect(() => { window.localStorage.setItem('theme', theme); }, [theme]);
  useEffect(() => {
    const applyTheme = (mode: Theme) => { const resolved = mode === 'System' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'Dark' : 'Light') : mode; document.documentElement.dataset.theme = resolved; document.body.dataset.theme = resolved; };
    applyTheme(theme);
    if (theme !== 'System') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => applyTheme('System');
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [theme]);
  useEffect(() => { document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'; }, [language]);
  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t: text => language === 'zh' ? zh[text] ?? extraZh[text] ?? text : text,
  }), [language]);
  return <ThemeContext.Provider value={{ theme, setTheme }}><LanguageContext.Provider value={value}>{children}</LanguageContext.Provider></ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside LanguageProvider');
  return value;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}
