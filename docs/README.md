# Repository Architecture

This directory contains repository-level architecture, design, development and release documentation.

## Top-level boundaries

- `src/` — React frontend application.
- `src-tauri/` — Tauri and Rust native boundary.
- `public/` — static frontend assets.
- `tests/` — automated frontend and integration tests.
- `scripts/` — repeatable development and release automation only.
- `.github/` — repository automation and contribution templates.

Generated output such as `dist/`, `node_modules/`, `src-tauri/target/` and `src-tauri/gen/schemas/` is not source architecture and must remain ignored.
