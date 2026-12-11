---
name: review
description: Deploy stage. Review the current branch's changes against REVIEW.md, the spec and the plan, in separate bug, security and compliance passes, with findings ranked Important or Nit, and save them to review.md. Report only, never fix. Use when the user asks to review changes before opening or merging a PR.
argument-hint: [base branch, default main]
---
# Review the branch

Base: $ARGUMENTS (default `main`). Review `git diff <base>...HEAD`.

**This skill reports; it never fixes.** Don't edit code, and don't offer to fix anything in this session. The reviewer finds, a separate session fixes, and the user decides which findings to act on. A reviewer that fixes ends up grading its own fixes.

## Read first

- `REVIEW.md` at the repo root. If it's missing, use `${CLAUDE_PLUGIN_ROOT}/templates/REVIEW.md` and suggest running `/ai-native-sdlc:setup-ci` to install it.
- The spec.md and plan.md for this change. Find them through the branch name or the requirement IDs in the commit messages.
- If there's an earlier `review.md` in the change's folder, read it. This review must say whether each earlier finding is now fixed.
- `CLAUDE.md` and the policy skills that apply.

## Check the tests

Run the test command from `.claude/sdlc.json`, or, if the suite is slow, confirm that the latest build or fix commit recorded a green run. State which you did and the result. Failing tests are an Important finding.

## Run the passes

Run each pass separately and tag every finding with its pass:

1. **Bugs**: logic errors, broken edge cases, regressions.
2. **Security**: check against the `security-baseline` skill.
3. **Compliance**: does the diff do what spec.md requires (cite R-numbers) and match plan.md? Flag any work that isn't in the plan, and any requirement with no test.

Severity follows REVIEW.md. By default, **Important** means it would break behavior, leak data or break a policy; everything else is a **Nit**. A nit that leads the app to show the user wrong information is Important. Report at most five nits and summarize the rest as a count. Skip generated files and anything CI already enforces.

## Save the findings

Write the review to `review.md` in the change's intent folder, from `${CLAUDE_PLUGIN_ROOT}/templates/review.md`. If one already exists, add a new round at the top and keep the earlier rounds. Number every finding (I1, I2 for Important; N1, N2 for nits) so a fix session can name them. Set `Status: open`, or `Status: clean` if there are no Important findings.

Commit it as `review: <title>, round <n>`. A review file is the only thing this skill writes.

## Report

In the chat, lead with the Important findings, each with file, line, what's wrong and a suggested fix. Then the nits. Finish with a one-line verdict: "Ready for PR" or "Fix N Important findings first."

Then end with: to fix findings, start a **new session** and run `/ai-native-sdlc:address-review`, then review again in another new session. Don't offer to do the fixes here.

You don't approve anything. Approval is the user's, at merge.

## Feed it back

If a finding is a mistake Claude has made before in this repo, add a one-line rule to CLAUDE.md under "Things Claude gets wrong", so the next session avoids it. Commit it together with review.md.
