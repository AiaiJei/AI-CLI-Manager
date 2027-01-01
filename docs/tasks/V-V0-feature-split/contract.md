# Feature domain split task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Split temporary feature aggregates into formal business-domain modules.
- **Branch:** `V-V0-feature-domain-split`
- **Base:** `V-V0-architecture-framework`
- **PR:** Dedicated stacked PR; do not merge as part of this task.

## Scope

1. Move `WorkspacesPage` to `src/features/workspaces/WorkspacesPage.tsx`.
2. Move `EnginesPage` to `src/features/engines/EnginesPage.tsx`.
3. Move `ExtensionsPage` to `src/features/extensions/ExtensionsPage.tsx`.
4. Move `KnowledgePage` to `src/features/knowledge/KnowledgePage.tsx`.
5. Move `MonitorPage` to `src/features/monitor/MonitorPage.tsx`.
6. Move `SettingsPage` to `src/features/settings/SettingsPage.tsx`.
7. Update the route entry point and remove the three aggregate modules.

## Non-goals

- No route, visual, copy, state or interaction behavior changes.
- No API, shell, CLI, filesystem, credentials or Rust behavior.
- No new test runner or test fixtures.
- `ModelsPage` and `ProjectsPage` remain in their existing formal domains.

## Dependencies and roles

- Depends on the V0 frontend and the architecture framework from PR #2.
- Implementation role owns file moves and import migration.
- Review role checks route coverage and verifies that no aggregate imports remain.

## Acceptance

- Eight business domains exist under `src/features/`.
- `src/app/App.tsx` imports each route page from its domain directory.
- The old `management`, `resources` and `operations` modules are removed.
- `npm run build` passes without behavior-specific source changes.
- `git diff --check` passes.

## Rollback

Close the dedicated PR and delete `V-V0-feature-domain-split`. The architecture framework branch remains unchanged.
