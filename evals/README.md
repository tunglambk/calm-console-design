# Evals

Trigger tests for Claude Code, in the format of `claude plugin eval`.

- `should-trigger/`: 13 prompts that must activate the skill (tables, detail pages, forms, status, permissions, quotas, review, cleanup, localization, and one prompt not in English).
- `should-not-trigger/`: 13 prompts that must not activate it (landing and pricing pages, backend code, CLI and TUI work, `console.log`, a cloud console task, a game menu, marketing copy, a test fix, a blog post, a logo).
- `_scaffold/`: scripts that seed each run's workspace with the React starter, the Vue starter, or a backend-only service, so the prompts run against real project context on more than one stack.

Each case allows only read tools plus `Skill`, so runs stay short and nothing is written. The grader checks whether the `calm-console-design` skill was invoked: at least once for `should-trigger`, never for `should-not-trigger`.

## Run

From the repository root:

```bash
claude plugin eval . --trust-plugin --scaffold --ablation none --tag trigger --no-publish --max-cost-usd 20
```

- `--scaffold` runs the case scripts that copy a starter into the workspace. They only copy files and create a git commit.
- `--ablation none` skips the no-plugin baseline, which is not needed for trigger tests.
- Each case runs 3 times by default. A full run costs roughly 10 to 15 USD at list prices; check the reported cost.
- Results go to `evals/results/`, which is git-ignored.

Targets: every `should-trigger` case passes in at least 2 of 3 runs (recall at least 90% overall), and `should-not-trigger` cases trigger in at most 5% of runs.

The same cases run against Codex with `node bench/codex-triggers.mjs` (see `bench/README.md`).

## Add a case

Copy an existing case folder, change the prompt in `prompt.md`, the `name` in `case.yaml`, and the starter in `scaffold.sh`. Do not name the skill in the prompt: the point is to test whether the description makes the agent choose it.
