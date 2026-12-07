# Spec: <title>

From: intent.md (<date>). Status: draft
Policy skills applied: <security-baseline, architecture-principles, ux-guidelines, brand-guidelines, …>

## Blocking questions
<Each [blocking] question from the intent, its answer and the evidence. "None" if the intent had none.>

## Summary
<Two or three sentences: what will be built and the main design choice.>

## Stack
<Language, framework, runtime, key libraries, and one line on why. "Existing" if unchanged.>

## Requirements
Each is testable. Cite the policy a requirement comes from.
- R1: <functional requirement>
- R2: <…>
- R3 (security-baseline): <e.g. every endpoint requires auth except /health>

## Design
<Components and how they interact, data model, interfaces and APIs, important flows. A diagram description if useful.>

## Build order
<If the intent has pieces that could ship separately: the recommended order and why, or a recommendation to split the intent. "Single piece" otherwise.>

## Examples check
| Example from the intent | Covered by the design? | How, or why not |
|---|---|---|
| <example> | yes / partly / no | <…> |

## Out of scope
- <Carried from the intent, plus anything deliberately deferred.>

## Answers to the intent's open questions
- <Question>: <answer, or "carried forward: …">

## Concerns
Policy conflicts, unanswered questions and assumptions to check. Write "None" only if there really are none.
- <concern>: <options and a recommendation>
