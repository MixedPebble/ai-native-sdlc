---
name: fix
description: Fix a bug test-first. Reproduce it as a failing test, commit the test, lock the test files, then change only code until it passes. Use when the user reports a bug or asks to fix a failing behavior.
argument-hint: [bug description or issue]
disable-model-invocation: true
---
# Fix a bug, test first

Bug: $ARGUMENTS

A test that existed before the fix, and that the fix couldn't change, is the proof that the bug is gone.

## 1. Size it

If the fix is bigger than one small PR, or it changes behavior users rely on, write an intent with the `intent-writer` skill instead and stop here.

## 2. Reproduce

1. If you're on `main`, create a branch `fix/<slug>`. If you're already on a feature or fix branch, stay on it. For findings from a review, use `/ai-native-sdlc:address-review` instead.
2. Write a test that reproduces the bug.
3. Run it, and confirm it fails **for the reason you expect**. A test that fails for some other reason proves nothing.
4. Commit only the test: `test: reproduce <bug>`.

## 3. Lock the tests

Write the current timestamp to `.claude/sdlc-fix-lock` (it's gitignored). While it exists, the plugin's hook blocks edits to any file matching `testPaths` in `.claude/sdlc.json`. The lock expires on its own after six hours.

## 4. Fix

Change code only, until the new test and the full suite pass. If you're convinced the test itself is wrong, stop and tell the user why. Don't remove the lock yourself to get around it.

## 5. Finish

1. Delete `.claude/sdlc-fix-lock`.
2. Run every command in `checks` from `.claude/sdlc.json`, in order and paste the output. If one can't run, say why and report it as not run.
3. Commit as `fix: <bug>`, then recommend starting the next stage in a **new session** in this folder: `/ai-native-sdlc:review`. Don't offer to run it in this session. A fresh session works only from the committed files, so nothing from this conversation leaks in (see the `sdlc-workflow` skill).
4. If the bug came from production, suggest adding an eval case for it (see `templates/evals/README.md`) so it can't come back unnoticed.
