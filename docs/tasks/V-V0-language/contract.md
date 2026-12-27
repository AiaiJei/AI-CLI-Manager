# Chinese language support task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Activate the Settings language selector, add Simplified Chinese UI copy and make Chinese the default locale.
- **Branch:** `V-V0-language-zh-default`
- **Base:** `V-V0-sidebar-full-height`
- **PR:** Dedicated stacked PR; do not merge as part of this task.

## Scope

1. Add a small React language context with `zh` and `en` locales.
2. Start each new app session in Simplified Chinese.
3. Make Settings > Language switch the active app locale between Chinese and English.
4. Translate shell navigation, page titles and the visible page copy across all eight feature areas.
5. Keep the locale in React session state only; update the document `lang` attribute for accessibility.
6. Document that locale choice is not persisted in this frontend-only prototype.

## Non-goals

- Do not add an i18n dependency or a disk persistence layer.
- Do not change routes, feature behavior, sample provider/model identifiers or desktop window behavior.
- Do not localize external engine/model/provider identifiers or user-entered names.

## Acceptance

- A fresh application session displays Chinese navigation and content by default.
- Changing the Settings language selector updates the shell and all feature pages immediately.
- Switching back to English restores English labels without remounting the app.
- The HTML document language changes between `zh-CN` and `en`.
- `npm run build` and `git diff --check` pass.
- Desktop package builds and the Settings selector works in the packaged app.

## Rollback

Close the dedicated PR and delete `V-V0-language-zh-default`. The full-height sidebar branch remains unchanged.
