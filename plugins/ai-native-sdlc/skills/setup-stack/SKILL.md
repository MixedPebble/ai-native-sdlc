---
name: setup-stack
description: Configure this project's formatter, linter, test command and protected paths in .claude/sdlc.json so the plugin's hooks can enforce them. Run after the spec picks a stack, or when the stack or tooling changes.
---
# Set up the stack

The plugin's hooks read `.claude/sdlc.json`. Until it exists they do nothing, which is why this runs after the spec has chosen a stack and not in `new-project`.

## 1. Find the stack

Read the approved spec.md and any existing manifests (`package.json`, `pyproject.toml`, `pom.xml`, `build.gradle`). If they disagree, ask the user.

## 2. Pick tools

Start from the closest preset and confirm with the user before installing anything:

| Stack | Format (per file) | Lint (per file) | Test | Typecheck |
|---|---|---|---|---|
| JavaScript / Node | `npx prettier --write {file}` | `npx eslint --fix {file}` | `npm test` (Vitest or Jest) | none |
| TypeScript | as JavaScript | as JavaScript | `npm test` | `npx tsc --noEmit` |
| Python | `ruff format {file}` | `ruff check --fix {file}` | `pytest -q` | `mypy .` or `pyright` |
| Java (Maven) | none per file | none per file | `mvn -q test` | built into the build |

`{file}` is replaced with the edited file's path. Per-file commands must be fast, because they run after every edit. The full test suite and typecheck run at the end of a task, not after each edit.

## 3. Make the checks one command each

Make sure build, test and lint each run with a single command that exits non-zero on failure. Add `package.json` scripts, a Makefile target or the equivalent if needed, and install the dev dependencies once the user agrees.

**Keep tests apart from the running app.** End-to-end and database tests get their own ports and their own database, never the ones a dev or preview server uses. Then a running demo can't block the tests, and the tests can't wipe the demo's data. Put those ports and the test database name in the test config, and note them in CLAUDE.md.

## 4. Write .claude/sdlc.json

Copy `${CLAUDE_PLUGIN_ROOT}/templates/sdlc.json` and fill it in:

- `commands`: the format, lint, test, typecheck and build commands. Leave a command as `""` to skip it.
- `checks`: every command a stage must run before calling work done, in order, slow ones included (end-to-end, database tests). This is the one list build, fix, address-review, review, release and the verifier all run.
- `formatExtensions`: the file extensions the per-file commands apply to.
- `protectedPaths`: globs Claude must never edit, such as generated code, vendored code, lockfiles and migrations once applied. Ask the user which paths apply.
- `testPaths`: globs that match test files. These are locked during `/ai-native-sdlc:fix`.
- `productionPatterns`: regexes for commands that release to production, like `--prod` or `npm publish`. These always ask the user first.

Commit `.claude/sdlc.json`. Don't put secrets in it.

## 5. Update CLAUDE.md

Fill in the Commands section with the real commands and what healthy output looks like, and the Stack line. Keep CLAUDE.md under a page.

## 6. Check it works

Edit a source file trivially and confirm the formatter ran. Then run the test command and confirm it exits 0 (or fails for a known reason, on an empty project). Report what you checked.
