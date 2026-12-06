# Review instructions

Used by `/ai-native-sdlc:review` locally and by the Claude review workflow on every PR.

## Passes
Run three passes and tag each finding with its pass:
- **Bugs**: logic errors, unhandled edge cases, regressions.
- **Security**: breaches of the security-baseline skill: secrets, unvalidated input, missing auth, personal data in logs.
- **Compliance**: the change does what its spec.md requires (cite R-numbers), matches its plan.md, and every requirement has a test.

## Severity
- **Important**: would break behavior, leak data, or break a policy. Must be fixed before merge.
- **Nit**: style, naming, small readability points. Optional.

## Limits
- At most five nits per review; summarize the rest as a count.
- Don't report anything CI already enforces (formatting, lint rules).

## Skip
- Generated files, lockfiles, vendored code, and anything under `dist/` or `build/`.
