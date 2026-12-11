---
name: ship
description: Open a pull request for the current branch and look after it until it is green, working through review comments and failing checks. Use when the user asks to open a PR, ship a branch, or get a PR ready to merge.
disable-model-invocation: true
allowed-tools: Bash(gh pr *), Bash(gh run *), Bash(git push*), Bash(git status*), Bash(git log*), Bash(git diff*)
---
# Ship the branch

Requires the GitHub CLI (`gh`), signed in. If it isn't available, say so and stop.

## 1. Open the PR

1. Check the change's `review.md`. If there's none for the latest commit, or it still has open Important findings, stop and tell the user to run `/ai-native-sdlc:review` (and `/ai-native-sdlc:address-review` for fixes) in new sessions first.
2. Push the branch. Never push to main directly.
3. Open the PR with `gh pr create`. The body includes:
   - a link to the change's intent.md, spec.md and plan.md,
   - the requirements covered (R-numbers),
   - the output of the final test run.

## 2. Look after it

Repeat until the PR is green and waiting only on the user's approval:

1. `gh pr checks` for failing checks. Read the logs with `gh run view --log-failed`, fix the cause, push.
2. `gh pr view --comments` for unresolved review comments, from people or the AI reviewer. Address each one, push, and reply with what changed.
3. If a comment asks for something outside the spec, don't do it. Reply that it needs a new intent.

Stop after five rounds, or when a fix needs a decision only the user can make, and report where things stand.

## 3. Hand off

Tell the user the PR is ready for their approval. **Never merge it yourself.** The merge is the human approval gate.
