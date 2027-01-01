import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../layouts/AppShell';
import { WorkspacesPage } from '../features/workspaces/WorkspacesPage';
import { EnginesPage } from '../features/engines/EnginesPage';
import { ModelsPage } from '../features/models/ModelsPage';
import { ProjectsPage } from '../features/projects/ProjectsPage';
import { ExtensionsPage } from '../features/extensions/ExtensionsPage';
import { KnowledgePage } from '../features/knowledge/KnowledgePage';
import { MonitorPage } from '../features/monitor/MonitorPage';
import { SettingsPage } from '../features/settings/SettingsPage';
import { LanguageProvider } from '../i18n';

export function App() {
  return <LanguageProvider><BrowserRouter><Routes><Route element={<AppShell/>}>
    <Route path="/" element={<Navigate to="/models" replace/>}/>
    <Route path="/workspaces" element={<WorkspacesPage/>}/>
    <Route path="/engines" element={<EnginesPage/>}/>
    <Route path="/models" element={<ModelsPage/>}/>
    <Route path="/projects" element={<ProjectsPage/>}/>
    <Route path="/extensions" element={<ExtensionsPage/>}/>
    <Route path="/knowledge" element={<KnowledgePage/>}/>
    <Route path="/monitor" element={<MonitorPage/>}/>
    <Route path="/settings" element={<SettingsPage/>}/>
    <Route path="*" element={<Navigate to="/models" replace/>}/>
  </Route></Routes></BrowserRouter></LanguageProvider>;
}
