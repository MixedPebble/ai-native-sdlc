#!/usr/bin/env node
// PostToolUse on file edits. Runs the project's per-file format and lint
// commands from .claude/sdlc.json. Lint failures go back to Claude (exit 2).
'use strict';
const path = require('path');
const { execSync } = require('child_process');
const { readInput, projectDir, loadConfig, relPath, matchesAny } = require('./lib');

const input = readInput();
const ti = input.tool_input || {};
const file = ti.file_path || ti.notebook_path;
if (!file) process.exit(0);

const dir = projectDir(input);
const config = loadConfig(dir);
if (!config || !config.commands) process.exit(0); // stack not set up yet

const rel = relPath(dir, file);
if (rel.startsWith('..') || matchesAny(rel, config.protectedPaths)) process.exit(0);

const exts = config.formatExtensions || [];
if (exts.length && !exts.includes(path.extname(rel))) process.exit(0);

const quoted = process.platform === 'win32' ? `"${rel}"` : `'${rel.replace(/'/g, `'\\''`)}'`;
const run = (template) => execSync(template.split('{file}').join(quoted), {
  cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 45000,
});

const { format, lint } = config.commands;

if (format) {
  try { run(format); } catch { /* formatter problems are not Claude's to fix mid-edit */ }
}

if (lint) {
  try {
    run(lint);
  } catch (err) {
    const out = `${err.stdout || ''}${err.stderr || ''}`.trim().slice(0, 3000);
    process.stderr.write(`Lint failed for ${rel}. Fix these before moving on:\n${out}\n`);
    process.exit(2);
  }
}

process.exit(0);
