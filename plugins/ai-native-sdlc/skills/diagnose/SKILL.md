---
name: diagnose
description: Maintain stage. Investigate an alert, metric breach, bug report or ticket read-only, and write the finding up as a new intent.md so it re-enters the loop. Use when the user shares an alert, error spike, incident or bug report to look into.
argument-hint: [alert, error or ticket]
---
# Diagnose and close the loop

Signal: $ARGUMENTS

## 1. Investigate, read-only

Read logs, recent commits and deploys, CI runs and the code involved. **Change nothing** in this step: no edits, no restarts, no deploys.

Work out:
- what happened and since when,
- the most likely cause, with the evidence for it,
- whether a recent change is to blame (name the commit or PR),
- how bad it is: who's affected and whether it's getting worse.

## 2. Propose

Offer the smallest safe response:
- **Urgent, and a recent deploy is to blame:** propose the rollback command. The user runs it or approves it.
- **A small fix:** suggest `/ai-native-sdlc:fix`.
- **Anything bigger:** write it up as an intent.

## 3. Write the intent

Use the `intent-writer` format, with the anomaly and its evidence as the Problem, a proposed outcome, the affected systems, and open questions. Set `Status: draft` and add `Source: <alert or ticket>`.

## 4. Triage

The user decides: fix now, schedule, or dismiss. A dismissal with a reason is useful too. It tells you to adjust the alert threshold so the same noise doesn't come back.

Once a fix ships, suggest adding an eval case for this incident so it's caught next time.
