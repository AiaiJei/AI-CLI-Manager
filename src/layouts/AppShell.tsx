import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { isTauri } from '@tauri-apps/api/core';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { Maximize2, Minus, X } from 'lucide-react';
import { ChevronDown, NavIcon, Status } from '../components/ui';
import { engines, navSections } from '../mocks/data';
import { useLanguage } from '../i18n';

export function AppShell() {
  const [engine, setEngine] = useState('OMP CLI');
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [collapsed, setCollapsed] = useState(false);
  const desktop = isTauri();
  const minimizeWindow = () => { if (desktop) void getCurrentWindow().minimize(); };
  const toggleMaximizeWindow = () => { if (desktop) void getCurrentWindow().toggleMaximize(); };
  const closeWindow = () => { if (desktop) void getCurrentWindow().close(); };
  return <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
    <header className="topbar"><div className="brand" data-tauri-drag-region><span className="brand-mark" data-tauri-drag-region>A</span><strong data-tauri-drag-region>AI CLI Manager</strong></div><div className="engine-switcher" aria-label={t('Select CLI engine')}>{engines.map((item, index) => <button key={item} className={engine === item ? 'engine-selected' : ''} onClick={() => setEngine(item)}><span className={`engine-symbol symbol-${index}`}>{['›_', 'π', '✳', '✦', '◉'][index]}</span>{item}</button>)}</div><div className="titlebar-drag-space" data-tauri-drag-region/><div className="window-actions"><button aria-label={t('Minimize window')} title={desktop ? t('Minimize window') : t('Available in the desktop app')} disabled={!desktop} onClick={minimizeWindow}><Minus size={16}/></button><button aria-label={t('Maximize or restore window')} title={desktop ? t('Maximize or restore window') : t('Available in the desktop app')} disabled={!desktop} onClick={toggleMaximizeWindow}><Maximize2 size={15}/></button><button aria-label={t('Close window')} title={desktop ? t('Close window') : t('Available in the desktop app')} disabled={!desktop} onClick={closeWindow}><X size={17}/></button></div><button className="mobile-menu" aria-label={t('Toggle sidebar')} onClick={() => setCollapsed(!collapsed)}>☰</button></header>
    <aside className="sidebar"><nav>{navSections.map(section => <div className="nav-section" key={section.label}><div className="nav-section-label">{t(section.label)}</div>{section.items.map(item => <NavLink key={item.path} to={item.path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><NavIcon name={item.icon}/><span>{t(item.label)}</span></NavLink>)}</div>)}</nav><button className="status-area" onClick={() => navigate('/engines')}><Status tone="green">{engine}</Status><span className="status-sub">{t('Demo state · v0.5.2')}</span><ChevronDown size={15}/></button></aside>
    <main className="main-content"><div className="main-inner"><Outlet context={{ engine, setEngine }}/></div></main>
  </div>;
}
