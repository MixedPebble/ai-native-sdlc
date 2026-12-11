---
name: build
description: Build and Test stages. Implement an approved plan.md step by step, checking each step with the project's tests, keeping plan.md in sync, and verifying the result with the verifier subagent. Use when the user asks to implement or build an approved plan.
argument-hint: [intent folder]
---
# Implement plan.md

Target: $ARGUMENTS. If it's empty, use the most recent folder under `intent/` whose plan.md says `Status: approved`. Without an approved plan, stop and point to `/ai-native-sdlc:plan-build`.

## Before starting

- Create a branch: `feat/<intent-slug>` (or `fix/…`). Never work on main.
- Read `.claude/sdlc.json` for the test, typecheck and build commands. If it's missing, run the `setup-stack` skill first.
- For plan steps marked as parallel, offer to run them in separate worktrees (`claude --worktree <name>`), at most two or three at a time.

## The loop, for each step in plan.md

1. Implement the step. Follow the policy skills that apply (security, architecture, UX) and CLAUDE.md.
2. Write or update the tests the plan named for this step.
3. Run the test command. If it fails, fix the **code**, not the test. Never skip, delete or weaken a failing test to make it pass.
4. Commit the step with a message that cites the requirement IDs it covers.

The hooks format and lint every edited file automatically. If a hook blocks an edit, read its reason and comply; don't work around it.

## When the work leaves the plan

If you have to do something plan.md didn't say, update plan.md in the same commit and tell the user. A diff that doesn't match its plan fails review.

## Done means verified

When every step is complete:

1. Run every command in `checks` from `.claude/sdlc.json`, in order and paste the real output. If one can't run, say why and report it as not run; never as passed. Stop any server you started.
2. Hand off to the `verifier` subagent. Its fresh context isn't colored by the assumptions that produced the code. Fix anything it reports and verify again.
3. Optionally run the `code-simplifier` subagent on the changed files, then re-run the tests.
4. Set plan.md to `Status: implemented`, commit, and recommend starting the next stage in a **new session** in this folder: `/ai-native-sdlc:review`. Don't offer to run it in this session. A fresh session works only from the committed files, so nothing from this conversation leaks in (see the `sdlc-workflow` skill). A reviewer that didn't write the code catches more.

Never report a task complete without the checks' output in hand.
