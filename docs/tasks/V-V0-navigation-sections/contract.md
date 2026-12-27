# Navigation sections task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Organize the left navigation into responsibility-based sections.
- **Branch:** `V-V0-navigation-sections`
- **Base:** `V-V0-language-zh-default`
- **PR:** Dedicated stacked PR; do not merge as part of this task.

## Scope

1. Group the eight existing routes into four navigation sections.
2. Render translated section headings in the existing language context.
3. Add visual spacing and low-emphasis section labels while preserving active-item behavior.
4. Keep the engine status footer outside the navigation groups.

## Groups

- Workspace: Workspaces, Projects
- Development: Engines, Models
- Capabilities: Extensions, Index & Knowledge
- System: Monitor, Settings

## Non-goals

- Do not change routes, page content, icons, active-state logic or business behavior.
- Do not add collapsible groups or persistent menu state.
- Do not change the Desktop window, scroll or responsive drawer implementation.

## Acceptance

- All eight routes remain reachable from exactly one section.
- Chinese and English section labels follow the active language.
- The active route retains the existing highlighted item.
- Mobile navigation keeps the existing drawer behavior.
- `npm run build`, `npm run desktop:build` and `git diff --check` pass.

## Rollback

Close the dedicated PR and delete `V-V0-navigation-sections`. The language branch remains unchanged.
