import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '../layouts/AppShell';
import { WorkspacesPage, EnginesPage } from '../features/management/ManagementPages';
import { ModelsPage } from '../features/models/ModelsPage';
import { ProjectsPage } from '../features/projects/ProjectsPage';
import { ExtensionsPage, KnowledgePage } from '../features/resources/ResourcePages';
import { MonitorPage, SettingsPage } from '../features/operations/OperationsPages';

export function App() {
  return <BrowserRouter><Routes><Route element={<AppShell/>}>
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
  </Route></Routes></BrowserRouter>;
}
