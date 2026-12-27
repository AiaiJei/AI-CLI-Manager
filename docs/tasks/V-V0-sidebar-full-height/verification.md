# Sidebar full-height verification

- **Snapshot:** `V-V0-sidebar-full-height` before PR creation
- **Base:** `V-V0-sidebar-anchoring`
- **Date:** 2026-12-27

## Executed checks

| Command / check | Result | Purpose |
|---|---|---|
| `npm run build` | PASS | Type-check and bundle the root and App Shell sizing changes. |
| `npm run desktop:build` | PASS | Build the Windows Desktop app and NSIS installer. |
| `git diff --check` | PASS | Confirm source and task documentation formatting. |
| Launch packaged `ai-cli-manager-desktop.exe` | PASS | Inspect the full native window and sidebar boundaries. |

## Runtime evidence

On a `1576 × 944` host window, the packaged Models screen rendered with the sidebar background and right border extending to the bottom of the window. The content area still owns its vertical scrollbar; no unpainted strip remains below the sidebar.

## Not run

- `npm test` — **NOT_RUN**: no test script is configured in the current V0 package.
- Multiple host resolutions — **NOT_RUN**: only the current host window was available for runtime screenshot inspection.

## Scope evidence

- Root dimensions compensate for the existing `zoom: 0.85` scale (`117.647vw` × `117.647vh`).
- The App Shell now has a definite full-size block, allowing its grid rows and sidebar to fill the root.
- The existing mobile drawer override remains unchanged.
