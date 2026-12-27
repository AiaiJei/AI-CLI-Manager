# Global custom select verification

- **Snapshot:** `V-V0-global-select` before PR creation
- **Base:** `V-V0-navigation-sections`
- **Date:** 2026-12-27

## Executed checks

| Command / check | Result | Purpose |
|---|---|---|
| `npm run build` | PASS | Type-check and bundle the shared custom select and all migrated call sites. |
| `npm run desktop:build` | PASS | Build the Windows Desktop app and NSIS installer. |
| `git diff --check` | PASS | Confirm source and task documentation formatting. |
| Native select audit in `src/` | PASS | No feature-page `<select>` elements remain. |
| Browser interaction QA | PASS | Pointer selection, keyboard navigation, Enter selection, Escape close and outside-click close. |
| Packaged Desktop screenshot | PASS | Confirm dark portal popup styling in Settings and render of feature dropdowns in Models. |

## Interaction evidence

- Settings language dropdown opens the shared menu and changes the UI/document language.
- ArrowDown + Enter selects English; the Settings heading becomes `Settings` and document language becomes `en`.
- Theme dropdown changes from `Dark` to `System`.
- Project default engine dropdown changes from `OMP CLI` to `Pi CLI (后续计划)`.
- Escape closes the open menu; clicking outside closes it.
- Popup renders above the Settings panel with dark surface, selected checkmark, hover state and no native OS menu.
- No browser page errors were reported during interaction QA.

## Not run

- `npm test` — **NOT_RUN**: no test script is configured in the current V0 package.
- Screen-reader automation — **NOT_RUN**: ARIA combobox/listbox/option roles and active-descendant state were inspected through DOM-level QA, but no assistive technology harness is configured.

## Scope evidence

- A shared `Select` component now owns trigger, listbox, keyboard handling, outside dismissal and popup positioning.
- All existing selection controls use this component: model mappings, extension category, monitor range, log level, project defaults, workspace engine, theme and language.
- Existing choice values and state effects are preserved; project defaults and theme now have explicit local session state.
