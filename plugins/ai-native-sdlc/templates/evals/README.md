# Agent evals

Evals check the setup that steers Claude (CLAUDE.md, skills, hooks), the way tests check code. When you change one of those, or switch models, the suite tells you whether Claude still does the work as well.

## When to start

Once you have **20 or more real tasks** from your own work that Claude handled well. Before that, a suite is too small to tell you anything.

## A case

One JSON file per case in `evals/cases/`:

```json
{
  "name": "adds-endpoint-with-auth",
  "prompt": "Add a GET /api/notes endpoint that returns the signed-in user's notes.",
  "allowedTools": "Read,Edit,Write,Bash(npm test*)",
  "maxTurns": 25,
  "check": "npm test && grep -q 'requireAuth' src/routes/notes.js"
}
```

- `prompt`: the task, as you'd type it.
- `check`: a shell command that exits 0 when the result is acceptable (tests pass, lint clean, a policy followed).

## Where cases come from

- Real tasks from your recent work, with known good outcomes.
- **Every production incident**: once the fix ships, add a case that would have caught it.
- Drop cases that every model now passes easily, and add harder ones.

## Running

`bash evals/run.sh` runs every case from a clean checkout and fails if the pass rate is below `EVAL_MIN_PASS_RATE` (default 0.8). CI runs it on config changes and nightly. Each case costs API tokens, so keep the suite to what's useful.
