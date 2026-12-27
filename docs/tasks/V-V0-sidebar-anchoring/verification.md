# Sidebar anchoring verification

- **Snapshot:** `V-V0-sidebar-anchoring` before PR creation
- **Base:** `V-V0-scrollbar-polish`
- **Date:** 2026-12-27

## Executed checks

| Command / check | Result | Purpose |
|---|---|---|
| `npm run build` | PASS | Confirm the CSS-only layout change compiles and bundles. |
| `npm run desktop:build` | PASS | Build the Windows Desktop application and NSIS installer. |
| `git diff --check` | PASS | Confirm source and task documentation formatting. |
| Launch built `ai-cli-manager-desktop.exe` | PASS | Confirm the sidebar and Models page render in the native Desktop shell. |

## Runtime evidence

The packaged Desktop window opened at approximately `1576 × 944`. The sidebar is now the App Shell's second grid row rather than a viewport-fixed overlay: its right boundary aligns with the titlebar's content column, and its background/border runs continuously from the custom titlebar to the bottom of the shell. Main content remains the scrolling surface.

## Not run

- `npm test` — **NOT_RUN**: no test script is configured in the current V0 package.
- Mobile drawer interaction — **NOT_RUN**: the desktop rule changed; the existing mobile fixed-drawer rule was preserved unchanged.

## Scope evidence

- Desktop `.sidebar` uses grid placement, relative positioning, full row height and no viewport `top`/`left` offsets.
- Mobile `@media (max-width: 780px)` still overrides the sidebar to fixed drawer positioning.
- No navigation item, route, content, color or typography rule was changed.
