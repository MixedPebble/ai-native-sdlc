# ai-native-sdlc

A Claude Code plugin that runs a spec-first, AI-native software lifecycle, based on Anthropic's "AI-native SDLC playbook" (August 2026). Each stage commits one file that the next stage reads:

```
Plan        → intent/<date>-<slug>/intent.md     (what and why)
Design      → intent/<date>-<slug>/spec.md       (requirements and design)
Build       → intent/<date>-<slug>/plan.md       (files, order, tests) → code
Test        → checks run inside build; /fix is test-first
Deploy      → review (report only) → address-review → review again → PR → your approval → release behind a gate
Maintain    → an alert becomes a new intent.md, and the loop restarts
```

This repo is a **marketplace** holding one plugin, at `plugins/ai-native-sdlc/`.

## Requirements

- Claude Code
- Node.js 18+ (the hooks are Node scripts with no dependencies)
- git, plus the GitHub CLI (`gh`) for `/ai-native-sdlc:ship`

## Install

```bash
# 1. Put this folder in its own git repo
cd ai-native-sdlc && git init && git add -A && git commit -m "ai-native-sdlc v0.1.0"

# 2. Check it
claude plugin validate .
claude plugin validate ./plugins/ai-native-sdlc

# 3. Register this folder as a marketplace and install the plugin
claude plugin marketplace add ./           # or the absolute path
claude plugin install ai-native-sdlc@dan-sdlc-tools

# 4. Confirm
claude plugin details ai-native-sdlc
```

Because the marketplace was added from a local path, edits to the files take effect at the next session start, or after `/reload-plugins` in a session.

Once you push this repo to a private GitHub repo, you can add it on another machine with `claude plugin marketplace add <owner>/<repo>`.

## Commands

All are namespaced, e.g. `/ai-native-sdlc:spec`. Bare names like `/spec` also work if nothing else uses the name.

| Command | Stage | What it does |
|---|---|---|
| `new-project [idea]` | Plan | Runs git init, creates intent/ and a starter CLAUDE.md, then starts the intent interview |
| `intent-writer [idea]` | Plan | Interviews you and writes intent.md (also loads on its own when you describe something to build) |
| `spec [folder]` | Design | Turns an approved intent into spec.md using the policy skills; flags conflicts |
| `setup-stack` | Design → Build | Writes `.claude/sdlc.json` (format, lint, test commands, protected paths) once a stack is chosen |
| `plan-build [folder]` | Build | Turns an approved spec into plan.md. No code yet |
| `build [folder]` | Build/Test | Implements plan.md step by step, with tests, keeping the plan in sync, then the verifier subagent |
| `fix [bug]` | Test | Failing test first, then locks the tests and fixes the code |
| `review [base]` | Deploy | Bug, security and compliance passes against REVIEW.md, spec and plan. Saves review.md; never fixes |
| `address-review [IDs]` | Deploy | Fixes the review findings you pick, test-first on the current branch, then hands back to review |
| `ship` | Deploy | Opens the PR and works through comments and checks until it's green. Never merges |
| `release` | Deploy | Changelog, version, checks, rollback check, then the production gate |
| `diagnose [signal]` | Maintain | Read-only investigation, then writes a new intent.md |
| `setup-ci` | Test/Deploy/Maintain | Installs REVIEW.md, GitHub workflows, an evals skeleton and monitoring files |
| `sdlc-workflow` | Any | Explains the process and where each change stands |

**Policy skills** (they load on their own when relevant): `security-baseline`, `architecture-principles`, `ux-guidelines`, and `brand-guidelines` (an empty template).

**Subagents:** `verifier` (independent final check, report only), `code-simplifier`, `researcher`.

## Hooks

| Hook | Does | Needs `.claude/sdlc.json`? |
|---|---|---|
| Edit guard | Asks before editing `.env` files; blocks protected paths; blocks test edits during `/fix` | Only for the last two |
| Bash guard | Blocks commits containing likely secrets; asks before pushing to main, force-pushing, or running a production release command | Only for production patterns |
| Post-edit | Formats and lints each edited file; lint errors go back to Claude | Yes |

## Typical first run

```
/ai-native-sdlc:new-project a tool that ingests RSS feeds and alerts me on keywords
   … interview, approve intent.md
/ai-native-sdlc:spec          … approve spec.md; setup-stack runs once the stack is picked
/ai-native-sdlc:plan-build    … approve plan.md (Shift+Tab into plan mode works too)
/ai-native-sdlc:build
/ai-native-sdlc:review
/ai-native-sdlc:ship          … you merge
/ai-native-sdlc:release       … you approve the production command
```

See `DECISIONS.md` for why things are set up this way.
