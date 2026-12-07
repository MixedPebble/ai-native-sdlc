---
name: new-project
description: Start a brand-new project with the AI-native SDLC. Asks where the project lives, sets up git, the intent/ folder and a starter CLAUDE.md, then runs the intent interview.
argument-hint: [one-line idea]
disable-model-invocation: true
---
# Start a new project

The user's idea, if they gave one: $ARGUMENTS

Talk in plain conversation throughout. Don't use multiple-choice question prompts, and don't run this in plan mode: the interview needs open answers, and the setup needs to write files.

## 1. Location and working name first

Before creating anything, ask:
- **What should we call it for now?** A working name is fine; the folder can be renamed later.
- **Where should it live?** Suggest a path such as `~/projects/<working-name>`.

Check the current directory. If it's a temporary or app workspace, the home folder, or a folder that already holds unrelated files, say so and don't scaffold there. If the chosen folder doesn't exist, create it and work there from now on.

## 2. Set up the repo

Skip any step that's already done, and tell the user what you skipped.

1. If it isn't a git repo, run `git init`.
2. Create `.gitignore` with: `.env*`, `!.env.example`, `node_modules/`, `.DS_Store`, `.claude/settings.local.json`, `.claude/sdlc-fix-lock`.
3. Create `intent/` with an empty `.gitkeep`.
4. If there's no `CLAUDE.md`, copy `templates/CLAUDE.md` from this plugin's folder (`${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.md`) to the repo root. Fill in the project name (the working name, marked "(working name)") and the one-line description from the user's idea. Leave the Stack, Commands, Conventions and Architecture placeholders for later: the stack isn't chosen until Design.
5. If `CLAUDE.md` already exists, make sure it contains the template's workflow line ("This repo follows the ai-native-sdlc workflow…") and add it if missing. Change nothing else.

Don't create `.claude/sdlc.json` or any stack config. That's `/ai-native-sdlc:setup-stack`, after the spec picks a stack.

## 3. Verify the scaffold

Check each of these and report the results in one short list:
- `.gitignore`, `intent/.gitkeep` and `CLAUDE.md` exist.
- `CLAUDE.md` contains the workflow line.
- `git check-ignore .env` matches, and `git check-ignore .env.example` does not.

Fix anything that failed before going on.

## 4. Write the intent

Follow the `intent-writer` skill to interview the user and write the first `intent.md`. If they gave an idea above, start from it.

## 5. Commit, after approval

Once the user approves the intent, make **two** commits:
1. `chore: scaffold ai-native-sdlc project`: `.gitignore`, `intent/.gitkeep`, `CLAUDE.md`.
2. `intent: <title>`: the intent folder.

Don't push. Then recommend starting the next stage in a **new session** in this folder: `/ai-native-sdlc:spec`. Don't offer to run it in this session. A fresh session works only from the committed files, so nothing from this conversation leaks in (see the `sdlc-workflow` skill).
