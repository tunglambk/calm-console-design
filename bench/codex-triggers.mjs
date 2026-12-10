#!/usr/bin/env node
// Runs the trigger cases in evals/should-trigger and evals/should-not-trigger against Codex.
// Node 22 or newer, standard library only. Requires a logged-in `codex` CLI.
//
// Each run: seed a fresh workspace with the case's scaffold.sh, install the skill at
// .agents/skills/calm-console-design, run `codex exec --json` read-only, and count the run as
// "triggered" if Codex executed a command that reads the skill's SKILL.md.
//
// Usage:
//   node bench/codex-triggers.mjs [--runs 3] [--case <substring>[,<substring>...]] [--model <slug>]
//     [--effort <low|medium|high>] [--out results.json]

import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SKILL = 'calm-console-design';
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args[i + 1];
};
const runs = Number(opt('--runs', '3'));
const filters = opt('--case', '').split(',').map((f) => f.trim()).filter(Boolean);
const model = opt('--model', '');
const effort = opt('--effort', '');
const out = opt('--out', '');

function loadCases() {
  const cases = [];
  for (const group of ['should-trigger', 'should-not-trigger']) {
    const dir = join(ROOT, 'evals', group);
    for (const name of readdirSync(dir).sort()) {
      const caseDir = join(dir, name);
      if (!existsSync(join(caseDir, 'prompt.md'))) continue;
      if (filters.length && !filters.some((f) => `${group}-${name}`.includes(f))) continue;
      const text = readFileSync(join(caseDir, 'prompt.md'), 'utf8');
      const prompt = text.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
      const tags = (text.match(/^tags:\s*\[(.*)\]/m)?.[1] ?? '').split(',').map((t) => t.trim());
      cases.push({ id: `${group}-${name}`, caseDir, prompt, positive: group === 'should-trigger', tags });
    }
  }
  return cases;
}

function runOnce(c) {
  const ws = mkdtempSync(join(tmpdir(), 'ccd-codex-'));
  try {
    const seed = spawnSync('bash', [join(c.caseDir, 'scaffold.sh')], { cwd: ws, encoding: 'utf8' });
    if (seed.status !== 0) return { error: `scaffold failed: ${seed.stderr}` };
    cpSync(join(ROOT, 'skills', SKILL), join(ws, '.agents', 'skills', SKILL), { recursive: true });
    const res = spawnSync(
      'codex',
      [
        'exec', '--json', '--ephemeral', '--ignore-user-config', '-s', 'read-only',
        ...(model ? ['-m', model] : []),
        ...(effort ? ['-c', `model_reasoning_effort="${effort}"`] : []),
        '-C', ws, c.prompt,
      ],
      { encoding: 'utf8', timeout: 420_000, maxBuffer: 64 * 1024 * 1024 },
    );
    if (res.error) return { error: String(res.error) };
    if (/usage limit|rate limit/i.test(`${res.stdout}\n${res.stderr}`) && res.status !== 0) return { error: 'usage limit', limit: true };
    let triggered = false;
    for (const line of res.stdout.split('\n')) {
      if (!line.trim()) continue;
      try {
        const ev = JSON.parse(line);
        const item = ev.item ?? {};
        if (item.type === 'command_execution' && String(item.command).includes(`${SKILL}/SKILL.md`)) triggered = true;
      } catch {
        // ignore non-JSON lines
      }
    }
    if (res.status !== 0 && !triggered) {
      const failed = res.stdout.split('\n').filter((l) => l.includes('"turn.failed"') || l.includes('"type":"error"')).pop();
      return { error: `codex exited ${res.status}: ${(failed ?? res.stderr).slice(-300)}` };
    }
    return { triggered, exit: res.status };
  } finally {
    rmSync(ws, { recursive: true, force: true });
  }
}

const cases = loadCases();
const results = [];
let stopped = false;
for (const c of cases) {
  const outcomes = [];
  for (let i = 0; i < runs && !stopped; i++) {
    const o = runOnce(c);
    outcomes.push(o);
    if (o.limit) stopped = true;
  }
  if (stopped && outcomes.every((o) => o.error)) {
    console.log(`STOP  usage limit reached at ${c.id}; later cases were not run.`);
    break;
  }
  const fired = outcomes.filter((o) => o.triggered).length;
  const errors = outcomes.filter((o) => o.error).length;
  const pass = c.positive ? fired * 3 >= runs * 2 : fired === 0;
  results.push({ id: c.id, positive: c.positive, tags: c.tags, fired, runs, errors, pass });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${c.id}  triggered ${fired}/${runs}${errors ? `  (${errors} errors)` : ''}`);
  const firstError = outcomes.find((o) => o.error)?.error;
  if (firstError) console.log(`      error: ${firstError.slice(0, 300)}`);
}

const pos = results.filter((r) => r.positive);
const neg = results.filter((r) => !r.positive);
const recall = pos.length ? pos.filter((r) => r.pass).length / pos.length : 1;
const falseRate = neg.length ? neg.reduce((s, r) => s + r.fired, 0) / neg.reduce((s, r) => s + r.runs, 0) : 0;
console.log(`\nRecall (positive cases triggered in at least 2 of 3 runs): ${(recall * 100).toFixed(0)}%`);
console.log(`False trigger rate (negative runs that triggered): ${(falseRate * 100).toFixed(1)}%`);
if (out) writeFileSync(out, JSON.stringify({ runs, recall, falseRate, results }, null, 2));
process.exit(recall >= 0.9 && falseRate <= 0.05 ? 0 : 1);
