#!/usr/bin/env node
// PreToolUse on Bash. Blocks commits that contain likely secrets, and asks the
// user before pushes to main/master, force pushes and production releases.
'use strict';
const { execFileSync } = require('child_process');
const { readInput, projectDir, loadConfig, decide } = require('./lib');

const SECRET_PATTERNS = [
  ['AWS access key', /AKIA[0-9A-Z]{16}/],
  ['GitHub token', /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/],
  ['Anthropic API key', /\bsk-ant-[A-Za-z0-9_-]{20,}/],
  ['OpenAI-style API key', /\bsk-(proj-)?[A-Za-z0-9]{32,}/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['Stripe live key', /\b[rs]k_live_[0-9A-Za-z]{20,}/],
  ['Slack token', /\bxox[abprs]-[0-9A-Za-z-]{10,}/],
  ['Private key', /-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----/],
  ['Hard-coded credential', /\b(api[_-]?key|secret|passw(or)?d|access[_-]?token|auth[_-]?token)\b["']?\s*[:=]\s*["'][^"'\s]{12,}["']/i],
];

const input = readInput();
const cmd = ((input.tool_input || {}).command || '').trim();
if (!cmd) process.exit(0);

const dir = projectDir(input);
const config = loadConfig(dir) || {};

function git(args) {
  try {
    return execFileSync('git', args, { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 20 * 1024 * 1024 });
  } catch {
    return '';
  }
}

// Each segment of a compound command (a && b; c | d) is checked on its own.
const segments = cmd.split(/&&|\|\||;|\n/).map((s) => s.trim()).filter(Boolean);

// 1. Production releases: always ask.
const prodPatterns = (config.productionPatterns || []).map((p) => new RegExp(p, 'i'));
for (const seg of segments) {
  const hit = prodPatterns.find((re) => re.test(seg));
  if (hit) {
    decide('ask', `Production gate: "${seg}" matches a production pattern (${hit.source}). Only the user can approve a production release.`);
  }
}

// 2. Commits: scan what is about to be committed for secrets.
const commitSeg = segments.find((s) => /^git\b(\s+-[^\s]+(\s+[^\s-][^\s]*)?)*\s+commit\b/.test(s));
if (commitSeg) {
  let diff = git(['diff', '--cached', '-U0', '--no-color']);
  if (/\s(-a|--all|-[a-zA-Z]*a[a-zA-Z]*)\b/.test(commitSeg)) diff += git(['diff', '-U0', '--no-color']);
  const extra = (config.secretPatterns || []).map((p, i) => [`Custom pattern ${i + 1}`, new RegExp(p)]);
  const findings = [];
  let current = '';
  for (const line of diff.split('\n')) {
    if (line.startsWith('+++ ')) { current = line.replace(/^\+\+\+ (b\/)?/, ''); continue; }
    if (!line.startsWith('+') || /\.(example|sample|template)$/.test(current)) continue;
    for (const [name, re] of SECRET_PATTERNS.concat(extra)) {
      if (re.test(line)) findings.push(`${name} in ${current}`);
    }
  }
  if (findings.length) {
    const list = [...new Set(findings)].slice(0, 10).join('; ');
    decide('deny', `Commit blocked: likely secrets in the changes (${list}). Move them to environment variables and a .env file that is gitignored, then unstage and re-stage. If it's a false positive, tell the user so they can decide.`);
  }
}

// 3. Pushes: ask before pushing to main/master or force-pushing.
for (const seg of segments) {
  if (!/^git\b.*\spush\b/.test(seg)) continue;
  if (/\s(--force|-f|--force-with-lease)\b/.test(seg)) {
    decide('ask', `Force push: "${seg}". This rewrites history on the remote. Approve only if intended.`);
  }
  const branch = git(['rev-parse', '--abbrev-ref', 'HEAD']).trim();
  const namesMain = /\s(\S+:)?(refs\/heads\/)?(main|master)(?=\s|$)/.test(seg);
  const bareOnMain = /^git\s+push\s*$|^git\s+push\s+(-u\s+)?origin\s*$/.test(seg) && /^(main|master)$/.test(branch);
  if (namesMain || bareOnMain) {
    decide('ask', `Push to main: "${seg}". In this workflow changes reach main through a reviewed PR. Approve only if you mean to bypass that.`);
  }
}

process.exit(0);
