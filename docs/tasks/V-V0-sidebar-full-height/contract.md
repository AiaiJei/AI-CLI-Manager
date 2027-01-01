# Sidebar full-height task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Extend the anchored sidebar and App Shell through the full host window after applying global 85% zoom.
- **Branch:** `V-V0-sidebar-full-height`
- **Base:** `V-V0-sidebar-anchoring`
- **PR:** Dedicated stacked PR; do not merge as part of this task.

## Scope

1. Compensate the root layout width and height for the existing `zoom: 0.85` scale.
2. Give the App Shell a definite full-size block so its grid rows fill the host viewport.
3. Keep desktop sidebar and main content in the same full-height grid.
4. Preserve the mobile drawer override and the main content scroll surface.

## Non-goals

- Do not change navigation content, routes, typography, colors or page behavior.
- Do not remove or change the 85% visual scale.
- Do not alter Tauri monitor-based window sizing.
- Do not add JavaScript resize observers or scroll state.

## Acceptance

- Sidebar background and right boundary continue to the bottom of the host window.
- No unpainted strip remains beneath the 85%-scaled root.
- Main content remains independently scrollable.
- `npm run build`, `npm run desktop:build` and `git diff --check` pass.
- A packaged Desktop screenshot confirms the full-height shell.

## Rollback

Close the dedicated PR and delete `V-V0-sidebar-full-height`. The sidebar anchoring branch remains unchanged.
