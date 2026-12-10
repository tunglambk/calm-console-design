# Bench

Maintainer tooling for measuring the skill. Nothing here is part of the installed skill.

| Folder or file | Purpose |
|---|---|
| `starters/` | Two small console apps the briefs build on: `react-tailwind` (React, TypeScript, Tailwind) and `vue-cssmodules` (Vue, JavaScript, CSS modules). Each has its own tokens, button component, a raw Deployments table, and a mock API client. |
| `briefs/` | Four quality briefs. Each has `prompt.md` (the prompt, plus the starter in front matter), `openapi.yaml` (the contract), and `fixtures/<scenario>/` (mock responses, including errors and edge cases). |
| `review/` | A jobs screen with 20 seeded defects and 5 decoys (`fixture/`), the prompt for review mode (`prompt.md`), and the answer key (`answer-key.md`). |
| `rubric.md` | How to score quality runs. |
| `results.md` | Measured results so far. |
| `prepare.mjs` | Builds a workspace for a brief. |
| `codex-triggers.mjs` | Runs the trigger cases from `evals/` against Codex. |

Trigger tests for Claude Code live in `evals/` and run with `claude plugin eval`; see `evals/README.md`.

## Quality runs

For each brief, agent, and arm (with and without the skill), repeat for the number of runs you want (3 for Claude Code, 2 for Codex is the plan):

```bash
# 1. Build a workspace. --skill claude for Claude Code, --skill agents for Codex, --skill none for the baseline.
node bench/prepare.mjs b1-export-jobs /tmp/ccd/b1-claude-with-1 --skill claude

# 2. Run the agent in that workspace with the printed prompt, using a pinned model, and let it finish.
cd /tmp/ccd/b1-claude-with-1
claude -p "$(node /path/to/calm-console-design/bench/prepare.mjs --prompt b1-export-jobs)" --model <pinned-model> --permission-mode acceptEdits
#    or: codex exec --model <pinned-model> -s workspace-write "$(node /path/to/calm-console-design/bench/prepare.mjs --prompt b1-export-jobs)"

# 3. Capture screenshots at 1440x900 and 390x844 for each scenario the brief defines, for example:
npm install && npm run build && npx vite preview --port 4173 &
"$CHROME_PATH" --headless --hide-scrollbars --window-size=1440,900 --virtual-time-budget=5000 --screenshot=/tmp/ccd/shots/b1-with-1-desktop.png "http://localhost:4173/jobs?scenario=default"
```

Then score the run with `rubric.md`. Keep each run's prompt, agent and model version, skill commit, date, `git diff`, scores, and screenshots. Screenshots go to the `gh-pages` branch, not `main`.

Run the agent with a clean configuration so no other skills or project instructions influence it (for Claude Code, a separate `CLAUDE_CONFIG_DIR`; for Codex, `--ignore-user-config`).

## Review runs

```bash
mkdir -p /tmp/ccd/review-with-1
cp -R bench/review/fixture/. /tmp/ccd/review-with-1/
# Add the skill for the with arm only:
mkdir -p /tmp/ccd/review-with-1/.claude/skills && cp -R skills/calm-console-design /tmp/ccd/review-with-1/.claude/skills/
cd /tmp/ccd/review-with-1 && claude -p "$(cat /path/to/calm-console-design/bench/review/prompt.md)" --model <pinned-model>
```

Score the report against `review/answer-key.md`: recall out of 20, decoy false positives out of 5, and severity agreement. The answer key must never be inside the workspace.

## Codex trigger runs

```bash
node bench/codex-triggers.mjs --runs 3 --out /tmp/ccd/codex-triggers.json
```

Needs a logged-in `codex` CLI. Each run builds a fresh workspace from the case's scaffold, installs the skill at `.agents/skills/`, runs `codex exec --json` read-only, and counts the run as triggered when Codex reads the skill's `SKILL.md`. It exits non-zero unless recall is at least 90% and the false trigger rate at most 5%.
