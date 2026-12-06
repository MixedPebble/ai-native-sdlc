---
name: spec
description: Design stage. Turn an approved intent.md into spec.md, the requirements and design decisions, applying the policy skills and flagging conflicts. Use when the user asks for a spec or design for an approved intent.
argument-hint: [intent folder]
---
# Write spec.md

Target: $ARGUMENTS. If it's empty, use the most recent folder under `intent/` whose intent.md says `Status: approved`. If none is approved, stop and point to `/ai-native-sdlc:intent-writer`.

## 1. Read

- The intent.md, in full.
- Every policy skill that applies: `security-baseline`, `brand-guidelines`, `ux-guidelines`, `architecture-principles`, and any of the user's own policy skills. Load them; don't work from memory.
- `CLAUDE.md` and the existing code, if any, so the spec fits what's there.

## 2. Decide

The spec is the "how" at the design level: requirements, the shape of the system, and the standards it must meet. It stops short of files and order of work, which belong to plan.md.

- **Stack.** If the project has no stack yet, recommend one and say why in a sentence or two. Prefer mainstream languages. For anything that will be maintained, prefer a typed setup (TypeScript, or Python with type hints and a checker) so the compiler catches mistakes. Ask the user to confirm.
- **Requirements.** Number them (R1, R2…) so the plan and review can cite them. Each one must be testable.
- **Policies.** Write each applicable policy rule into the spec as a requirement, citing the skill it came from.
- **Research.** Do it now if a design decision depends on it: a library, an API's limits, an approach. Cite what you found.

## 3. Write

Create `spec.md` beside the intent from `${CLAUDE_PLUGIN_ROOT}/templates/spec.md`, with `Status: draft`.

The **Concerns** section is required. List every place where:
- two policies conflict, or a policy conflicts with the intent,
- the intent's open questions are still unanswered,
- you made an assumption the user should check.

Write "None" only if there really are none.

## 4. The gate

Walk the user through the Concerns first; those are what an analyst would have escalated. Then the rest. Revise until they approve, set `Status: approved`, and commit as `spec: <title>`.

If writing the spec showed that the intent was wrong or incomplete, fix intent.md in the same commit.

## 5. Next

- If `.claude/sdlc.json` doesn't exist yet, run the `setup-stack` skill now, since the stack is now known.
- Then tell the user the next step is `/ai-native-sdlc:plan-build`.
