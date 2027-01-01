# Global custom select task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Replace native select controls with one consistent, accessible custom dropdown.
- **Branch:** `V-V0-global-select`
- **Base:** `V-V0-navigation-sections`
- **PR:** Dedicated stacked PR; do not merge as part of this task.

## Scope

1. Add a shared select component using the existing React and Lucide dependencies.
2. Migrate language, theme, workspace engine, project defaults, model mappings, extension category, monitor range and log level controls.
3. Support pointer selection, arrow-key navigation, Enter/Space selection, Escape close, and outside-click close.
4. Render the popup in a portal so it is not clipped by dialogs or overflow containers.
5. Use the same dark surface, border, active, selected and focus treatment throughout the application.

## Non-goals

- Do not add dependencies or native Tauri commands.
- Do not change the meaning of existing choices or add persistence.
- Do not alter routes, feature flows or unrelated buttons/menus.
- Do not replace text inputs or toggle switches.

## Acceptance

- No feature page retains a native `<select>` element.
- Every migrated control displays its selected value and updates its existing state.
- Pointer selection, keyboard selection, Escape and outside-click close work.
- English and Chinese labels follow the active locale.
- `npm run build`, `npm run desktop:build` and `git diff --check` pass.
- Packaged Desktop Settings and representative feature dropdowns render and respond.

## Rollback

Close the dedicated PR and delete `V-V0-global-select`. The navigation sections branch remains unchanged.
