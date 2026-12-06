#!/usr/bin/env node
// PreToolUse on file edits. Blocks edits to protected paths, blocks edits to
// test files while a /fix lock is active, and asks before touching .env files.
'use strict';
const fs = require('fs');
const path = require('path');
const { readInput, projectDir, loadConfig, relPath, matchesAny, decide } = require('./lib');

const LOCK_MAX_AGE_MS = 6 * 60 * 60 * 1000;

const input = readInput();
const ti = input.tool_input || {};
const file = ti.file_path || ti.notebook_path;
if (!file) process.exit(0);

const dir = projectDir(input);
const rel = relPath(dir, file);
if (rel.startsWith('..')) process.exit(0); // outside the project: not ours to police

// Secrets files: always ask, config or not. .env.example is fine.
const base = path.posix.basename(rel);
if (/^\.env(\..+)?$/.test(base) && !/\.example$|\.sample$|\.template$/.test(base)) {
  decide('ask', `${rel} usually holds secrets. Approve only if this edit is intended (security-baseline: no secrets in code).`);
}

const config = loadConfig(dir);
if (!config) process.exit(0);

const protectedHit = matchesAny(rel, config.protectedPaths);
if (protectedHit) {
  decide('deny', `${rel} is protected (matches "${protectedHit}" in .claude/sdlc.json). Don't edit it; if it truly must change, ask the user to edit it or to change protectedPaths.`);
}

const lock = path.join(dir, '.claude', 'sdlc-fix-lock');
let lockActive = false;
try {
  lockActive = Date.now() - fs.statSync(lock).mtimeMs < LOCK_MAX_AGE_MS;
} catch { /* no lock */ }

if (lockActive) {
  const testHit = matchesAny(rel, config.testPaths);
  if (testHit) {
    decide('deny', `A /fix is in progress, so test files are locked (${rel} matches "${testHit}"). Fix the code so the test passes. If the test itself is wrong, stop and explain why to the user.`);
  }
}

process.exit(0);
