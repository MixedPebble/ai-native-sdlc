---
name: plan-build
description: Build stage, step one. Turn an approved spec.md into plan.md, the implementation plan of files, order of work, risks and the tests that prove it, before any code is written. Use when the user asks to plan the implementation of an approved spec.
argument-hint: [intent folder]
---
# Write plan.md

Target: $ARGUMENTS. If it's empty, use the most recent folder under `intent/` whose spec.md says `Status: approved`. If none is approved, stop and point to `/ai-native-sdlc:spec`.

**Write no code in this step.** If the session isn't already in plan mode, tell the user they can switch with Shift+Tab, which stops any file edits until they accept the plan. Either way, edit nothing but plan.md.

## 1. Research the codebase

Read intent.md, spec.md and CLAUDE.md. Then work out how the spec fits the existing code. For a large or unfamiliar codebase, hand the exploration to the `researcher` subagent so its findings come back as a summary instead of filling this context.

If the research turns up a gap or error in the spec, stop and propose the fix to spec.md. Don't settle it quietly in the plan.

## 2. Write the plan

Create `plan.md` beside the spec from `${CLAUDE_PLUGIN_ROOT}/templates/plan.md`:

- **Files that change**: every file to be created or edited, and why.
- **Order of work**: small steps, each leaving the build green.
- **Tests that prove it**: which test covers which requirement (R1, R2…). Every requirement needs one.
- **Risks**: what could break, which step is riskiest, and what you'd watch for.
- **Alternatives**: options you considered and rejected, one line each.
- **Parallel work**: steps that touch separate files and could run in separate worktrees.

## 3. The gate

Invite the user to challenge it: what could this break, what's the riskiest step, what didn't you choose? Iterate until someone who never saw this conversation could implement it from plan.md alone.

When the user approves, set `Status: approved`, commit as `plan: <title>`, and recommend starting the next stage in a **new session** in this folder: `/ai-native-sdlc:build`. Don't offer to run it in this session. A fresh session works only from the committed files, so nothing from this conversation leaks in (see the `sdlc-workflow` skill).
