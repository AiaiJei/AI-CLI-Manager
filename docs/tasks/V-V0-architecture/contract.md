# Architecture framework task contract

- **Project:** AI CLI Manager Desktop
- **Repository:** `AiaiJei/AI-CLI-Manager`
- **Task:** Establish the first-level repository architecture framework.
- **Branch:** `V-V0-architecture-framework`
- **Base:** `V-V0-frontend-ui`
- **PR:** Dedicated stacked PR; do not merge as part of this task.

## Scope

1. Add tracked first-level boundaries: `.github/`, `docs/`, `public/`, `tests/` and `scripts/`.
2. Document responsibilities and migration order.
3. Add a minimal frontend-only CI check.
4. Add task and PR evidence templates.
5. Ignore Tauri generated output under `src-tauri/target/` and `src-tauri/gen/schemas/`.

## Non-goals

- Do not move existing feature code.
- Do not split `src/features/management`, `resources` or `operations` in this PR.
- Do not add real CLI, API, filesystem, credentials or Rust behavior.
- Do not merge PR #1 or this PR.

## Dependencies and roles

- Existing V0 frontend and Tauri shell are the only implementation dependencies.
- The implementation role owns the directory and documentation changes.
- Review role: inspect the resulting tree, scope and checks before PR acceptance.

## Acceptance

- The five new first-level directories are tracked with focused documentation or workflow files.
- Architecture boundaries and next migration stages are documented.
- `npm run build` passes.
- Generated desktop artifacts remain ignored.
- PR diff contains no feature behavior changes outside the architecture scope.

## Rollback

Close the dedicated PR and delete `V-V0-architecture-framework`. The base V0 branch remains unchanged.
