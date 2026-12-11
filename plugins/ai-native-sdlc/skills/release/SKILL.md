---
name: release
description: Prepare a production release of merged work, with a changelog, version bump and checks, and stop at the production gate for the user's approval. Use when the user asks to release, deploy to production or cut a version.
disable-model-invocation: true
---
# Release

The agent goes up to the production gate and never past it without the user's approval.

## 1. Prepare

1. Make sure you're on an up-to-date main with a clean working tree.
2. Run every command in `checks` from `.claude/sdlc.json`, in order and paste the output. Stop if anything fails or can't run.
3. Draft the changelog from the merged PRs since the last release, grouped by intent title.
4. Propose a version number and why. Bump it and commit once the user agrees.

## 2. Rehearse the rollback

Before releasing, confirm that the rollback path exists and is a single command (redeploy the previous version, or revert and redeploy). If there isn't one, say so. The user decides whether to release anyway.

## 3. The gate

Show the user what will be released, the version, the changelog and the exact deploy command. Then run that command.

Any command matching `productionPatterns` in `.claude/sdlc.json` makes the plugin's hook ask the user to approve it. That prompt is the gate. Never rephrase a command to dodge the pattern.

## 4. After

Run whatever health check the project has. Report the result and the rollback command. If a deploy fails, propose the rollback and wait for the user.
