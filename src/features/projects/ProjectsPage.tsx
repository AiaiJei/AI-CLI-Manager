import { useState } from 'react';
import { projects as fixtures } from '../../mocks/data';
import { Button, Dialog, Field, PageHeader, Panel, Plus, Status, TextInput } from '../../components/ui';
import { useLanguage } from '../../i18n';
import { Select } from '../../components/Select';

type Project = (typeof fixtures)[number];

export function ProjectsPage() {
  const { t } = useLanguage();
  const [items, setItems] = useState<Project[]>(fixtures);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [name, setName] = useState('');
  const [path, setPath] = useState('');
  const [defaultEngine, setDefaultEngine] = useState('OMP CLI');
  const [defaultProfile, setDefaultProfile] = useState('Z.AI · glm-4.7');

  const create = () => {
    if (!name.trim() || !path.trim()) return;
    setItems([...items, { name: name.trim(), path: path.trim(), engine: 'OMP CLI', profile: 'Z.AI · glm-4.7', updated: 'Just now' }]);
    setName(''); setPath(''); setOpen(false);
  };
  const saveEdit = () => {
    if (!editing || !name.trim() || !path.trim()) return;
    setItems(items.map(item => item.path === editing.path ? { ...item, name: name.trim(), path: path.trim(), updated: 'Just now' } : item));
    setEditing(null);
  };

  return <>
    <PageHeader title={t('Projects')} description={t('Configure local project associations and model profiles.')} action={<Button onClick={() => setOpen(true)}><Plus size={16}/>{t('Add project')}</Button>}/>
    <Panel title={t('Project list')} description={t('Project paths and profiles shown here are sample data.')}>
      <div className="table-head project-grid"><span>{t('Project')}</span><span>{t('Default engine')}</span><span>{t('Project model profile')}</span><span>{t('Updated')}</span><span/></div>
      {items.map(item => <div className="data-row project-grid" key={item.path}>
        <div className="row-title project-title"><span className="row-icon">▱</span><span><strong>{item.name}</strong><small>{item.path}</small></span></div>
        <span>{item.engine}</span><span>{item.profile}</span><span className="muted">{t(item.updated)}</span>
        <Button variant="ghost" onClick={() => { setEditing(item); setName(item.name); setPath(item.path); }}>{t('Configure')}</Button>
      </div>)}
    </Panel>
    <div className="two-column">
      <Panel title={t('Project defaults')} description={t('Applied only in this UI prototype')}><div className="settings-list">
        <div><span>{t('Default engine')}</span><Select ariaLabel={t('Default project engine')} value={defaultEngine} options={[{ value: 'OMP CLI', label: 'OMP CLI' }, { value: 'Pi CLI', label: `Pi CLI (${t('Future')})` }]} onChange={setDefaultEngine}/></div>
        <div><span>{t('Default model profile')}</span><Select ariaLabel={t('Default model profile')} value={defaultProfile} options={[{ value: 'Z.AI · glm-4.7', label: 'Z.AI · glm-4.7' }, { value: 'OpenAI · gpt-4.1', label: 'OpenAI · gpt-4.1' }]} onChange={setDefaultProfile}/></div>
        <div><span>{t('Environment variables')}</span><Button variant="ghost" onClick={() => alert(t('Project environment editor is a local-only prototype.'))}>{t('Manage')}</Button></div>
      </div></Panel>
      <Panel title={t('Project settings')} description={t('No directory is scanned or modified.')}><div className="settings-list">
        <div><span>{t('Index this project')}</span><Status>{t('Not started')}</Status></div>
        <div><span>{t('Git status')}</span><span className="muted">{t('Not queried')}</span></div>
        <div><span>{t('Access scope')}</span><span className="muted">{t('Not configured')}</span></div>
      </div></Panel>
    </div>
    <Dialog title={t('Edit project')} description={t('Changes remain in local prototype state.')} open={editing !== null} onOpenChange={value => !value && setEditing(null)} footer={<><Button variant="ghost" onClick={() => setEditing(null)}>{t('Cancel')}</Button><Button onClick={saveEdit} disabled={!name.trim() || !path.trim()}>{t('Save changes')}</Button></>}>
      <div className="dialog-fields"><Field label={t('Project name')}><TextInput value={name} onChange={event => setName(event.target.value)}/></Field><Field label={t('Project path')}><TextInput value={path} onChange={event => setPath(event.target.value)}/></Field></div>
    </Dialog>
    <Dialog title={t('Add project')} description={t('Enter a display name and a local path. Nothing is scanned or accessed.')} open={open} onOpenChange={setOpen} footer={<><Button variant="ghost" onClick={() => setOpen(false)}>{t('Cancel')}</Button><Button onClick={create} disabled={!name.trim() || !path.trim()}>{t('Add project')}</Button></>}>
      <div className="dialog-fields"><Field label={t('Project name')}><TextInput autoFocus value={name} onChange={event => setName(event.target.value)} placeholder={t('My project')}/></Field><Field label={t('Project path')}><TextInput value={path} onChange={event => setPath(event.target.value)} placeholder="C:\Projects\my-project"/></Field></div>
    </Dialog>
  </>;
}
