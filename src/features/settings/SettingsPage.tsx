import { useEffect, useState } from 'react';
import { Button, PageHeader, Panel, Toggle } from '../../components/ui';
import { useLanguage } from '../../i18n';
import { Select } from '../../components/Select';

const groups = [
  { name: 'General', rows: [['Language', 'language'], ['Launch on startup', 'toggle'], ['Minimize to tray', 'toggle']] },
  { name: 'Appearance', rows: [['Theme', 'theme'], ['Compact density', 'toggle']] },
  { name: 'Storage', rows: [['Data directory', '~/.ai-cli-manager'], ['Clear local cache', 'action']] },
  { name: 'Security & permissions', rows: [['Credential storage', 'OS credential store'], ['Confirm sensitive actions', 'toggle']] },
  { name: 'Notifications', rows: [['Task completion', 'toggle'], ['Error notifications', 'toggle']] },
  { name: 'Updates', rows: [['Update channel', 'Stable'], ['Check for updates', 'action']] },
  { name: 'Advanced', rows: [['Debug logging', 'toggle'], ['Reset preferences', 'action']] },
];

export function SettingsPage() {
  const { language, setLanguage, t } = useLanguage();
  const [advanced, setAdvanced] = useState(false);
  const [theme, setTheme] = useState('Light');
  useEffect(() => {
    const root = document.documentElement;
    const apply = (mode: string) => { root.dataset.theme = mode === 'System' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'Dark' : 'Light') : mode; document.body.dataset.theme = root.dataset.theme; };
    apply(theme);
    if (theme !== 'System') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => apply('System');
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [theme]);
  const [values, setValues] = useState<Record<string, boolean>>({ 'Launch on startup': false, 'Minimize to tray': true, 'Compact density': false, 'Confirm sensitive actions': true, 'Task completion': true, 'Error notifications': true, 'Debug logging': false });
  return <><PageHeader title={t('Settings')} description={t('Configure application preferences. Changes are temporary and remain in this browser session.')}/><div className="settings-toolbar"><span>{t('Basic preferences')}</span><Toggle checked={advanced} onChange={setAdvanced} label={t('Show advanced settings')}/><span className="muted">{t('Show advanced')}</span></div><div className="settings-page">{groups.filter(group => advanced || group.name !== 'Advanced').map(group => <Panel title={t(group.name)} key={group.name}><div className="settings-list">{group.rows.map(([name, value]) => <div key={name}><span>{t(name)}</span>{value === 'toggle' ? <Toggle checked={values[name] ?? false} onChange={checked => setValues(current => ({ ...current, [name]: checked }))} label={t(name)}/> : value === 'language' ? <Select ariaLabel={t('Language')} value={language} options={[{ value: 'zh', label: '中文' }, { value: 'en', label: 'English' }]} onChange={nextLanguage => setLanguage(nextLanguage as 'zh' | 'en')}/> : value === 'theme' ? <Select ariaLabel={t('Theme')} value={theme} options={['Light', 'System', 'Dark'].map(option => ({ value: option, label: t(option) }))} onChange={setTheme}/> : value === 'action' ? <Button variant="ghost" onClick={() => alert(t(`${name} is disabled in this frontend-only prototype.`))}>{t(name)}</Button> : <span className="muted">{t(value)}</span>}</div>)}</div></Panel>)}</div><p className="prototype-note"><span className="demo-dot"/>{t('Prototype only. Settings are not written to disk and credentials are not stored.')}</p></>;
}
