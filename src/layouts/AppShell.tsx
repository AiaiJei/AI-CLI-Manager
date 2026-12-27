import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { ChevronDown, NavIcon, Status } from '../components/ui';
import { engines, navItems } from '../mocks/data';

export function AppShell() {
  const [engine, setEngine] = useState('OMP CLI');
  const [collapsed, setCollapsed] = useState(false);
  return <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
    <header className="topbar"><div className="brand"><span className="brand-mark">A</span><strong>AI CLI Manager</strong></div><div className="engine-switcher" aria-label="Select CLI engine">{engines.map((item, index) => <button key={item} className={engine === item ? 'engine-selected' : ''} onClick={() => setEngine(item)}><span className={`engine-symbol symbol-${index}`}>{['›_', 'π', '✳', '✦', '◉'][index]}</span>{item}</button>)}</div><div className="window-actions"><button aria-label="Minimize" title="Window controls are provided by the desktop host" disabled>−</button><button aria-label="Maximize" title="Window controls are provided by the desktop host" disabled>□</button><button aria-label="Close" title="Window controls are provided by the desktop host" disabled>×</button></div><button className="mobile-menu" aria-label="Toggle sidebar" onClick={() => setCollapsed(!collapsed)}>☰</button></header>
    <aside className="sidebar"><nav>{navItems.map(item => <NavLink key={item.path} to={item.path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><NavIcon name={item.icon}/><span>{item.label}</span></NavLink>)}</nav><button className="status-area" onClick={() => location.assign('/engines')}><Status tone="green">{engine}</Status><span className="status-sub">Demo state · v0.5.2</span><ChevronDown size={15}/></button></aside>
    <main className="main-content"><div className="main-inner"><Outlet context={{ engine, setEngine }}/></div></main>
  </div>;
}
