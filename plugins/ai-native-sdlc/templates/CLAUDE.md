# <Project name>

<One line: what this project is.>

## Workflow
This repo follows the ai-native-sdlc workflow: intent → spec → plan → build → review → release. Each change lives in `intent/<date>-<slug>/`. Don't write code without an approved plan.md; run `/ai-native-sdlc:sdlc-workflow` to see where things stand.

## Stack
<Filled in by /ai-native-sdlc:setup-stack after the spec picks a stack.>

## Commands
<Filled in by setup-stack. Each command, with what healthy output looks like.>
- Build: `<cmd>` (ends with "<healthy output>")
- Test: `<cmd>` (all green; never skip or delete a failing test)
- Lint: `<cmd>` (zero warnings)

Run build, test and lint before reporting any task complete, and paste the output. If a test fails, fix the code, not the test.

## Conventions
- <only the conventions that matter, one line each>

## Architecture
- <which folder holds what>

## Things Claude gets wrong
<When Claude makes the same mistake twice, the correction goes here.>
