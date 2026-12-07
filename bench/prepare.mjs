#!/usr/bin/env node
// Builds a workspace for one quality brief: the brief's starter app, its API contract at
// api/openapi.yaml, and its fixtures merged into public/mock/, committed as a fresh git repo.
// Node 22 or newer, standard library only.
//
// Usage:
//   node bench/prepare.mjs <brief-id> <output-dir> [--skill claude|agents|none]
//   node bench/prepare.mjs --prompt <brief-id>
//
// --skill claude  installs the skill at .claude/skills/calm-console-design (Claude Code)
// --skill agents  installs it at .agents/skills/calm-console-design (Codex and others)
// --skill none    no skill (the baseline arm). Default.

import { execFileSync } from 'node:child_process';
import { appendFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

// `node bench/prepare.mjs --prompt <brief-id>` prints only the brief's prompt.
if (process.argv[2] === '--prompt') {
  const text = readFileSync(join(ROOT, 'bench/briefs', process.argv[3], 'prompt.md'), 'utf8');
  console.log(text.replace(/^---\n[\s\S]*?\n---\n/, '').trim());
  process.exit(0);
}

const [briefId, outArg] = process.argv.slice(2);
const skillOpt = process.argv.includes('--skill') ? process.argv[process.argv.indexOf('--skill') + 1] : 'none';

if (!briefId || !outArg) {
  const briefs = readdirSync(join(ROOT, 'bench/briefs')).join(', ');
  console.error(`Usage: node bench/prepare.mjs <brief-id> <output-dir> [--skill claude|agents|none]\nBriefs: ${briefs}`);
  process.exit(2);
}

const briefDir = join(ROOT, 'bench/briefs', briefId);
const promptFile = join(briefDir, 'prompt.md');
if (!existsSync(promptFile)) {
  console.error(`No brief named ${briefId}`);
  process.exit(2);
}
const promptText = readFileSync(promptFile, 'utf8');
const starter = promptText.match(/^starter:\s*(\S+)/m)?.[1];
const prompt = promptText.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
const out = resolve(outArg);
if (existsSync(out) && readdirSync(out).length) {
  console.error(`${out} is not empty`);
  process.exit(2);
}

mkdirSync(out, { recursive: true });
cpSync(join(ROOT, 'bench/starters', starter), out, { recursive: true });
mkdirSync(join(out, 'api'), { recursive: true });
cpSync(join(briefDir, 'openapi.yaml'), join(out, 'api/openapi.yaml'));
cpSync(join(briefDir, 'fixtures'), join(out, 'public/mock'), { recursive: true });

const git = (...a) => execFileSync('git', a, { cwd: out, stdio: 'ignore' });
git('init', '-q');
git('add', '-A');
git('-c', 'user.name=bench', '-c', 'user.email=bench@example.com', 'commit', '-qm', 'Initial commit');

// The skill is installed after the commit, so `git diff` shows only the agent's work.
const skillTargets = { claude: '.claude/skills', agents: '.agents/skills' };
if (skillOpt !== 'none') {
  const target = skillTargets[skillOpt];
  if (!target) {
    console.error('--skill must be claude, agents, or none');
    process.exit(2);
  }
  cpSync(join(ROOT, 'skills/calm-console-design'), join(out, target, 'calm-console-design'), { recursive: true });
  appendFileSync(join(out, '.git/info/exclude'), `\n/${target}/\n`);
}

console.log(`Workspace: ${out}`);
console.log(`Starter:   ${starter}`);
console.log(`Skill:     ${skillOpt}`);
console.log(`\nPrompt:\n${prompt}`);
