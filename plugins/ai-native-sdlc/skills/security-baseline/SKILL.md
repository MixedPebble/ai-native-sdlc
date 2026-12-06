---
name: security-baseline
description: Baseline security standard for every project. Use whenever writing a spec, creating or changing code that handles input, auth, secrets, personal data, endpoints or dependencies, or reviewing code for security.
---
# Security baseline

Advisory: this skill makes violations rare. The plugin's hooks back the rules that must never break: secrets in commits and protected paths.

Apply every rule that's relevant. In a spec, write each one in as a requirement citing "security-baseline". In code, follow it. In review, flag any breach as **Important**.

## Rules

1. **No secrets in code.** API keys, tokens, passwords and connection strings come from environment variables or a secrets manager. Commit a `.env.example` with placeholder values; never commit `.env`.
2. **Validate all input** at the boundary, whether it comes from users, files, URLs, webhooks or third-party APIs. Validate against a schema and reject unknown fields. Never build SQL, shell commands or HTML by joining strings with input; use parameterized queries and proper escaping.
3. **Auth on every endpoint.** Every route requires authentication unless the spec names it as public (a health check, say). Check authorization (can *this* user do *this*?) on the server, never only in the UI.
4. **Keep personal data out of logs and errors.** No emails, names, tokens or request bodies in logs, error messages or analytics. Errors shown to users stay generic; the detail goes to server logs, minus personal data.
5. **Keep dependencies current and few.** Prefer well-maintained libraries. Pin versions with a lockfile. Run the stack's audit (`npm audit`, `pip-audit`) before a release and treat high-severity findings as release blockers.
6. **Least privilege.** Tokens, database users and cloud roles get only the access they need. No shared admin credentials in apps.
7. **HTTPS only** for anything over a network. Set secure, httpOnly, sameSite cookies.

## How to change this standard

Edit this file in the plugin repo through a PR. It's a policy, so treat changes like code. Projects pick up the new version at their next session after the plugin updates.
