# Results

Measured in December 2026 with Claude Code 2.1.318 and Codex CLI 0.175.0.

Most cases ran once per arm, so these numbers are small samples. Read them as evidence, not as proof. Everything that was run is reported here, including the runs where the skill did not help.

## Contents

- [Triggering](#triggering)
- [Review mode](#review-mode)
- [Building a screen](#building-a-screen)
- [What failed and what changed](#what-failed-and-what-changed)
- [What was not measured](#what-was-not-measured)

## Triggering

### Claude Code

Model: Opus 5.5 (`claude-opus-5-5`). Cases: [`evals/`](../evals/README.md), run with `claude plugin eval`, read-only tools plus `Skill`.

| Group | Cases | Graded runs | Result |
|---|---|---|---|
| Should trigger | 13 | 25 | 13 of 13 cases triggered, 25 of 25 runs |
| Should not trigger | 13 | 39 | 0 of 39 runs triggered |

Seven positive cases ran three times and six ran once. One positive run hit the 300-second timeout after it had already invoked the skill; it is counted as triggered. Two earlier runs timed out without a trace and are not counted.

### Codex

Model: GPT-6.2 Sol (`gpt-6.2-sol`, reasoning effort low), with [`codex-triggers.mjs`](codex-triggers.mjs): the skill installed at `.agents/skills/`, read-only sandbox, user configuration ignored. A run counts as triggered when Codex reads the skill's `SKILL.md`. Twelve cases, one run each, with the negatives chosen as the closest calls.

| Group | Cases | Result |
|---|---|---|
| Should trigger | 6 (jobs list, webhook form errors, review, "looks generated", a prompt not in English, viewer permissions) | 6 of 6 triggered |
| Should not trigger | 6 (`console.log`, a cloud console IAM task, a TUI dashboard, a REST endpoint, a database index, a landing page) | 0 of 6 triggered |

Codex CLI 0.159.2 could not see the GPT-6.2 models: the model list a ChatGPT account gets depends on the CLI version. Update Codex if a model on the pricing page is missing.

## Review mode

### Claude Code

Model: Sonnet 5.5 (`claude-sonnet-5-5`). Fixture: [`review/`](review/) is a jobs screen with 20 seeded defects and 5 deliberate design decisions that `DESIGN.md` records and a good review should not flag. Read-only tools, code only (no rendering), the answer key kept out of the workspace.

| Arm | Defects found | Decoys flagged | Severity matches the key | Wrong findings | Cost |
|---|---|---|---|---|---|
| Without the skill | 18 of 20 | 0 of 5 | 14 of 18 | 0 | 0.09 USD |
| With the skill, first run | 20 of 20 | 0 of 5 | 12 of 20 | 0 | 0.13 USD |
| With the skill, after the fix below | 19 of 20 | 0 of 5 | 16 of 19 | 0 | 0.17 USD |
| With the skill, 1.0.1 | 20 of 20 | 0 of 5 | 16 of 20 | 0 | 0.17 USD |

Without the skill, Sonnet 5.5 is already a strong reviewer. It missed the filter state that is not kept in the URL and the rerun button labeled "Submit". With the skill, the review found as many defects or more, and ended with an explicit verdict ("Not approved") against a stated bar. The first run with the skill rated too many items as blockers because it put several defects in one row. The fix gives each defect its own row and severity. Version 1.0.1 added checks for button labels and off-grid spacing, which earlier runs missed; its run caught both, and still rated four should-fix items as blockers (the panel shadow, the empty state, the missing time zone, and the 409 message).

### Codex

Model: GPT-6.2 Sol, reasoning effort low, read-only sandbox, one run per arm.

| Arm | Defects found | Decoys flagged | Severity matches the key | Wrong findings |
|---|---|---|---|---|
| Without the skill | 15 of 20 | 0 of 5 | 9 of 15 | 0 |
| With the skill | 18 of 20 | 0 of 5 | 14 of 18 | 0 |

Without the skill, Codex missed the filter state that is not in the URL, the generic delete confirmation, and the unlabeled search field, and it put color-only status and keyboard failures below its release blockers. With the skill, it read `SKILL.md` and the review references, tried to render the screen with a local headless browser as `visual-check.md` says, and, when the sandbox blocked the browser, wrote "Not visually verified". Both arms missed the off-grid spacing and the rerun button labeled "Submit". The run with the skill used about three times as many input tokens (273k, mostly cached, against 95k).

## Building a screen

Model: Sonnet 5.5. Brief: [`b1-export-jobs`](briefs/b1-export-jobs/prompt.md), a jobs list with filters and a job detail page with progress and logs, in the React and Tailwind starter. The contract and fixtures include an unknown status, an internal field, a failed job, and truncated logs. Scored with [`rubric.md`](rubric.md) from the code and from screenshots at 1440 and 390 pixels wide.

| | Without the skill | With the skill |
|---|---|---|
| Cost and time | 0.35 USD, 2 minutes | 1.07 USD, 6 minutes |
| Code | 6 files, 646 lines | 14 files, 1,473 lines |
| Type check and build | Pass | Pass |

The arm with the skill scored better or equal on 13 of the 14 rubric criteria that applied (criterion 9 has no form in this brief; criterion 13 was a tie without an axe run):

- **Better with the skill:** the cancel confirmation names the job and says canceling is final; logs follow new lines, pause when you scroll up, and offer "Jump to latest"; times show their time zone; at 390 pixels the sidebar becomes a top bar instead of taking half the screen.
- **Better without the skill:** fewer font sizes and fewer off-grid spacing values.
- **Equal:** no invented or internal fields, the unknown `paused` status renders as text, one status component, loading, empty, no-results and error states, filters kept in the URL, the project's tokens and Button reused.

![A failed job's detail page at 1440 pixels, without and with the skill. With the skill, the failure panel adds what to do next and times show UTC.](https://raw.githubusercontent.com/tunglambk/calm-console-design/gh-pages/results/b1-failed-job-1440.png)

![The jobs list at 390 pixels, without and with the skill. Without it, the sidebar takes half the screen and the table is cut off. With it, the sidebar becomes a top bar; the status and other columns sit in a horizontal scroll inside the table.](https://raw.githubusercontent.com/tunglambk/calm-console-design/gh-pages/results/b1-jobs-list-390.png)

The images come from the first run with the skill, the one the rubric scores. It also had a flaw that is not visible above: at 1440 pixels the last table column was clipped.

## What failed and what changed

The arm with the skill was run three times on this brief. None of the three runs produced a screenshot:

1. The agent looked for a browser, but the test harness only allowed a narrow list of commands and blocked the lookup. The table column clipping above shipped.
2. With a browser available, the agent did not try at all and wrote "not visually verified". Its phone layout was broken. The skill had let it skip the check too easily, so the rule changed: the agent must try every option in [`visual-check.md`](../skills/calm-console-design/references/visual-check.md) before it may say that.
3. After that change, the agent found the browser, started the dev server, and tried to take screenshots, but the harness blocked the command again. It said what it had tried and asked for permission. This run shipped a blank page: `Intl.DateTimeFormat` throws when `dateStyle` is combined with `timeZoneName`, which a type check does not catch. The skill now warns about it.

The lesson for users: the visual check is the part of the skill that catches layout bugs and runtime crashes. When your agent asks to run a browser, let it.

## What was not measured

- Codex: only triggering and review mode; no build brief.
- The other three briefs (webhook form, usage quota, members and roles), repeated runs, and blind preference judging by other people were not run.
