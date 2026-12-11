# Decisions and reasons

The decisions behind this plugin, so a future session (or future me) can change them knowingly. Source: Anthropic's "AI-native SDLC playbook" (Aug 21, 2026) and the planning conversation that produced v0.1.0.

## Process

- **Six stages with the playbook's names, including its naming clash.** The Plan stage writes intent.md; the Build stage writes plan.md (named after Claude Code's plan mode). The clash is confusing, but I chose to keep the playbook's conventions rather than rename them. The Build planning command is `plan-build`, because a bare `/plan` may collide with a built-in.
- **One folder per change** (`intent/<date>-<slug>/` holding intent, spec and plan), not one master intent file and not one file per feature area. A later change to the same feature is a new intent. That makes the folder a permanent log of requests and an audit trail.
- **Intent sizing is a judgment call:** one intent is something you'd accept or reject as a whole. Phased work gets split into linked intents.
- **What vs how.** The intent is what and why only. The spec is the design-level how (requirements, stack, policies applied). plan.md is the code-level how (files, order, tests). Research that answers "what" happens in the intent; design research in the spec; codebase research in plan-build.
- **Claude writes the intent, not me.** I describe the idea, Claude interviews me and writes intent.md from the template, and I correct it.
- **Five intent fields kept as-is:** problem, proposed outcome, affected users and systems, constraints, open questions.

## Automation level

- The playbook's path is by hand → slash command → automatic (CI fires when the previous file merges). **v0.1 is at the slash-command level.**
- **Solo shortcut:** `/spec` runs locally right after I approve the intent, with no merge-then-CI step. The merge-triggered job exists for teams, where the merge is the product owner's recorded sign-off. The gate itself stays: correct the intent before the spec is written from it.
- `/new-project` is the explicit starting command. That's more reliable than hoping a skill triggers. The intent-writer skill can also trigger on its own from a description.
- No line in my user-level `~/.claude/CLAUDE.md` for now. If I add one, keep it conditional ("new project with no repo → run /ai-native-sdlc:new-project"), since that file loads in every session.

## Where things live

- **Plugin** holds whatever applies to every project: the process skills, policy skills, subagents, hooks and templates.
- **Each repo** holds its own CLAUDE.md, intent/ folder, REVIEW.md, `.claude/sdlc.json` and CI workflows. Plugins can't carry a CLAUDE.md, which is why new-project writes one from the template.
- Non-negotiable rules for an organization belong in IT-managed settings, not a plugin. That doesn't apply while I'm solo.

## Stack and hooks

- **The language is chosen per project, in the spec**, not in the plugin. Rough consensus from research: use mainstream languages; plain JS or Python is fine for small tools; prefer typed (TypeScript, or Python with type hints and a checker) for anything maintained, because the compiler catches Claude's mistakes. The front end will be JavaScript/Node.
- **Hooks set up after the spec, not in new-project**, because the stack isn't known until Design. `setup-stack` writes `.claude/sdlc.json`, and the hooks read it at runtime. With no config, the stack-specific hooks do nothing.
- Hooks are written in Node (no jq dependency). Fast per-file checks run after each edit; the full suite and typecheck run at the end of a task.
- **Skill, hook or subagent?** Knowledge Claude should apply is a skill. Something that must happen every time is a hook. A separate job that needs a clean context is a subagent. So linting is a hook, code cleanup is a subagent, and architecture is a skill.

## Policies

- **Security baseline written now**, even solo: no secrets in code, validate input, auth on every endpoint, no personal data in logs, current dependencies, least privilege, HTTPS.
- **Brand and UX** start as templates. UX has a small accessibility baseline. No compliance skill while solo.
- Skills are advisory; the rules that must never break also have a hook (secrets, protected paths) or a review check.

## Review and release

- **Review threshold:** the playbook's default. Important means it breaks behavior, leaks data or breaks a policy; at most five nits.
- **Sign-off:** me, for merges (branch protection) and production releases (the hook's ask prompt on `productionPatterns`).
- The agent goes up to the production gate and never past it: `ship` never merges, and `release` stops at the deploy command.

## Later

- Evals once I have 20+ real tasks; one eval per production incident after that.
- Monitoring: pick one metric; detection stays deterministic and Claude is only called on a breach.
- Possible next step: trigger `/spec` from CI when an intent merges, if collaborators join.

## Changes in 0.2.0 (after the first real Plan stage, event-finder)

Source: my review of the output, plus the project session's own report on what was unclear in the skills.

- **new-project asks where the project lives and what to call it before scaffolding.** v0.1 scaffolded in the current folder, which turned out to be an app scratch workspace. It also verifies the scaffold now, fills in CLAUDE.md's name and description, and says "two commits" explicitly.
- **The interview is plain conversation, not multiple-choice prompts or plan mode.** Option prompts made me pick "Other" to say what I meant.
- **The intent template has Examples and Ideas so far sections.** Examples (today's workaround, real misses, real hits) were the most useful thing in the first intent: they showed the events I miss are niche fan events, which changes which data sources matter. Ideas so far keeps my candidate solutions out of the open questions, so they don't anchor the research.
- **Open questions are neutral, and the ones that could sink the idea are marked [blocking].** Feasibility research stays in the spec, but the spec answers blocking questions first and stops if one is fatal.
- **The size check looks for separable pieces inside a stage too** (collecting data vs. learning interests), not only for growth stages. Follow-up intents are named under Related and not written until they're next.
- **Success measures must be checkable** (a count, a share, a yes/no).
- **The spec finds its own options before weighing the author's ideas, and tests every option against the intent's Examples.** The spec template gained Blocking questions, Build order and Examples check sections.
- **Watching, not changed yet:** asking what access a connected account needs (read-only or write). One case so far.

## Changes in 0.2.1

- **One stage per session.** Each stage now ends by recommending a new session for the next one, instead of offering to run it in the same session. A fresh session works only from the committed files, which keeps rejected ideas and half-decisions from the earlier conversation out, leaves room for heavy research, and tests that the files stand alone. The spec skill also says to work only from the files and to write any missing answer back into intent.md.
- **Later, not now:** an orchestrator command that keeps one main session for the conversational stages (interview, plan approval) and hands heavy stages to subagents that read the files. Revisit after a full round of skill updates.

## Changes in 0.3.0 (after the first Design, Build and Review stages, event-finder)

- **Review reports and never fixes, and its findings live in a file.** The first review ended with "Should I fix both findings here?", the gap noted earlier. Review now saves numbered findings (I1, N1…) to `review.md` in the change's folder, confirms the test status, checks earlier rounds' findings, and ends by recommending a new session for fixes. Separation of duties: the reviewer finds, a separate session fixes, I decide which findings matter.
- **New `address-review` skill.** There was no skill for working through review findings. It fixes only the findings I pick, test-first, on the current branch, records each outcome in review.md, and hands back to a fresh review. `fix` now stays on the current branch too, and `ship` refuses to open a PR while review.md has open Important findings.
- **Nits that show wrong information are Important.** Two nits in round 1 meant a saved event could show the wrong status.
- **The spec stays lean.** The first spec ran 515 lines and 49 requirements, specced a piece meant for a later change, and drifted into table layouts and libraries. The spec now covers only the first piece when it recommends a split, keeps stage-two preparation in a Later list, stays at design level, and flags itself past about 200 lines or 25 requirements.
- **Not changed yet:** visual design (the first build looked rough; brand and UX skills are still empty, and nothing reviews visuals before code). To discuss: probably a mock-up step in Design. Also still watching: asking what access connected accounts need.

## Changes in 0.3.1 (after review rounds 2 and 3, event-finder)

- **Review says when it's done.** With no Important findings and every check passed, the verdict is "Clean: ready for the next stage", with a plain recommendation to move on (setup-ci, then ship) and leftover nits logged rather than fixed. address-review recommends fixing Important findings only. The fix rounds were turning up ever-smaller nits.
- **Checks are never skipped silently.** One `checks` list in `.claude/sdlc.json` holds every check a stage must run, slow ones included; build, fix, address-review, review, release and the verifier all run it. A check that can't run is reported as not run, with the reason. Two sessions skipped the end-to-end and database tests without saying why; the cause was a preview server I'd left running.
- **Ask before stopping what the user started.** A review stopped my running demo without asking. Skills now ask first, and stop anything they started themselves.
- **Tests get their own ports and database** (setup-stack), so a running demo can't block them and they can't wipe its data.

## Changes in 0.3.2

- **Renamed the findings template to `templates/review-findings.md`.** 0.3.0 added `templates/review.md` beside the existing `templates/REVIEW.md`. macOS file systems ignore letter case, so on a Mac they were one file and each overwrote the other. Template names now differ by more than case.
