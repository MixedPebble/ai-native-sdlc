# ai-native-sdlc

A spec-first software lifecycle for Claude Code. Each change goes through Plan (intent.md), Design (spec.md), Build (plan.md, then code), Test, Deploy and Maintain, with a human gate at each approval. Policy skills (security, architecture, UX, brand) shape specs and code. Hooks enforce the hard rules: no secrets in commits, protected paths, test files locked during a fix, production releases only with your approval, and format and lint after every edit.

Start a project with `/ai-native-sdlc:new-project`. See the repository README for installation, the full command list and setup.
