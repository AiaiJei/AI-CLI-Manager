# Top-level Architecture

## Target structure

```text
AI-CLI-Manager/
├── .github/      Repository automation and contribution templates
├── docs/         Architecture, design, development and release records
├── public/       Static frontend assets
├── src/          React frontend application
├── src-tauri/    Tauri shell and future Rust integration boundary
├── tests/        Automated tests
└── scripts/      Repeatable development and release tooling
```

## Boundaries

### `src/`

Owns React routes, layouts, components, feature modules, frontend state, mock fixtures and frontend service contracts. It must not execute shell commands, launch CLI processes, access the filesystem or read operating-system credentials directly.

### `src-tauri/`

Owns the native desktop boundary. Future commands, engine adapters, process management, credentials, storage and monitoring belong here. Rust code must expose narrow commands rather than leaking native concerns into React components.

### `public/`

Contains static files that do not need to pass through the TypeScript or Vite module graph.

### `tests/`

Mirrors the source layers where practical: components, features, integration and end-to-end tests. A test directory does not justify adding a new runtime abstraction.

### `docs/`

Stores durable decisions and task evidence. Implementation details that are not durable architecture do not belong here.

### `.github/`

Contains CI and contribution workflow configuration. CI must use the smallest check that covers the changed layer.

## Migration sequence

1. **Completed in PR #2:** stabilize the top-level boundaries without moving feature code.
2. **Completed in this PR:** split temporary feature aggregates into `workspaces`, `engines`, `models`, `projects`, `extensions`, `knowledge`, `monitor` and `settings`.
3. Add native Tauri modules only when a real integration contract exists.
4. Add tests beside the first behavior that needs regression protection.
