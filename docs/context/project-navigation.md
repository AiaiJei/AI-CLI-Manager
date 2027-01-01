# navora 项目上下文索引

revision undefined · source commit 9304e29fbc37f0fc54bf3d9765ec7ff8e0940ce7.

## 按对象类型导航

### documentation

- **Architecture guide** (architecture-guide). Documents frontend and native boundaries, tests layout and migration sequence. 标签 architecture、docs. 常用叫法 architecture、docs/architecture.
  - → documents-boundary · Tauri window setup. Architecture guidance places native integration behind the src-tauri boundary.
  - [docs/architecture/README.md:1](../../docs/architecture/README.md#L1)
- **Test guidance** (tests-guide). Describes intended test layers. The V0 repository has no test runner configured. 标签 tests、verification. 常用叫法 tests、test runner.
  - ← verification-context · Build verification. The build is configured while the V0 test directory has no automated runner.
  - [tests/README.md:1](../../tests/README.md#L1)

### entrypoint

- **React entry point** (frontend-entry). Mounts the application under React StrictMode from the HTML root. 标签 entry、frontend. 常用叫法 main.tsx、frontend bootstrap.
  - → renders · Application routes. The React root renders App inside StrictMode.
  - [src/main.tsx:6](../../src/main.tsx#L6)
- **Tauri native entry point** (tauri-entry). Starts the native library from the Windows desktop process entry point. 标签 native、tauri. 常用叫法 src-tauri main、Rust main.
  - → starts · Tauri window setup. The desktop binary calls the Tauri library run function.
  - [src-tauri/src/main.rs:3](../../src-tauri/src/main.rs#L3)

### feature

- **Workspaces page** (workspaces-page). Workspace list and local create interaction. 标签 feature、frontend. 常用叫法 /workspaces、WorkspacesPage.
  - ← routes-to · Application routes. The /workspaces path renders WorkspacesPage.
  - [src/features/workspaces/WorkspacesPage.tsx:12](../../src/features/workspaces/WorkspacesPage.tsx#L12)
- **Engines page** (engines-page). OMP-first engine inventory with demo states. 标签 feature、frontend. 常用叫法 /engines、EnginesPage.
  - ← routes-to · Application routes. The /engines path renders EnginesPage.
  - ← navigates-to · Application shell. The sidebar status button navigates to /engines.
  - [src/features/engines/EnginesPage.tsx:13](../../src/features/engines/EnginesPage.tsx#L13)
- **Models page** (models-page). Provider settings and local model configuration controls. 标签 feature、frontend. 常用叫法 /models、ModelsPage.
  - ← routes-to · Application routes. The /models path renders ModelsPage and is the default route.
  - [src/features/models/ModelsPage.tsx:7](../../src/features/models/ModelsPage.tsx#L7)
- **Projects page** (projects-page). Project list and local add dialog. 标签 feature、frontend. 常用叫法 /projects、ProjectsPage.
  - ← routes-to · Application routes. The /projects path renders ProjectsPage.
  - [src/features/projects/ProjectsPage.tsx:9](../../src/features/projects/ProjectsPage.tsx#L9)
- **Extensions page** (extensions-page). Skills, MCP Servers, Hooks and Extensions categories. 标签 feature、frontend. 常用叫法 /extensions、ExtensionsPage.
  - ← routes-to · Application routes. The /extensions path renders ExtensionsPage.
  - [src/features/extensions/ExtensionsPage.tsx:10](../../src/features/extensions/ExtensionsPage.tsx#L10)
- **Index and Knowledge page** (knowledge-page). Displays sample index status and local knowledge search. The prototype does not read project files. 标签 demo、feature、frontend. 常用叫法 /knowledge、KnowledgePage、index.
  - ← routes-to · Application routes. The /knowledge path renders KnowledgePage.
  - [src/features/knowledge/KnowledgePage.tsx:11](../../src/features/knowledge/KnowledgePage.tsx#L11)
- **Monitor page** (monitor-page). Displays mock resource summaries and sample logs. 标签 demo、feature、frontend. 常用叫法 /monitor、MonitorPage.
  - ← routes-to · Application routes. The /monitor path renders MonitorPage.
  - [src/features/monitor/MonitorPage.tsx:12](../../src/features/monitor/MonitorPage.tsx#L12)
- **Settings page** (settings-page). Appearance and session preference controls. 标签 feature、frontend. 常用叫法 /settings、SettingsPage.
  - ← routes-to · Application routes. The /settings path renders SettingsPage.
  - [src/features/settings/SettingsPage.tsx:16](../../src/features/settings/SettingsPage.tsx#L16)

### layout

- **Application shell** (app-shell). Renders the top bar, engine switcher, sidebar and nested page outlet. The status button navigates to Engines. 标签 frontend、layout. 常用叫法 AppShell、sidebar、layout.
  - ← uses-layout · Application routes. All feature routes are nested under AppShell.
  - → navigates-to · Engines page. The sidebar status button navigates to /engines.
  - [src/layouts/AppShell.tsx:10](../../src/layouts/AppShell.tsx#L10)

### native-module

- **Tauri window setup** (tauri-window). Configures the adaptive initial desktop window size and starts the Tauri application. 标签 native、tauri. 常用叫法 src-tauri lib、adaptive window.
  - ← starts · Tauri native entry point. The desktop binary calls the Tauri library run function.
  - ← documents-boundary · Architecture guide. Architecture guidance places native integration behind the src-tauri boundary.
  - [src-tauri/src/lib.rs:42](../../src-tauri/src/lib.rs#L42)

### provider

- **Language provider** (language-provider). Wraps the route tree with Simplified Chinese default language and an English session option. 标签 frontend、state. 常用叫法 i18n、LanguageProvider.
  - ← wraps · Application routes. LanguageProvider wraps the BrowserRouter and page routes.
  - [src/i18n.tsx:45](../../src/i18n.tsx#L45)

### router

- **Application routes** (app-router). Defines the BrowserRouter tree, default redirects and the eight feature routes. 标签 frontend、routing. 常用叫法 App、routes、React Router.
  - ← renders · React entry point. The React root renders App inside StrictMode.
  - → uses-layout · Application shell. All feature routes are nested under AppShell.
  - → wraps · Language provider. LanguageProvider wraps the BrowserRouter and page routes.
  - → routes-to · Workspaces page. The /workspaces path renders WorkspacesPage.
  - → routes-to · Engines page. The /engines path renders EnginesPage.
  - → routes-to · Models page. The /models path renders ModelsPage and is the default route.
  - → routes-to · Projects page. The /projects path renders ProjectsPage.
  - → routes-to · Extensions page. The /extensions path renders ExtensionsPage.
  - → routes-to · Index and Knowledge page. The /knowledge path renders KnowledgePage.
  - → routes-to · Monitor page. The /monitor path renders MonitorPage.
  - → routes-to · Settings page. The /settings path renders SettingsPage.
  - [src/app/App.tsx:13](../../src/app/App.tsx#L13)

### verification

- **Build verification** (build-check). The npm build script runs TypeScript checking and creates the Vite production bundle. 标签 build、verification. 常用叫法 npm run build、Vite build、tsc.
  - → verification-context · Test guidance. The build is configured while the V0 test directory has no automated runner.
  - [package.json:8](../../package.json#L8)
