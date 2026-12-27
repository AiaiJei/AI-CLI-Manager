import { useState } from 'react';
import { Button, PageHeader, Panel, Toggle } from '../../components/ui';

const groups = [
  { name: 'General', rows: [['Language', 'English'], ['Launch on startup', 'toggle'], ['Minimize to tray', 'toggle']] },
  { name: 'Appearance', rows: [['Theme', 'Dark'], ['Compact density', 'toggle']] },
  { name: 'Storage', rows: [['Data directory', '~/.ai-cli-manager'], ['Clear local cache', 'action']] },
  { name: 'Security & permissions', rows: [['Credential storage', 'OS credential store'], ['Confirm sensitive actions', 'toggle']] },
  { name: 'Notifications', rows: [['Task completion', 'toggle'], ['Error notifications', 'toggle']] },
  { name: 'Updates', rows: [['Update channel', 'Stable'], ['Check for updates', 'action']] },
  { name: 'Advanced', rows: [['Debug logging', 'toggle'], ['Reset preferences', 'action']] },
];

export function SettingsPage() {
  const [advanced, setAdvanced] = useState(false); const [values, setValues] = useState<Record<string, boolean>>({ 'Launch on startup': false, 'Minimize to tray': true, 'Compact density': false, 'Confirm sensitive actions': true, 'Task completion': true, 'Error notifications': true, 'Debug logging': false });
  return <><PageHeader title="Settings" description="Configure application preferences. Changes are temporary and remain in this browser session."/><div className="settings-toolbar"><span>Basic preferences</span><Toggle checked={advanced} onChange={setAdvanced} label="Show advanced settings"/><span className="muted">Show advanced</span></div><div className="settings-page">{groups.filter(group => advanced || group.name !== 'Advanced').map(group => <Panel title={group.name} key={group.name}><div className="settings-list">{group.rows.map(([name, value]) => <div key={name}><span>{name}</span>{value === 'toggle' ? <Toggle checked={values[name] ?? false} onChange={checked => setValues(current => ({ ...current, [name]: checked }))} label={name}/> : value === 'action' ? <Button variant="ghost" onClick={() => alert(`${name} is disabled in this frontend-only prototype.`)}>{name}</Button> : name === 'Theme' ? <select className="select-control" aria-label="Theme" defaultValue="Dark"><option>Dark</option><option>System</option><option>Light</option></select> : name === 'Language' ? <select className="select-control" aria-label="Language" defaultValue="English"><option>English</option><option>简体中文</option></select> : <span className="muted">{value}</span>}</div>)}</div></Panel>)}</div><p className="prototype-note"><span className="demo-dot"/>Prototype only. Settings are not written to disk and credentials are not stored.</p></>;
}
