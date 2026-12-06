---
name: new-project
description: Start a brand-new project with the AI-native SDLC. Sets up git, the intent/ folder and a starter CLAUDE.md, then begins the intent interview.
argument-hint: [one-line idea]
disable-model-invocation: true
---
# Start a new project

The user's idea, if they gave one: $ARGUMENTS

## 1. Set up the repo

Work in the current directory. Skip any step that's already done, and tell the user what you skipped.

1. If this isn't a git repo, run `git init` and create a `.gitignore` that ignores `.env*` (but not `.env.example`), `node_modules/`, `.claude/settings.local.json` and `.claude/sdlc-fix-lock`.
2. Create `intent/` with an empty `.gitkeep`.
3. If there's no `CLAUDE.md`, copy `${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.md` to the repo root. Leave the stack sections as placeholders: the stack isn't chosen until Design.
4. If `CLAUDE.md` exists, make sure it contains the workflow line from the template ("This repo follows the ai-native-sdlc workflow…") and add it if missing. Change nothing else.

Don't create `.claude/sdlc.json` or any stack config here. That happens in `/ai-native-sdlc:setup-stack`, once the spec has picked a stack.

## 2. Start the intent

Follow the `intent-writer` skill to interview the user and write the first `intent.md`. If they gave an idea above, start from it.

## 3. Commit

Once the user approves the intent, commit the scaffold and the intent together: `chore: scaffold ai-native-sdlc project` plus `intent: <title>`. Then tell them the next step is `/ai-native-sdlc:spec`.
