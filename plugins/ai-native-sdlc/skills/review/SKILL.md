---
name: review
description: Deploy stage. Review the current branch's changes against REVIEW.md, the spec and the plan, in separate bug, security and compliance passes, with findings ranked Important or Nit. Use when the user asks to review changes before opening or merging a PR.
argument-hint: [base branch, default main]
---
# Review the branch

Base: $ARGUMENTS (default `main`). Review `git diff <base>...HEAD`.

## Read first

- `REVIEW.md` at the repo root. If it's missing, use `${CLAUDE_PLUGIN_ROOT}/templates/REVIEW.md` and suggest running `/ai-native-sdlc:setup-ci` to install it.
- The spec.md and plan.md for this change. Find them through the branch name or the requirement IDs in the commit messages.
- `CLAUDE.md` and the policy skills that apply.

## Run the passes

Run each pass separately and tag every finding with its pass:

1. **Bugs**: logic errors, broken edge cases, regressions.
2. **Security**: check against the `security-baseline` skill.
3. **Compliance**: does the diff do what spec.md requires (cite R-numbers) and match plan.md? Flag any work that isn't in the plan, and any requirement with no test.

Severity follows REVIEW.md. By default, **Important** means it would break behavior, leak data or break a policy; everything else is a **Nit**. Report at most five nits and summarize the rest as a count. Skip generated files and anything CI already enforces.

## Report

Lead with the Important findings, each with file, line, what's wrong and a suggested fix. Then the nits. Finish with a one-line verdict: "Ready for PR" or "Fix N Important findings first."

You don't approve anything. Approval is the user's, at merge.

## Feed it back

If a finding is a mistake Claude has made before in this repo, add a one-line rule to CLAUDE.md under "Things Claude gets wrong", so the next session avoids it.
