---
name: sdlc-workflow
description: The AI-native SDLC process this plugin runs (Plan → Design → Build → Test → Deploy → Maintain) and which stage or command comes next. Use when the user asks where a change stands, what to do next, how the process works, or starts work in a repo that has an intent/ folder.
---
# AI-native SDLC workflow

Work moves through six stages. Each stage ends by committing one file, and the next stage starts by reading it. The chain of commits is the audit trail.

| Stage | Command | Reads | Writes | Human gate |
|---|---|---|---|---|
| Plan | `/ai-native-sdlc:new-project` (first time) or `/ai-native-sdlc:intent-writer` | the conversation | `intent/<id>/intent.md` | Author corrects and approves the intent |
| Design | `/ai-native-sdlc:spec` | intent.md + policy skills | `intent/<id>/spec.md` | Approve the spec, settle flagged conflicts |
| Build | `/ai-native-sdlc:plan-build`, then `/ai-native-sdlc:build` | spec.md + codebase | `intent/<id>/plan.md`, code, tests | Approve plan.md before any code |
| Test | runs inside build; `/ai-native-sdlc:fix` for bugs | plan.md | passing checks | None routine |
| Deploy | `/ai-native-sdlc:review`, then `/ai-native-sdlc:address-review` (new session), review again, then `/ai-native-sdlc:ship`, `/ai-native-sdlc:release` | REVIEW.md, spec, plan, review.md | `intent/<id>/review.md`, PR, release | Pick which findings to fix; approve merge and production release |
| Maintain | `/ai-native-sdlc:diagnose` | an alert, bug or ticket | a new `intent.md` | Triage: fix now, schedule or dismiss |

## Where things live

- Each change gets its own folder: `intent/<YYYY-MM-DD>-<slug>/` holding `intent.md`, `spec.md`, `plan.md` and, after review, `review.md`. One folder per change, never one master file. A later change to the same feature is a new folder.
- `CLAUDE.md` at the repo root: this project's commands, conventions and recurring mistakes.
- `.claude/sdlc.json`: the stack's format, lint and test commands, the full `checks` list every stage runs, plus protected paths. The plugin's hooks read it, and do nothing until it exists.
- `REVIEW.md` at the repo root: what the AI reviewer checks and what counts as Important.

## Rules that hold in every stage

1. Never skip a gate. If the file a stage reads doesn't exist or isn't approved, stop and say which command produces it.
2. If a later stage finds a gap in an earlier file (planning finds the spec is wrong, say), update that earlier file in the same commit. Don't decide it quietly downstream.
3. Each file has a `Status:` line: `draft`, `approved`, `implemented` or `closed`. Only the user changes a file to `approved`.
4. Working solo, the user is author, product owner and release approver. Ask them at each gate; don't assume approval.
5. **One stage per session.** Start each stage in a new session that reads only the committed files. That keeps the earlier conversation (rejected ideas, half-decisions) from leaking in, leaves room for the stage's own work, and tests that the files stand on their own. If a stage needs something the files don't say, the fix is to add it to the right file, not to carry the conversation over.
6. **Checks are never skipped silently.** The checks every stage runs are the `checks` list in `.claude/sdlc.json`, slow ones included. If one can't run, say which check, what's blocking it (a server holding its port, a missing database, say) and report it as **not run**, never as passed. Ask the user before stopping or changing anything they started, like a preview server; stop anything you started yourself before you finish, or say it's still running.
7. **Stop when it's good enough.** A review with no Important findings means the change is done with review. Leftover nits are logged in review.md for later, not looped on. Recommend the next stage instead of another fix round.

## Answering "where are we?"

List the folders under `intent/`, read each `Status:` line, and report each change's stage and the next command to run.
