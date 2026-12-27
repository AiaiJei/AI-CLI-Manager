# Adaptive desktop window verification

- **Snapshot:** `V-V0-desktop-window-adaptive` before PR creation
- **Base:** `V-V0-feature-domain-split`
- **Date:** 2026-12-27

## Executed checks

| Command / check | Result | Purpose |
|---|---|---|
| `cargo check --manifest-path src-tauri/Cargo.toml` | PASS | Validate monitor lookup, size calculation and native window calls. |
| `npm run desktop:build` | PASS | Build the frontend, Rust desktop binary and NSIS installer. |
| `git diff --check` | PASS | Confirm source and documentation formatting. |
| Launch built `ai-cli-manager-desktop.exe` | PASS | Native window opened with the adaptive size and rendered the Models page. |

## Runtime evidence

The built desktop window opened at approximately `1576 × 944` on the current host. The size corresponds to the configured 82% work-area policy and stayed inside the available desktop area. The custom titlebar, fixed sidebar and existing Models UI rendered normally.

## Not run

- `npm test` — **NOT_RUN**: no test script is configured in the current V0 package.
- Continuous resize reflow — **NOT_RUN**: this task intentionally adapts the initial size only and does not continuously override user resizing.
- Multi-monitor switching — **NOT_RUN**: the initial monitor is selected at startup; monitor migration is outside this task scope.

## Scope evidence

- Initial sizing now reads the current monitor and falls back to the primary monitor.
- Width and height use an 82% work-area ratio with preferred minimums, maximums and a work-area margin.
- The window is centered after sizing and remains resizable.
- The fallback config was reduced from `1440x960` to `1120x720` for monitor-query failure safety.
