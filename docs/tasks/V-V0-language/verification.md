# Chinese language verification

- **Snapshot:** `V-V0-language-zh-default` before PR creation
- **Base:** `V-V0-sidebar-full-height`
- **Date:** 2026-12-27

## Executed checks

| Command / check | Result | Purpose |
|---|---|---|
| `npm run build` | PASS | Type-check and bundle the locale context and translated feature pages. |
| `npm run desktop:build` | PASS | Build the localized Windows Desktop app and NSIS installer. |
| `git diff --check` | PASS | Confirm source and documentation formatting. |
| LSP `references` for `useLanguage` | PASS | Confirm the context hook is consumed by the shell and all feature pages. |
| Browser route QA | PASS | Fresh browser session defaults to Chinese; Settings switches to English and back; all eight routes render translated headings. |
| Packaged Desktop QA | PASS | Settings language control switched English and restored Chinese in the native app; Models page rendered Chinese after restart. |

## Runtime evidence

- Fresh browser session: `document.documentElement.lang = zh-CN`, Settings heading `设置`, Chinese navigation visible.
- English switch: Settings heading `Settings`, English navigation visible, `document.documentElement.lang = en`.
- Chinese restore: Settings heading `设置`, Chinese navigation visible, `document.documentElement.lang = zh-CN`.
- Packaged Desktop: Chinese default visible in the navigation, Settings and Models pages.

## Not run

- `npm test` — **NOT_RUN**: no test script is configured in the current V0 package.
- Locale persistence across relaunch — **NOT_RUN**: the contract intentionally keeps language session-only.

## Scope evidence

- Default locale is `zh` in `LanguageProvider`.
- Settings owns the language selector and updates the shared provider state.
- Locale choice is not persisted to disk.
