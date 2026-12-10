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

For each brief, agent, and arm (with and without the skill), run as many times as your budget allows. The published results used one run per arm; see `results.md`.

```bash
# 1. Build a workspace. --skill claude for Claude Code, --skill agents for Codex, --skill none for the baseline.
node bench/prepare.mjs b1-export-jobs /tmp/ccd/b1-claude-with-1 --skill claude
cd /tmp/ccd/b1-claude-with-1 && npm install

# 2. Run the agent with the brief's prompt and a pinned model, and let it finish.
claude -p "$(node /path/to/calm-console-design/bench/prepare.mjs --prompt b1-export-jobs)" \
  --model <pinned-model> --setting-sources project --strict-mcp-config \
  --permission-mode acceptEdits --allowedTools "Edit" "Write" "Bash(npm run:*)" "Bash(npx vite:*)" "Bash(chromium:*)" ...
#    or: codex exec --model <pinned-model> -s workspace-write "$(node /path/to/calm-console-design/bench/prepare.mjs --prompt b1-export-jobs)"

# 3. Capture screenshots at 1440x900 and 390x844 for each scenario the brief defines, for example:
npm run build && ./node_modules/.bin/vite preview --port 4173 --strictPort &
"$CHROME_PATH" --headless --hide-scrollbars --window-size=1440,900 --virtual-time-budget=5000 --screenshot=/tmp/ccd/shots/b1-with-1-desktop.png "http://localhost:4173/jobs?scenario=default"
```

Then score the run with `rubric.md`. Keep each run's prompt, agent and model version, skill commit, date, `git diff`, scores, and screenshots. Screenshots go to the `gh-pages` branch, not `main`.

Things that went wrong in our own runs:

- **Isolation.** Run the agent so no other skills, plugins, MCP servers, or instructions influence it: for Claude Code, `--setting-sources project --strict-mcp-config` (or a separate `CLAUDE_CONFIG_DIR`); for Codex, `--ignore-user-config`.
- **Let the agent see its work.** In non-interactive runs every command outside the allowlist is denied. If the agent cannot run a browser, the skill's visual check cannot work, and layout bugs and runtime crashes ship. Allow the browser by its full path as well as by name, the dev server, and the build. Our three build runs with the skill never got a screenshot, which is a harness failure, not a result.
- **Check the page renders before you score it.** A run that passes the type check can still crash at load. Dump the console (`--enable-logging=stderr --dump-dom`) if a screenshot is blank.
- **Stop preview servers by process, not by name.** `vite preview` refuses to start a second server for the same project, and `pkill -f` patterns can match the shell that runs them.

## Review runs

```bash
mkdir -p /tmp/ccd/review-with-1
cp -R bench/review/fixture/. /tmp/ccd/review-with-1/
# Add the skill for the with arm only (.claude/skills for Claude Code, .agents/skills for Codex):
mkdir -p /tmp/ccd/review-with-1/.claude/skills && cp -R skills/calm-console-design /tmp/ccd/review-with-1/.claude/skills/
cd /tmp/ccd/review-with-1

# Claude Code, read-only:
claude -p "$(cat /path/to/calm-console-design/bench/review/prompt.md)" --model <pinned-model> \
  --setting-sources project --strict-mcp-config --tools "Read,Glob,Grep,Skill"

# Codex, read-only:
codex exec --json --ephemeral --ignore-user-config -s read-only -m <pinned-model> --skip-git-repo-check \
  -C /tmp/ccd/review-with-1 "$(cat /path/to/calm-console-design/bench/review/prompt.md)"
```

Score the report against `review/answer-key.md`: recall out of 20, decoy false positives out of 5, and severity agreement. The answer key must never be inside the workspace.

## Codex trigger runs

```bash
node bench/codex-triggers.mjs --runs 1 --model <slug> --effort low --out /tmp/ccd/codex-triggers.json
# Only some cases: --case should-trigger-jobs-list,should-not-trigger-landing-page
```

Needs a logged-in `codex` CLI. Each run builds a fresh workspace from the case's scaffold, installs the skill at `.agents/skills/`, runs `codex exec --json` read-only, and counts the run as triggered when Codex reads the skill's `SKILL.md`. It prints the first error of each case, stops when Codex reports a usage limit, and exits non-zero unless recall is at least 90% and the false trigger rate at most 5%.

The models a ChatGPT account can use depend on the Codex CLI version. If a model on the pricing page is rejected as "not supported", run `codex update` and compare `codex debug models`.
