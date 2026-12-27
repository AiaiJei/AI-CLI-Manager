export type Model = { id: string; name: string; isDefault?: boolean };
export type Provider = { name: string; enabled: boolean; url: string; key: string; models: Model[] };

export const initialProviders: Provider[] = [
  { name: 'OpenAI', enabled: false, url: '', key: '', models: [{ id: 'gpt-4.1', name: 'gpt-4.1' }, { id: 'o3', name: 'o3' }] },
  { name: 'Anthropic', enabled: false, url: '', key: '', models: [{ id: 'claude-sonnet-4', name: 'claude-sonnet-4' }] },
  { name: 'Z.AI', enabled: true, url: 'https://api.z.ai/api/anthropic', key: 'demo-local-key', models: [{ id: 'glm-4.7', name: 'glm-4.7', isDefault: true }, { id: 'glm-4.6', name: 'glm-4.6' }, { id: 'glm-4.5', name: 'glm-4.5' }] },
  { name: 'BigModel', enabled: false, url: 'https://open.bigmodel.cn/api/paas/v4', key: '', models: [{ id: 'glm-4-plus', name: 'glm-4-plus' }] },
  { name: 'OpenRouter', enabled: false, url: '', key: '', models: [{ id: 'openai/gpt-4.1', name: 'openai/gpt-4.1' }] },
  { name: 'Moonshot', enabled: false, url: '', key: '', models: [{ id: 'kimi-k2', name: 'kimi-k2' }] },
  { name: 'Custom Provider', enabled: false, url: '', key: '', models: [] },
];

export const navSections = [
  { label: 'Workspace', items: [
    { label: 'Workspaces', path: '/workspaces', icon: 'folder' },
    { label: 'Projects', path: '/projects', icon: 'folder-open' },
  ] },
  { label: 'Development', items: [
    { label: 'Engines', path: '/engines', icon: 'cpu' },
    { label: 'Models', path: '/models', icon: 'box' },
  ] },
  { label: 'Capabilities', items: [
    { label: 'Extensions', path: '/extensions', icon: 'blocks' },
    { label: 'Index & Knowledge', path: '/knowledge', icon: 'database' },
  ] },
  { label: 'System', items: [
    { label: 'Monitor', path: '/monitor', icon: 'activity' },
    { label: 'Settings', path: '/settings', icon: 'settings' },
  ] },
] as const;

export const engines = ['OMP CLI', 'Pi CLI', 'Claude Code', 'Gemini CLI', 'Codex'];

export const projects = [
  { name: 'AI CLI Manager', path: '~/Projects/ai-cli-manager', engine: 'OMP CLI', profile: 'Z.AI · glm-4.7', updated: 'Today' },
  { name: 'Website Redesign', path: '~/Projects/website-redesign', engine: 'OMP CLI', profile: 'OpenAI · gpt-4.1', updated: 'Yesterday' },
  { name: 'playground', path: '~/Projects/playground', engine: 'Claude Code', profile: 'Anthropic · Claude Sonnet', updated: 'Dec 18' },
];

export const extensions = [
  { name: 'Filesystem', type: 'MCP Server', description: 'Read and write files in approved project directories.', status: 'Connected' },
  { name: 'GitHub', type: 'MCP Server', description: 'Inspect repositories, issues and pull requests.', status: 'Not configured' },
  { name: 'review-pr', type: 'Skill', description: 'Review a pull request for correctness and risk.', status: 'Enabled' },
  { name: 'pre-commit', type: 'Hook', description: 'Run local checks before a commit is created.', status: 'Disabled' },
] as const;
