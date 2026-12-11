#!/usr/bin/env node
// Static checks for the calm-console-design repository.
// Node 22 or newer, standard library only. Not part of the skill itself.
//
// Usage:
//   node tools/check.mjs            run all checks
//   node tools/check.mjs --private  also scan for terms listed in .private-denylist (local only)

import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SKILL_NAME = 'calm-console-design';
const SKILL_DIR = `skills/${SKILL_NAME}`;

const LIMITS = {
  skillLines: 250,
  skillChars: 14000,
  refLines: 400,
  tocAfterLines: 100,
  nameMax: 64,
  descMax: 1024,
  descWarn: 800,
  fileBytes: 256 * 1024,
  fileCount: 512,
};

const ALLOWED_FRONTMATTER_KEYS = new Set(['name', 'description', 'license', 'compatibility', 'metadata']);

// Skill files that contain material adapted from the source works and must carry an Attribution line.
const DERIVED_FILES = [
  'SKILL.md',
  'references/foundations.md',
  'references/writing.md',
  'references/review.md',
  'references/deslop.md',
  'references/design-file.md',
  'references/console-patterns.md',
];
// Not listed: assets/DESIGN.template.md. It adapts only MIT material (covered by NOTICE.md) and is
// copied into users' projects, where an attribution line would not belong.

const MEDIA_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.mp4', '.mov', '.webm']);
const ALLOWED_EXT = new Set([
  '', '.md', '.json', '.yml', '.yaml', '.mjs', '.cjs', '.js', '.jsx', '.ts', '.tsx',
  '.vue', '.svelte', '.html', '.css', '.txt', '.toml', '.sh', '.sql',
]);

const EM_DASH = String.fromCharCode(0x2014);

const errors = [];
const warnings = [];
const inActions = Boolean(process.env.GITHUB_ACTIONS);

function error(msg, file) {
  errors.push(file ? `${file}: ${msg}` : msg);
}
function warn(msg, file) {
  warnings.push(file ? `${file}: ${msg}` : msg);
}

function read(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}

function listFiles() {
  const out = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  return out
    .split('\0')
    .filter(Boolean)
    .filter((f) => existsSync(join(ROOT, f)) || isSymlink(f));
}

function isSymlink(rel) {
  try {
    return lstatSync(join(ROOT, rel)).isSymbolicLink();
  } catch {
    return false;
  }
}

function isText(rel) {
  return !MEDIA_EXT.has(extname(rel).toLowerCase());
}

// ---------------------------------------------------------------------------
// Frontmatter: a deliberately small YAML subset (scalars and one nested map),
// so that every agent's parser reads it the same way.

function unquote(value) {
  const v = value.trim();
  if (v.startsWith('"') && v.endsWith('"') && v.length >= 2) {
    return v.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  if (v.startsWith("'") && v.endsWith("'") && v.length >= 2) {
    return v.slice(1, -1).replace(/''/g, "'");
  }
  return v;
}

function parseFrontmatter(text, file) {
  if (!text.startsWith('---\n')) {
    error('must start with a YAML frontmatter block (---)', file);
    return null;
  }
  const end = text.indexOf('\n---\n', 4);
  if (end === -1) {
    error('frontmatter block is not closed with ---', file);
    return null;
  }
  const lines = text.slice(4, end).split('\n');
  const data = {};
  let currentMap = null;
  for (const [i, line] of lines.entries()) {
    if (line.trim() === '' || line.trimStart().startsWith('#')) continue;
    const nested = line.match(/^ {2}([A-Za-z0-9_-]+):\s*(.*)$/);
    const top = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (top) {
      const [, key, raw] = top;
      if (raw === '') {
        data[key] = {};
        currentMap = data[key];
      } else if (/^[>|[{&*!-]/.test(raw.trim())) {
        error(`frontmatter key "${key}" uses unsupported YAML syntax; keep values on one line`, file);
        currentMap = null;
      } else {
        data[key] = unquote(raw);
        currentMap = null;
      }
    } else if (nested && currentMap) {
      currentMap[nested[1]] = unquote(nested[2]);
    } else {
      error(`frontmatter line ${i + 2} is not supported: "${line}"`, file);
    }
  }
  return { data, bodyStart: end + 5 };
}

// ---------------------------------------------------------------------------
// Markdown helpers

function stripCode(text) {
  // Blank out fenced code blocks and inline code, keeping line count.
  const lines = text.split('\n');
  let inFence = false;
  return lines
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        return '';
      }
      if (inFence) return '';
      return line.replace(/`[^`]*`/g, '');
    })
    .join('\n');
}

function slugify(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

function anchorsOf(text) {
  const anchors = new Set();
  const counts = new Map();
  for (const line of stripCode(text).split('\n')) {
    const m = line.match(/^#{1,6}\s+(.*?)\s*#*\s*$/);
    if (!m) continue;
    const base = slugify(m[1]);
    const n = counts.get(base) ?? 0;
    anchors.add(n === 0 ? base : `${base}-${n}`);
    counts.set(base, n + 1);
  }
  return anchors;
}

function linksOf(text) {
  const links = [];
  const lines = stripCode(text).split('\n');
  const re = /!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  lines.forEach((line, i) => {
    for (const m of line.matchAll(re)) links.push({ target: m[1], line: i + 1 });
  });
  return links;
}

// ---------------------------------------------------------------------------
// Checks

function checkSkill(files) {
  const skillFile = `${SKILL_DIR}/SKILL.md`;
  if (!existsSync(join(ROOT, skillFile))) {
    error('missing', skillFile);
    return null;
  }

  // Every folder under skills/ is a skill with a SKILL.md.
  for (const entry of readdirSync(join(ROOT, 'skills'), { withFileTypes: true })) {
    if (!entry.isDirectory()) error('only skill folders belong in skills/', `skills/${entry.name}`);
    else if (!existsSync(join(ROOT, 'skills', entry.name, 'SKILL.md'))) error('skill folder without SKILL.md', `skills/${entry.name}`);
  }

  const text = read(skillFile);
  const fm = parseFrontmatter(text, skillFile);
  if (!fm) return null;
  const { data } = fm;

  for (const key of Object.keys(data)) {
    if (!ALLOWED_FRONTMATTER_KEYS.has(key)) {
      error(`frontmatter key "${key}" is not in the Agent Skills spec set (${[...ALLOWED_FRONTMATTER_KEYS].join(', ')})`, skillFile);
    }
  }

  const name = typeof data.name === 'string' ? data.name : '';
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) error(`name "${name}" must be lowercase letters, digits, and single hyphens`, skillFile);
  if (name.length > LIMITS.nameMax) error(`name is longer than ${LIMITS.nameMax} characters`, skillFile);
  if (name !== SKILL_NAME) error(`name "${name}" must match the folder name "${SKILL_NAME}"`, skillFile);
  if (/claude|anthropic/i.test(name)) error('name must not contain reserved words (claude, anthropic)', skillFile);

  const desc = typeof data.description === 'string' ? data.description : '';
  if (desc.length === 0) error('description is empty', skillFile);
  if (desc.length > LIMITS.descMax) error(`description is ${desc.length} characters (max ${LIMITS.descMax})`, skillFile);
  else if (desc.length > LIMITS.descWarn) warn(`description is ${desc.length} characters (aim for ${LIMITS.descWarn} or less)`, skillFile);
  if (!desc.includes('Not for')) error('description must state what the skill is "Not for"', skillFile);

  const lineCount = text.replace(/\n$/, '').split('\n').length;
  if (lineCount > LIMITS.skillLines) error(`${lineCount} lines (max ${LIMITS.skillLines})`, skillFile);
  if (text.length > LIMITS.skillChars) error(`${text.length} characters (max ${LIMITS.skillChars})`, skillFile);

  // Every reference routed from SKILL.md should exist (warning while content is being written).
  const routed = new Set([...text.matchAll(/references\/([A-Za-z0-9._-]+\.md)/g)].map((m) => m[1]));
  for (const ref of routed) {
    if (!existsSync(join(ROOT, SKILL_DIR, 'references', ref))) warn(`routes to references/${ref}, which does not exist yet`, skillFile);
  }

  // References: one level deep, each one routed from SKILL.md, no reference-to-reference links.
  const refDir = join(ROOT, SKILL_DIR, 'references');
  if (existsSync(refDir)) {
    const refs = readdirSync(refDir, { withFileTypes: true });
    const refNames = new Set(refs.filter((r) => r.isFile() && r.name.endsWith('.md')).map((r) => r.name));
    for (const r of refs) {
      const rel = `${SKILL_DIR}/references/${r.name}`;
      if (r.isDirectory()) {
        error('nested folders are not allowed in references/ (keep references one level deep)', rel);
        continue;
      }
      if (!r.name.endsWith('.md')) continue;
      if (!text.includes(`references/${r.name}`)) error('not referenced from SKILL.md', rel);
      const refText = read(rel);
      const refLines = refText.replace(/\n$/, '').split('\n');
      if (refLines.length > LIMITS.refLines) error(`${refLines.length} lines (max ${LIMITS.refLines})`, rel);
      if (refLines.length > LIMITS.tocAfterLines && !refLines.slice(0, 40).some((l) => /^##\s+Contents\s*$/.test(l))) {
        error(`longer than ${LIMITS.tocAfterLines} lines, so it needs a "## Contents" section near the top`, rel);
      }
      for (const { target, line } of linksOf(refText)) {
        const file = target.split('#')[0].split('/').pop();
        if (refNames.has(file) && file !== r.name) error(`line ${line} links to another reference (${file}); route through SKILL.md instead`, rel);
      }
    }
  }

  return data;
}

function checkManifests() {
  const pluginFile = '.claude-plugin/plugin.json';
  const marketFile = '.claude-plugin/marketplace.json';
  let plugin;
  let market;
  try {
    plugin = JSON.parse(read(pluginFile));
  } catch (e) {
    error(`invalid JSON: ${e.message}`, pluginFile);
  }
  try {
    market = JSON.parse(read(marketFile));
  } catch (e) {
    error(`invalid JSON: ${e.message}`, marketFile);
  }
  if (!plugin || !market) return plugin;

  const pname = plugin.name;
  if (typeof pname !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(pname)) error('name must be kebab-case', pluginFile);
  if (/^(claude|anthropic|anthropics|cc-plugin)-/.test(pname) || /\b(claude|anthropic)\b/i.test(pname)) {
    error('name must not use reserved words (claude, anthropic)', pluginFile);
  }
  if (!/^\d+\.\d+\.\d+$/.test(plugin.version ?? '')) error('version must be MAJOR.MINOR.PATCH', pluginFile);
  for (const key of ['skills', 'commands']) {
    if (key in plugin) error(`"${key}" must not be set; skills are discovered from skills/ at the plugin root`, pluginFile);
  }

  if (!market.name) error('missing name', marketFile);
  if (!market.owner?.name) error('missing owner.name', marketFile);
  const entries = Array.isArray(market.plugins) ? market.plugins : [];
  const entry = entries.find((p) => p.name === pname);
  if (!entry) {
    error(`no plugin entry named "${pname}" (entry name must equal plugin.json name)`, marketFile);
  } else {
    if (entry.source !== './') error('plugin entry source must be "./"', marketFile);
    if ('skills' in entry) error('plugin entry must not list skills (it disables the default skills/ scan)', marketFile);
    if ('version' in entry) error('plugin entry must not set version (it lives in plugin.json)', marketFile);
    if (entry.strict === false) error('plugin entry must not set strict: false', marketFile);
  }
  return plugin;
}

function checkVersions(plugin, skillData) {
  const versions = new Map();
  if (plugin?.version) versions.set('.claude-plugin/plugin.json', plugin.version);
  const geminiFile = 'gemini-extension.json';
  let gemini;
  try {
    gemini = JSON.parse(read(geminiFile));
  } catch (e) {
    error(`invalid JSON: ${e.message}`, geminiFile);
  }
  if (gemini) {
    if (gemini.name !== plugin?.name) error(`name must equal the plugin name "${plugin?.name}"`, geminiFile);
    if (!gemini.description) error('missing description', geminiFile);
    if (gemini.version) versions.set(geminiFile, gemini.version);
    else error('missing version', geminiFile);
  }
  const skillVersion = skillData?.metadata?.version;
  if (skillVersion) versions.set(`${SKILL_DIR}/SKILL.md metadata.version`, skillVersion);
  else error('metadata.version is missing', `${SKILL_DIR}/SKILL.md`);

  const changelog = read('CHANGELOG.md');
  const head = changelog.match(/^## \[(\d+\.\d+\.\d+)\](.*)$/m);
  if (!head) error('no "## [x.y.z]" version heading found', 'CHANGELOG.md');
  else versions.set('CHANGELOG.md', head[1]);

  const unique = new Set(versions.values());
  if (unique.size > 1) {
    error(`versions disagree: ${[...versions].map(([k, v]) => `${k}=${v}`).join(', ')}`);
  }

  if (process.env.GITHUB_REF_TYPE === 'tag') {
    const tag = process.env.GITHUB_REF_NAME ?? '';
    const version = plugin?.version;
    if (tag !== `v${version}`) error(`tag ${tag} does not match version v${version}`);
    if (head && /unreleased/i.test(head[2])) error('newest version heading still says Unreleased on a release tag', 'CHANGELOG.md');
  }
}

function checkLicenses() {
  const pairs = [
    ['LICENSE', `${SKILL_DIR}/LICENSE.txt`],
    ['NOTICE', `${SKILL_DIR}/NOTICE.md`],
  ];
  for (const [a, b] of pairs) {
    if (!existsSync(join(ROOT, a))) error('missing', a);
    else if (!existsSync(join(ROOT, b))) error('missing', b);
    else if (read(a) !== read(b)) error(`must be identical to ${a}`, b);
  }
  if (!existsSync(join(ROOT, 'LICENSES/MIT-interface-design.txt'))) error('missing', 'LICENSES/MIT-interface-design.txt');

  for (const rel of DERIVED_FILES) {
    const path = `${SKILL_DIR}/${rel}`;
    if (!existsSync(join(ROOT, path))) continue;
    const text = read(path);
    if (!/^Attribution: .*NOTICE\.md/m.test(text)) error('derived file needs an "Attribution: ... See NOTICE.md." line', path);
  }
}

function checkFiles(files) {
  if (files.length > LIMITS.fileCount) error(`${files.length} files on this branch (max ${LIMITS.fileCount})`);
  for (const rel of files) {
    const parts = rel.split('/');
    if (isSymlink(rel)) {
      error('symlinks are not allowed', rel);
      continue;
    }
    if (parts.some((p) => ['.vercel', '.netlify'].includes(p))) error('deploy tool state must not be committed', rel);
    const base = parts.at(-1);
    if (/^\.env(\..*)?$/.test(base) && base !== '.env.example') error('environment files must not be committed', rel);

    const ext = extname(rel).toLowerCase();
    if (MEDIA_EXT.has(ext) && rel !== '.claude-plugin/icon.png') {
      error('media files belong on the gh-pages branch or in release assets, not on main', rel);
      continue;
    }
    if (!ALLOWED_EXT.has(ext) && rel !== '.claude-plugin/icon.png') error(`file type ${ext} is not allowed on main`, rel);
    if (statSync(join(ROOT, rel)).size > LIMITS.fileBytes) error(`larger than ${LIMITS.fileBytes / 1024} KiB`, rel);
  }
}

function checkText(files) {
  const allFiles = new Set(files);
  for (const rel of files.filter(isText)) {
    const text = read(rel);

    text.split('\n').forEach((line, i) => {
      if (line.includes(EM_DASH)) error(`line ${i + 1} contains an em dash (U+2014)`, rel);
    });

    if (extname(rel).toLowerCase() !== '.md') continue;
    for (const { target, line } of linksOf(text)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue; // http:, https:, mailto:
      const [pathPart, anchor] = target.split('#');
      let targetRel = rel;
      if (pathPart) {
        targetRel = normalize(join(dirname(rel), decodeURIComponent(pathPart))).replace(/\\/g, '/').replace(/\/$/, '');
        const exists = allFiles.has(targetRel) || [...allFiles].some((f) => f.startsWith(`${targetRel}/`));
        if (!exists) {
          error(`line ${line}: broken link to ${target}`, rel);
          continue;
        }
      }
      if (anchor && targetRel.endsWith('.md') && !anchorsOf(read(targetRel)).has(anchor.toLowerCase())) {
        error(`line ${line}: missing anchor #${anchor} in ${targetRel}`, rel);
      }
    }
  }
}

function checkPrivate(files) {
  const listFile = join(ROOT, '.private-denylist');
  if (!existsSync(listFile)) {
    warn('--private given but .private-denylist does not exist');
    return;
  }
  const terms = readFileSync(listFile, 'utf8')
    .split('\n')
    .map((t) => t.trim())
    .filter((t) => t && !t.startsWith('#'))
    .map((t) => t.toLowerCase());
  for (const rel of files.filter(isText)) {
    if (rel === '.private-denylist') continue;
    read(rel)
      .split('\n')
      .forEach((line, i) => {
        const lower = line.toLowerCase();
        for (const term of terms) if (lower.includes(term)) error(`line ${i + 1} contains a private term`, rel);
      });
  }
}

// ---------------------------------------------------------------------------

const files = listFiles();
const skillData = checkSkill(files);
const plugin = checkManifests();
checkVersions(plugin, skillData);
checkLicenses();
checkFiles(files);
checkText(files);
if (process.argv.includes('--private')) checkPrivate(files);

for (const w of warnings) console.log(inActions ? `::warning::${w}` : `WARN  ${w}`);
for (const e of errors) console.log(inActions ? `::error::${e}` : `ERROR ${e}`);
console.log(`\n${files.length} files checked: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
