---
name: address-review
description: Fix the findings in a change's review.md that the user picks, each test-first on the current branch, then hand back to review. Use when the user asks to fix, address or work through review findings.
argument-hint: [finding IDs, e.g. I1 I2 N1]
disable-model-invocation: true
---
# Address review findings

Findings to fix: $ARGUMENTS

Run this in a new session, not the one that wrote the review.

## 1. Choose

1. Find the latest `review.md` under `intent/` with `Status: open`, and read its newest round, plus the spec.md and plan.md beside it.
2. If no finding IDs were given above, list the open findings and ask the user which to fix. Recommend the Important ones only; nits are optional and can stay logged for later. Don't fix anything they didn't pick.
3. Stay on the current branch. If it's `main`, create `fix/<intent-slug>-review` first.

## 2. Fix each finding, test first

For each finding the user picked, in order:

1. **Bugs:** write a test that reproduces it, run it, and confirm it fails for the reason the review gives. Commit only the test: `test: reproduce <ID> <short description>`. Then write the current timestamp to `.claude/sdlc-fix-lock` so the hooks lock the test files, and change code until the test and the full suite pass. Delete the lock afterwards.
2. **Compliance gaps** (a missing test, a plan mismatch): add the missing test, or update plan.md's "Changes during build" to record the deviation.
3. **Disagreeing with a finding:** if you think a finding is wrong, don't fix it. Say why, and let the user decide.
4. Commit each finding separately: `fix: <ID> <short description>`.

If a fix would change behavior the spec defines, stop and ask. It may need a spec change instead.

## 3. Record

In review.md's newest round, mark each picked finding `fixed in <commit>`, `won't fix: <user's reason>` or `disputed: <why>`. Leave the rest as they are. Commit as `review: record fixes for round <n>`.

## 4. Hand back

Run every command in `checks` from `.claude/sdlc.json`, in order and paste the output. If one can't run, say why and report it as not run (see the `sdlc-workflow` rules). Then recommend starting a **new session** to run `/ai-native-sdlc:review` again, which checks the fixes against the findings. Don't run the review in this session.
