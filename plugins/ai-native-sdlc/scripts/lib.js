// Shared helpers for the ai-native-sdlc hooks. No dependencies beyond Node 18+.
'use strict';
const fs = require('fs');
const path = require('path');

function readInput() {
  try {
    const raw = fs.readFileSync(0, 'utf8');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function projectDir(input) {
  return process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
}

// Project config written by the setup-stack skill. Returns null when absent,
// which means "stack not chosen yet": stack-specific hooks then do nothing.
function loadConfig(dir) {
  const file = path.join(dir, '.claude', 'sdlc.json');
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

// Minimal glob support: **, *, ? and {a,b}. Matched against a path relative
// to the project root, with forward slashes.
function globToRegex(glob) {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*') {
      if (glob[i + 1] === '*') {
        i++;
        if (glob[i + 1] === '/') { i++; re += '(?:.*/)?'; } else { re += '.*'; }
      } else {
        re += '[^/]*';
      }
    } else if (c === '?') {
      re += '[^/]';
    } else if (c === '{') {
      const end = glob.indexOf('}', i);
      if (end === -1) { re += '\\{'; continue; }
      re += '(?:' + glob.slice(i + 1, end).split(',').map(escapeRe).join('|') + ')';
      i = end;
    } else {
      re += escapeRe(c);
    }
  }
  return new RegExp('^' + re + '$');
}

function escapeRe(s) {
  return s.replace(/[.+^$()|[\]\\]/g, '\\$&');
}

function relPath(dir, file) {
  const abs = path.resolve(dir, file);
  return path.relative(dir, abs).split(path.sep).join('/');
}

function matchesAny(rel, globs) {
  return (globs || []).find((g) => globToRegex(g).test(rel)) || null;
}

function decide(decision, reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: decision,
      permissionDecisionReason: reason,
    },
  }));
  process.exit(0);
}

module.exports = { readInput, projectDir, loadConfig, globToRegex, relPath, matchesAny, decide };
