# Full light theme audit task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Audit the complete frontend for dark-theme remnants while Light is active.
- **Branch:** `V-V0-light-theme-audit`
- **Base:** `V-V0-light-theme-first-paint`
- **PR:** Dedicated stacked PR.

## Scope

Audit and override remaining dark defaults for window controls, engine switcher, provider states, model actions, metrics, logs, progress and supporting controls. Preserve the dark theme and all behavior.

## Acceptance

- Light window-control hover does not render a dark rectangle.
- Light engine, provider, model, status, metric, log and supporting controls use light surfaces and readable contrast.
- Dark theme remains unchanged when `data-theme` is absent or `Dark`.
- `npm run build`, `npm run desktop:build` and `git diff --check` pass.
- Packaged Desktop Light startup is visually inspected.
