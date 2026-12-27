# AI CLI Manager Desktop

A frontend-only desktop management prototype for external AI coding CLIs. This is a configuration console, not a chat client or IDE. Demo states are local UI fixtures; the app does not launch CLI processes, scan files, call APIs, or transmit credentials.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+
- Rust stable with the MSVC target and Microsoft C++ Build Tools (Windows)
- Microsoft Edge WebView2 Runtime (already included with supported Windows 10/11 installs)

## Quick start — Desktop

```bash
npm install
npm run desktop:dev
```

This opens the frameless Tauri desktop window and starts Vite for hot reload. The app uses a custom draggable titlebar and native window controls, a fixed sidebar, a global 85% UI scale, and an adaptive initial window size based on the host monitor work area. The window remains resizable after launch. The UI remains a frontend-only prototype: it does not invoke CLI processes, make API requests, or access project files.

## Scripts

```bash
npm run dev           # Browser-only Vite development server
npm run build         # TypeScript check and production Vite build
npm run desktop:dev   # Run the Tauri desktop app with Vite hot reload
npm run desktop:build # Build the Windows desktop app and NSIS installer
npm run preview       # Preview the web build locally
```

The Windows NSIS installer is written under `src-tauri/target/release/bundle/nsis/`.

## Prototype pages

- Workspaces — workspace list and local create interaction
- Engines — OMP-first inventory with clearly marked demo states
- Models — provider settings, local API-key visibility, model add/default/remove and mapping controls
- Projects — project list and local add dialog
- Extensions — Skills, MCP Servers, Hooks and Extensions categories
- Index & Knowledge — sample index status, knowledge search and local preferences
- Monitor — mock resource summaries and filterable sample logs
- Settings — local appearance and preference controls

## Stack

Vite, React, TypeScript, Tailwind CSS, React Router, Lucide React and Radix Dialog. The UI is organized by feature; sample fixtures live under `src/mocks` and shared primitives under `src/components/ui.tsx`. The interface starts in Simplified Chinese by default and the Settings page can switch the current session to English. Language preference is session-only in this frontend prototype and is not persisted between launches.

## Scope and safety

This version is a visual and interaction prototype only. Form changes are held in React state and are not persisted. Provider credentials remain in browser memory and are never sent. Engine, indexing, monitoring, extension installation and update actions do not access the operating system or external services.
