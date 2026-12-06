---
name: setup-ci
description: Install the Test, Deploy and Maintain scaffolding into this repo, meaning REVIEW.md, GitHub workflows for Claude PR review and @claude mentions, an eval suite skeleton and a monitoring bands file. Use when the user asks to set up CI, PR review, evals or monitoring.
disable-model-invocation: true
---
# Set up CI, review and evals

Copy from `${CLAUDE_PLUGIN_ROOT}/templates/`, skipping any file that already exists (list what you skipped). Ask before adding each group.

## 1. Review policy

- `REVIEW.md` → repo root. Walk the user through the "Important" definition and the nit cap, and adjust them if they want.

## 2. GitHub workflows

- `github/workflows/claude.yml` → `.github/workflows/claude.yml`: lets `@claude` in PR and issue comments make changes.
- `github/workflows/claude-review.yml` → `.github/workflows/claude-review.yml`: reviews every PR against REVIEW.md.

Then tell the user what only they can do:
1. Install the Claude GitHub app on the repo. The easiest route is `/install-github-app` in Claude Code, which needs repo admin.
2. Add the `ANTHROPIC_API_KEY` repository secret.
3. Turn on branch protection for main, requiring a PR and their approval. That's the merge gate.

Mention that Anthropic's managed Code Review service is an alternative to the review workflow, with no YAML to maintain.

## 3. Evals (offer, don't push)

- `evals/` → `evals/`, and `github/workflows/agent-evals.yml` → `.github/workflows/agent-evals.yml`.

Explain that evals test the setup itself (CLAUDE.md, skills, hooks), and only become worth running once there are 20 or more real tasks to put in them. Until then the workflow stays as a skeleton.

## 4. Monitoring (later)

- `maintain/` → `ops/maintain/`. Help the user pick **one** metric with a stable baseline, like CI failure rate or post-deploy error rate. The detection script stays deterministic; Claude is only called when a band is breached, through `/ai-native-sdlc:diagnose`.

Commit each group separately.
