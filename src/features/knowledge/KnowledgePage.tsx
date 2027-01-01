import { useState } from 'react';
import { Button, PageHeader, Panel, Search, Status, Toggle } from '../../components/ui';
import { useLanguage } from '../../i18n';

const knowledgeItems = [
  { name: 'Architecture overview', type: 'Document', files: 12, updated: 'Today, 10:32 AM' },
  { name: 'Coding conventions', type: 'Rule', files: 4, updated: 'Yesterday' },
  { name: 'API decisions', type: 'Decision', files: 2, updated: 'Dec 20' },
];

export function KnowledgePage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState(''); const [running, setRunning] = useState(false); const [includeDocs, setIncludeDocs] = useState(true); const [includeTests, setIncludeTests] = useState(false);
  const filtered = knowledgeItems.filter(item => `${t(item.name)} ${t(item.type)}`.toLowerCase().includes(query.toLowerCase()));
  return <>
    <PageHeader title={t('Index & Knowledge')} description={t('Review project index state and knowledge sources. No files are read in this demo.')}/>
    <div className="knowledge-grid">
      <Panel title={t('Project index')} description={t('Sample status · not connected to a filesystem')} actions={<Status tone="amber">{t('Demo')}</Status>}>
        <div className="index-overview"><div><strong>AI CLI Manager</strong><small>~/Projects/ai-cli-manager</small></div><Status>{t('Not indexed')}</Status></div>
        <div className="progress-line"><span style={{ width: '0%' }}/></div>
        <div className="index-stats"><span><strong>0</strong> {t('files indexed')}</span><span><strong>—</strong> {t('last indexed')}</span><span><strong>—</strong> {t('progress')}</span></div>
        <div className="inline-actions"><Button onClick={() => setRunning(!running)}>{running ? t('Cancel demo state') : t('Start demo indexing')}</Button><Button variant="ghost" onClick={() => alert(t('No files were read; reindex is unavailable in this UI-only prototype.'))}>{t('Rebuild index')}</Button></div>
        {running && <p className="helper-text">{t('Demo state only. No scanning process was started.')}</p>}
      </Panel>
      <Panel title={t('Index settings')} description={t('Local prototype preferences')}><div className="settings-list">
        <div><span>{t('Include documentation')}</span><Toggle checked={includeDocs} onChange={setIncludeDocs} label={t('Include documentation')}/></div>
        <div><span>{t('Include test files')}</span><Toggle checked={includeTests} onChange={setIncludeTests} label={t('Include test files')}/></div>
        <div><span>{t('Ignore patterns')}</span><Button variant="ghost" onClick={() => alert(t('Ignore patterns are not applied in this prototype.'))}>{t('Edit patterns')}</Button></div>
      </div></Panel>
    </div>
    <Panel title={t('Knowledge base')} description={t('Example entries; sources are not loaded from disk.')} actions={<label className="search-input"><Search size={16}/><input aria-label={t('Search knowledge entries')} value={query} onChange={event => setQuery(event.target.value)} placeholder={t('Search knowledge')}/></label>}>
      <div className="table-head knowledge-row"><span>{t('Entry')}</span><span>{t('Type')}</span><span>{t('Source files')}</span><span>{t('Updated')}</span><span/></div>
      {filtered.map(item => <div className="data-row knowledge-row" key={item.name}><strong>{t(item.name)}</strong><span>{t(item.type)}</span><span>{item.files} ({t('sample')})</span><span className="muted">{t(item.updated)}</span><Button variant="ghost" onClick={() => alert(`${t(item.name)}: ${t('sample knowledge entry.')}`)}>{t('View')}</Button></div>)}
      {filtered.length === 0 && <div className="empty-state">{t('No entries match this search.')}</div>}
    </Panel>
  </>;
}
