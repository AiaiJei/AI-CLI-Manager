import { useMemo, useState } from 'react';
import { PageHeader, Panel, Search, Status } from '../../components/ui';
import { useLanguage } from '../../i18n';

const logs = [
  { time: '10:42:18', level: 'INFO', source: 'OMP CLI', message: 'Demo session initialized.' },
  { time: '10:41:02', level: 'INFO', source: 'Index', message: 'No indexing activity in frontend demo.' },
  { time: 'Yesterday', level: 'WARN', source: 'Provider', message: 'Connection test is not available in this version.' },
];

export function MonitorPage() {
  const { t } = useLanguage();
  const [range, setRange] = useState('24 hours'); const [query, setQuery] = useState(''); const [level, setLevel] = useState('All levels');
  const filtered = useMemo(() => logs.filter(item => `${t(item.level)} ${t(item.source)} ${t(item.message)}`.toLowerCase().includes(query.toLowerCase()) && (level === 'All levels' || item.level === level.toUpperCase())), [query, level, t]);
  return <>
    <PageHeader title={t('Monitor')} description={t('Illustrative process and usage summaries. No host processes or provider usage are monitored.')} action={<select aria-label={t('Monitor time range')} className="select-control" value={range} onChange={event => setRange(event.target.value)}>{['24 hours', '7 days', '30 days'].map(option => <option key={option} value={option}>{t(option)}</option>)}</select>}/>
    <div className="metric-grid">{[['Processes', '0', 'No live process access'], ['CPU', '—', 'Not measured'], ['Memory', '—', 'Not measured'], ['Token usage', '—', 'Provider data unavailable'], ['Estimated cost', '—', 'Not calculated']].map(([name, value, note]) => <section className="metric-panel" key={name}><span>{t(name)}</span><strong>{value}</strong><small>{t(note)}</small></section>)}</div>
    <div className="two-column monitor-columns"><Panel title={t('Recent execution records')} description={`${t('Selected range')}: ${t(range)} · ${t('sample records only')} `}><div className="execution-list"><div><span className="execution-dot"/><div><strong>{t('Prototype workspace opened')}</strong><small>OMP CLI · {t('Demo only')} · {t('Today')} 10:42</small></div><Status>{t('Not executed')}</Status></div><div><span className="execution-dot muted-dot"/><div><strong>{t('No active task')}</strong><small>{t('Task execution is owned by external CLIs.')}</small></div></div></div></Panel><Panel title={t('Process snapshot')} description={t('Runtime controls are unavailable in the frontend prototype.')}><div className="settings-list"><div><span>OMP CLI</span><Status>{t('Not queried')}</Status></div><div><span>{t('Active tasks')}</span><span className="muted">0 ({t('Demo')})</span></div><div><span>{t('Last refresh')}</span><span className="muted">{t('Manual sample')}</span></div></div></Panel></div>
    <Panel title={t('Logs')} description={t('Mock logs can be filtered locally.')} actions={<div className="log-filter"><select aria-label={t('Filter by log level')} className="select-control" value={level} onChange={event => setLevel(event.target.value)}><option value="All levels">{t('All levels')}</option><option value="Info">{t('Info')}</option><option value="Warn">{t('Warn')}</option><option value="Error">{t('Error')}</option></select><label className="search-input"><Search size={16}/><input aria-label={t('Filter logs')} placeholder={t('Filter logs')} value={query} onChange={event => setQuery(event.target.value)}/></label></div>}>
      <div className="logs-list">{filtered.map((log, index) => <div className="log-row" key={`${log.time}-${index}`}><time>{t(log.time)}</time><span className={`log-level level-${log.level.toLowerCase()}`}>{t(log.level)}</span><strong>{t(log.source)}</strong><span>{t(log.message)}</span></div>)}{filtered.length === 0 && <div className="empty-state">{t('No matching log entries.')}</div>}</div>
    </Panel>
  </>;
}
