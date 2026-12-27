# Scrollbar component polish task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Optimize the vertical scrollbar component based on PR #4's frameless Desktop UI.
- **Branch:** `V-V0-scrollbar-polish`
- **Base:** `V-V0-desktop-window-adaptive`
- **PR:** Dedicated stacked PR; do not merge as part of this task.

## Scope

1. Hide the outer browser/WebView page overflow so the application owns scrolling.
2. Apply a narrow dark scrollbar track and thumb consistent with the Desktop theme.
3. Style hover, active and corner states for Chromium/WebView2.
4. Apply thin scrollbar colors for Firefox-compatible rendering.
5. Reserve stable scrollbar space on the main content scroller to reduce layout shift.

## Non-goals

- Do not change page content, routes, layout dimensions or scroll behavior.
- Do not replace native scrolling with a JavaScript scroll implementation.
- Do not add custom scroll buttons or alter keyboard, wheel, touch or drag semantics.
- Do not change Tauri window sizing or frontend business behavior.

## Dependencies and roles

- Depends on the frameless Desktop shell and adaptive window sizing from PR #4.
- Implementation role owns the global scrollbar styles and scroll-container boundary.
- Review role checks the desktop screenshot, overflow behavior and build output.

## Acceptance

- The outer white system scrollbar is no longer visible in the Desktop shell.
- The main content retains vertical scrolling with a narrow dark thumb.
- Hover and active thumb states remain visible against the dark track.
- `npm run build` passes.
- `npm run desktop:build` passes.
- `git diff --check` passes.

## Rollback

Close the dedicated PR and delete `V-V0-scrollbar-polish`. The adaptive window branch remains unchanged.
