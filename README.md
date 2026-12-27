# AI CLI Manager Desktop

A frontend-only desktop management prototype for external AI coding CLIs. This is a configuration console, not a chat client or IDE. Demo states are local UI fixtures; the app does not launch CLI processes, scan files, call APIs, or transmit credentials.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Quick start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`).

## Scripts

```bash
npm run build    # TypeScript check and production Vite build
npm run preview  # Preview the production build locally
```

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

Vite, React, TypeScript, Tailwind CSS, React Router, Lucide React and Radix Dialog. The UI is organized by feature; sample fixtures live under `src/mocks` and shared primitives under `src/components/ui.tsx`.

## Scope and safety

This version is a visual and interaction prototype only. Form changes are held in React state and are not persisted. Provider credentials remain in browser memory and are never sent. Engine, indexing, monitoring, extension installation and update actions do not access the operating system or external services.
