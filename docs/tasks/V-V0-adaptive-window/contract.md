# Adaptive desktop window task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Make the initial Desktop window size adapt to the host monitor work area.
- **Branch:** `V-V0-desktop-window-adaptive`
- **Base:** `V-V0-feature-domain-split`
- **PR:** Dedicated stacked PR; do not merge as part of this task.

## Scope

1. Read the current or primary monitor work area during Tauri setup.
2. Choose an initial size at 82% of the available work area.
3. Clamp the size to a 960x640 preferred minimum and 1600x1000 maximum, while respecting a 32px work-area margin.
4. Center the window after sizing.
5. Keep the window resizable and retain conservative fallback bounds in `tauri.conf.json`.
6. Record the behavior and verification evidence.

## Non-goals

- Do not resize the window continuously when the host resolution changes.
- Do not override a user's manual resize after startup.
- Do not add fullscreen, persistence or multi-monitor state management.
- Do not change frontend layout, routes or page behavior.
- Do not add CLI, API, filesystem, credential or storage behavior.

## Dependencies and roles

- Depends on the Tauri shell from PR #1 and the feature/domain structure from PR #3.
- Implementation role owns the Tauri setup and documentation change.
- Review role checks the sizing bounds, fallback behavior and desktop build evidence.

## Acceptance

- Startup sizing uses the monitor work area rather than a single fixed 1440x960 value.
- Large displays are capped and small displays remain within the available work area where possible.
- The window is centered and remains resizable.
- `cargo check --manifest-path src-tauri/Cargo.toml` passes.
- `npm run build` passes.
- `npm run desktop:build` passes.
- `git diff --check` passes.

## Rollback

Close the dedicated PR and delete `V-V0-desktop-window-adaptive`. The feature-domain branch remains unchanged.
