---
name: spec
description: Design stage. Turn an approved intent.md into spec.md, the requirements and design decisions, applying the policy skills and flagging conflicts. Use when the user asks for a spec or design for an approved intent.
argument-hint: [intent folder]
---
# Write spec.md

Target: $ARGUMENTS. If it's empty, use the most recent folder under `intent/` whose intent.md says `Status: approved`. If none is approved, stop and point to `/ai-native-sdlc:intent-writer`.

## 1. Read

- The intent.md, in full, including its Examples and Ideas so far.
- Every policy skill that applies: `security-baseline`, `brand-guidelines`, `ux-guidelines`, `architecture-principles`, and any of the user's own policy skills. Load them; don't work from memory.
- `CLAUDE.md` and the existing code, if any, so the spec fits what's there.

Work only from these files, not from anything said earlier in this session. If something you need isn't in them, ask the user, then add the answer to intent.md so the record stays complete.

## 2. Answer the blocking questions first

If the intent has **[blocking]** open questions, research those before any design work. For each one, report the answer and the evidence. If an answer sinks the idea, or changes it a lot (the data doesn't exist, or costs far more than the constraints allow), stop and tell the user before writing anything else. They may want to revise the intent.

## 3. Research

For each remaining open question that needs research:

1. **Find your own options first.** Before looking at the intent's "Ideas so far", work out what approaches exist from your own research. This stops the author's ideas from anchoring the search.
2. **Then evaluate the author's ideas alongside yours,** on the same criteria.
3. **Test every option against the intent's Examples.** Treat them as test cases. For a data source: would it have listed the events the author missed? For an approach: would it have picked the cases the author called exactly right? Say plainly which examples each option would and wouldn't have caught.
4. Cite your sources.

For broad research, use a deep or supervised research skill if the user has one, or the `researcher` subagent.

## 4. Decide

The spec is the "how" at the design level: requirements, the shape of the system, and the standards it must meet. It stops short of files and order of work, which belong to plan.md.

- **Stack.** If the project has no stack yet, recommend one and say why in a sentence or two. Prefer mainstream languages. For anything that will be maintained, prefer a typed setup (TypeScript, or Python with type hints and a checker) so the compiler catches mistakes. Ask the user to confirm.
- **Requirements.** Number them (R1, R2…) so the plan and review can cite them. Each one must be testable.
- **Policies.** Write each applicable policy rule into the spec as a requirement, citing the skill it came from.
- **Build order.** If the intent has pieces that could ship separately (collecting data vs. using it, say), recommend an order and say why, usually the piece the others depend on first. If a piece is big enough to be its own change, recommend splitting the intent, and say where the line falls.

### Keep it lean

- **Spec only the first piece.** When you recommend splitting, write requirements for the first piece only. Name the later pieces in one line each under Out of scope, as future intents, and point to any research they can reuse. Don't tag requirements for pieces that aren't being built now.
- **MVP-sized.** Every requirement must serve the intent's success measures for this stage. Anything that only prepares for later stages (more users, more cities, extra integrations) goes in a "Later" list, not in Requirements. When in doubt, ask.
- **Design level only.** Say what the system does, its main parts and how they connect, and the standards it meets. Leave table layouts, field lists, library choices beyond the stack, and file or component layout to plan.md.
- **Aim for a spec the user can read in one sitting.** If it runs past about 200 lines or 25 requirements, look for what belongs in Later or in plan.md, and say so when you present it.

## 5. Write

Create `spec.md` beside the intent from `templates/spec.md` in this plugin's folder (`${CLAUDE_PLUGIN_ROOT}/templates/spec.md`), with `Status: draft`.

The **Concerns** section is required. List every place where:
- two policies conflict, or a policy conflicts with the intent,
- an Example isn't covered by the chosen design,
- an open question is still unanswered,
- you made an assumption the user should check.

Write "None" only if there really are none.

## 6. The gate

Walk the user through the blocking answers and the Concerns first; those are what an analyst would have escalated. Then the rest. Revise until they approve, set `Status: approved`, and commit as `spec: <title>`.

If writing the spec showed that the intent was wrong or incomplete, fix intent.md in the same commit.

## 7. Next

- If `.claude/sdlc.json` doesn't exist yet, run the `setup-stack` skill now, since the stack is now known.
- Then recommend starting the next stage in a **new session** in this folder: `/ai-native-sdlc:plan-build`. Don't offer to run it in this session. A fresh session works only from the committed files, so nothing from this conversation leaks in (see the `sdlc-workflow` skill).
