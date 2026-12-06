---
name: intent-writer
description: Turn an idea, ticket, bug or incident into an intent.md (the what and why of one change) using the template. Use when the user describes something they want built, changed or fixed, or asks to write up, capture or log an idea or intent.
argument-hint: [idea or ticket]
---
# Write an intent.md

An intent captures **what** is wanted and **why**, in the author's words. It says nothing about how to build it; that belongs in spec.md.

Input, if any: $ARGUMENTS

## 1. Interview first

Ask only what's still missing, two or three questions at a time:

- What can't people do today, and who's affected?
- What does better look like? How will we know it worked?
- What's out of scope?
- Constraints: security, data, auth, deadlines, systems we can't touch.

Research is fine when it answers one of these questions (who the users are, what exists already). Research into how to build it waits for the spec.

Stop when an engineer who wasn't in this conversation could plan against it.

## 2. Check the size

One intent is one change the user could accept or reject as a whole. If it would ship in phases (ingestion, then processing, then alerts, say), propose splitting it into linked intents and ask before writing.

## 3. Write the file

Create `intent/<YYYY-MM-DD>-<short-slug>/intent.md` from `${CLAUDE_PLUGIN_ROOT}/templates/intent.md`.

- Use the author's own words wherever you can.
- Keep it under a page.
- Put anything unresolved under Open questions instead of guessing.
- List related intents or ticket IDs under `Related:`.
- Set `Status: draft`.

## 4. The gate

Show the draft and ask the user to correct it. Revise until they approve, then set `Status: approved` and commit it as `intent: <title>`.

Never mark an intent approved on your own. Working solo, the user's "approved" is the product owner's sign-off.

When it's approved, offer to run `/ai-native-sdlc:spec` straight away. Working solo, the spec is written locally right after approval; there's no need to wait for a merge.
