# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.2] - 2026-12-11

### Added

- `gemini-extension.json` at the repository root, so the repository installs as a Gemini CLI extension (`gemini extensions install https://github.com/tunglambk/calm-console-design`) and can be listed in the Gemini CLI extensions gallery. `tools/check.mjs` keeps its name and version in step with the plugin.

## [1.0.1] - 2026-12-10

Fixes for gaps the first test pass exposed.

### Changed

- Review mode checks that every button names its action instead of "Submit" or "OK", and lists spacing values that are off the project's grid. In testing, four of five review runs missed the first, and both Codex runs missed the second.
- Tables keep each row's name and status visible at phone width: pin the first column or show the status next to the name. In testing, a horizontally scrolling table hid the status column on a phone.
- `bench/README.md` describes the commands the published results used, for Claude Code and Codex, and what went wrong in our own runs: isolation, allowing the browser, checking that the page renders, and stopping preview servers.
- The `quota-usage` trigger case gets a 420-second timeout; one run hit the 300-second limit.

## [1.0.0] - 2026-12-10

First release.

### Added

- Repository scaffold: Claude Code plugin manifest and marketplace, Agent Skills folder, licenses and notices, CI checks.
- `SKILL.md`: scope, mode routing (build, edit, review, deslop, verify, design file), project-first reading order, intent, plan-before-code for new screens, rules that always apply, handoff, and a self-check for generic output.
- References adapted from interface-design and frontend-design: `foundations.md` (hierarchy, type, color and tokens, density, depth, controls, polish, motion, CSS conflicts), `writing.md` (interface copy), `review.md` (five-step review with lenses, severity, and an approval bar), `deslop.md` (two-pass cleanup), `design-file.md` (reading and saving decisions in `DESIGN.md`).
- `assets/DESIGN.template.md`, which passes the open DESIGN.md format's linter.
- New references: `console-patterns.md` (tables, detail pages, status and lifecycle, forms, destructive actions, logs, permissions, localization, settings, overviews and quotas, navigation, feedback, loading), `api-contract.md` (display only what the API returns, error mapping, mocks from the contract, boundary rules), `accessibility.md` (a measurable minimum aligned with WCAG 2.2 AA), `visual-check.md` (desktop and phone screenshots with the tools at hand, or an explicit "not visually verified").
- Evaluation harness (not part of the installed skill): 26 trigger cases for `claude plugin eval` in `evals/` (13 that must activate the skill, 13 that must not, across a React, a Vue, and a backend-only workspace); a Codex runner for the same cases; two starter apps; four quality briefs with API contracts and fixtures; a review fixture with 20 seeded defects, 5 decoys, and an answer key; a scoring rubric.

- README with install for each agent, modes, limits, token cost, and how the skill is tested; issue templates (bad output, wrong trigger, pattern request, shared example), a pull request template, and a security policy.

- Plugin icon (`.claude-plugin/icon.png`) and HTML sources for the icon and the repository's social preview in `media/`.

- Measured results in `bench/results.md` and a summary in the README: triggering, review mode, and one build brief for Claude Code; triggering and review mode for Codex. Screenshots live on the `gh-pages` branch.
- `bench/codex-triggers.mjs`: `--model`, `--effort`, several `--case` filters, the first error per case, and a stop when the usage limit is reached.
- The skill description names cleaning up UI that looks generated (AI slop); four trigger cases were re-run against it.
- From those results: each review finding gets its own row and severity; the agent must try every render option before it reports "not visually verified"; a warning that `Intl.DateTimeFormat` throws when `dateStyle` or `timeStyle` is combined with `timeZoneName`.

### Changed from the sources

- Target size follows WCAG 2.2 AA (24 by 24 CSS px); the 44px figure is the AAA criterion.
- Text tiers must each meet contrast; only disabled text is exempt.
- No entrance or staggered animation on data; one duration range for all transitions.
- Consistency within a product replaces "no two interfaces should look the same"; the "another AI would produce the same output" bar is dropped.
- Monospace for IDs, hashes, URIs, and logs is no longer treated as a sign of generated UI.

[1.0.2]: https://github.com/tunglambk/calm-console-design/releases/tag/v1.0.2
[1.0.1]: https://github.com/tunglambk/calm-console-design/releases/tag/v1.0.1
[1.0.0]: https://github.com/tunglambk/calm-console-design/releases/tag/v1.0.0
