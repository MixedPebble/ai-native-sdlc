---
name: intent-writer
description: Turn an idea, ticket, bug or incident into an intent.md (the what and why of one change) using the template. Use when the user describes something they want built, changed or fixed, or asks to write up, capture or log an idea or intent.
argument-hint: [idea or ticket]
---
# Write an intent.md

An intent captures **what** is wanted and **why**, in the author's words. It says nothing about how to build it; that belongs in spec.md.

Input, if any: $ARGUMENTS

Talk in plain conversation. Don't use multiple-choice question prompts: they push the author into picking from your options instead of saying what they mean.

## 1. Interview

Ask two or three questions at a time, and only about what's still missing.

**The basics**
- What can't people do today, and who's affected?
- What does better look like?
- What's out of scope?
- Constraints: security, data, auth, cost, deadlines, systems we can't touch.

**Examples.** Always ask all three. They're the most useful part of an intent, and the spec uses them as test cases.
1. How is this handled today, and why does that fall short?
2. Two or three recent, real times it went wrong.
3. Two or three real cases of exactly the right thing.

**Success.** For "how will we know it worked?", push for measures someone could actually check: a count, a share, a yes or no. "It feels better" isn't checkable; "at least 3 a week I'd go to" is.

**Be a sparring partner.** Offer angles the author may not have considered, push back on vague answers, and ask edge cases ("would X count?"). Mark your own suggestions clearly as suggestions. Only what the author confirms goes in the file, in their words.

**Research** is fine when it answers a "what" question (who the users are, what already exists). Research into how to build it, or whether it can be built, waits for the spec. If a question could sink the whole idea (the data doesn't exist, the cost is out of reach), don't research it here: record it as a **[blocking]** open question so the spec answers it first.

Stop when an engineer who wasn't in this conversation could plan against it.

## 2. Check the size

One intent is one change the author could accept or reject as a whole. Look for two kinds of split:

- **Growth stages** (just me → friends → public). Scope this intent to the first stage and name the later ones under `Related:` as planned follow-ups. Don't write files for them; they get their own intent when they're next.
- **Separable pieces within this stage** (collecting data vs. using it, say). If each could ship and be checked on its own, propose splitting. If the author keeps them together, add an open question asking the spec to recommend a build order.

## 3. Write the file

Create `intent/<YYYY-MM-DD>-<short-slug>/intent.md` from `templates/intent.md` in this plugin's folder (`${CLAUDE_PLUGIN_ROOT}/templates/intent.md`).

- **Author:** the name the user goes by. If you're not sure, ask; `git config user.name` is a fallback, not the answer.
- Use the author's own words wherever you can, quoting them for the problem and examples.
- Keep it to about a page.
- **Open questions** are phrased neutrally, with no solutions inside them ("How can the app learn my interests with little effort from me?", not "Should it use a swipe deck or connected accounts?"). Mark any that could sink the project as **[blocking]**.
- **Ideas so far:** the author's candidate solutions go in their own section, so they don't steer the research.
- Set `Status: draft`.

## 4. The gate

Show the full draft and ask the user to correct it. Revise until they approve, then set `Status: approved` and commit it as `intent: <title>`.

Never mark an intent approved on your own. Working solo, the user's "approved" is the product owner's sign-off.

When it's approved and committed, recommend starting the next stage in a **new session** in this folder: `/ai-native-sdlc:spec`. Don't offer to run it in this session. A fresh session works only from the committed files, so nothing from this conversation leaks in (see the `sdlc-workflow` skill). Working solo, there's no need to wait for a merge before writing the spec.
