---
name: architecture-principles
description: Design principles that keep code structured as it grows. Use when writing a spec, planning where new code goes, adding modules, services or dependencies, or reviewing structure.
---
# Architecture principles

These are standards that apply across projects. A specific repo's layout (which folder holds what) belongs in that repo's CLAUDE.md, not here.

1. **Follow the existing structure.** Put new code where similar code already lives. If nothing fits, propose the new location in plan.md; don't just pick one.
2. **Separate the layers.** Keep transport (HTTP handlers, UI), domain logic and external adapters (database, third-party APIs) apart, so domain logic can be tested without them.
3. **Small units with one job.** Split a function or module once it does two unrelated things, not before.
4. **Reuse before adding.** Search for an existing helper before writing one. Don't add a dependency for something a few lines can do, and record each new dependency and the reason for it in plan.md.
5. **Explicit boundaries.** Modules talk through their public interface, not each other's internals. Shared types live in one place.
6. **Config, not constants.** Environment-specific values come from config and environment variables.
7. **Boring first.** Choose the simplest design that meets the spec. Add abstraction when a second real case needs it, not for a guessed future.
8. **Every change is testable.** If a design is hard to test, that's a sign to change the design.
