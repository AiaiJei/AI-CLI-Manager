# Sidebar anchoring task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Remove the desktop sidebar's floating-layer appearance while keeping navigation fixed relative to the scrolling content.
- **Branch:** `V-V0-sidebar-anchoring`
- **Base:** `V-V0-scrollbar-polish`
- **PR:** Dedicated stacked PR; do not merge as part of this task.

## Scope

1. Make the desktop sidebar a second-row grid child of the App Shell instead of a fixed viewport layer.
2. Let the shell's grid define the sidebar width and height.
3. Keep `main-content` as the only desktop scrolling surface.
4. Preserve the mobile fixed drawer behavior under the existing responsive breakpoint.

## Non-goals

- Do not change navigation items, routes, content, colors or typography.
- Do not alter the Tauri window size policy.
- Do not add JavaScript scroll or resize state.

## Acceptance

- Desktop sidebar is physically attached to the App Shell below the custom titlebar.
- Sidebar remains visually fixed while main content scrolls.
- Mobile drawer still uses fixed positioning and its existing toggle behavior.
- `npm run build` passes.
- `npm run desktop:build` passes.
- `git diff --check` passes.

## Rollback

Close the dedicated PR and delete `V-V0-sidebar-anchoring`. The scrollbar polish branch remains unchanged.
