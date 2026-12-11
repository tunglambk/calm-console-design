# Calm Console Design

An agent skill for web consoles and admin panels that are clear, consistent, and honest about state.

For web consoles, admin panels, and internal tools. Not for landing pages or terminal UIs.

```bash
npx skills add tunglambk/calm-console-design
```

In Claude Code you can also install it as a plugin:

```text
/plugin marketplace add tunglambk/calm-console-design
/plugin install calm-console-design@calm-console-design
```

> **Status:** 1.0.2. Measured results for Claude Code and Codex are [below](#results).

## What it does

Coding agents build admin screens that look finished but guess at the boring parts: a status the UI does not know renders blank, "no results" looks like "nothing here yet", filters disappear on reload, and a field the API never sent shows up anyway. When your agent builds or reviews a screen in a console, this skill makes it:

- **Read the project first:** framework, styling approach, design system, tokens, `DESIGN.md`, the API contract, and an existing screen of the same kind. The project's conventions win.
- **Tell the truth about data:** show only what the API returns, map every status and error code, and render unknown values safely.
- **Build every state:** loading, empty, no results, and error, each saying what happened and what to do next.
- **Follow console patterns:** tables with view state in the URL, detail pages with copyable IDs and time zones, forms that put server errors on the right fields, confirmations that name the resource, logs that say when they are truncated, permissions that explain themselves.
- **Decide instead of default:** one focal point, a type scale, a density in pixels, and one depth strategy.
- **Catch AI slop:** before handing off, check its own output for the signs of generated UI (no focal point, a grid of identical KPI cards, one accent color everywhere, borders instead of spacing, status as a bare colored dot, "Something went wrong") and fix them. It also has a cleanup mode for screens that already look generated.
- **Check before handing off:** look at the result at desktop and phone width, and check a measurable accessibility minimum aligned with WCAG 2.2 AA. If nothing can render the UI, it says so instead of pretending.

It picks a mode from what you ask:

| You ask | What happens |
|---|---|
| "Build the jobs page", "add a create form" | A short plan for new screens, then code that follows the project and the console patterns |
| "Review this screen before we ship" | A five-step review with severity levels and an approval bar; no code changes unless you ask |
| "This looks like AI slop, clean it up" | A two-pass cleanup that removes the signs of generated UI, limited to the lines that changed and keeping behavior the same |

Decisions can be saved to `DESIGN.md` in your project, in a format compatible with the open [DESIGN.md format](https://github.com/google-labs-code/design.md), so later screens and later sessions stay consistent.

## Install

### Any agent, with the skills CLI

```bash
npx skills add tunglambk/calm-console-design               # detects your agents
npx skills add tunglambk/calm-console-design -a claude-code -a codex
npx skills add tunglambk/calm-console-design -g            # user-wide instead of this project
```

The [skills CLI](https://github.com/vercel-labs/skills) needs Node 22.20 or newer and knows where each agent looks for skills.

### Claude Code plugin

```text
/plugin marketplace add tunglambk/calm-console-design
/plugin install calm-console-design@calm-console-design
```

### Gemini CLI extension

```bash
gemini extensions install https://github.com/tunglambk/calm-console-design
```

The repository is also a Gemini CLI extension: `gemini-extension.json` at the root and the skill in `skills/`.

### Manual

Copy the `skills/calm-console-design` folder:

| Agent | Project | User-wide |
|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Most other agents with Agent Skills support (Gemini CLI, GitHub Copilot, OpenCode, Antigravity, and others) | `.agents/skills/` | See your agent's documentation, or use the skills CLI with `-g` |

### Update

- Plugin: `/plugin marketplace update calm-console-design`. Third-party marketplaces do not auto-update unless you turn it on.
- Skills CLI: `npx skills check`, then `npx skills update`.
- Gemini CLI extension: `gemini extensions update calm-console-design`.
- Manual: copy the folder again.

## Use it

Ask for console work in your own words; the agent picks the skill from its description. You can also call it directly: `/calm-console-design` in Claude Code, `$calm-console-design` in Codex.

## When not to use it

- Landing pages, marketing sites, and brand campaigns. Use a site design skill for those.
- Terminal, CLI, or TUI output.
- Native mobile apps.
- Deep data visualization work. A dedicated charting skill will do better.
- When you want an interface that surprises. This skill aims for one that is clear, consistent, and recognizably your product.

## What it does and does not do

It is plain text: instructions and reference notes for your agent. It ships no scripts, no hooks, and no telemetry, and it runs with the same permissions as your agent. It may ask your agent to render your app with a browser tool you already have, such as headless Chrome, and only for local or user-given URLs.

Token cost in Claude Code: about 190 tokens always loaded (the description), about 2,500 more when the skill is used. Reference files load only when a task needs them.

## What's inside

```
skills/calm-console-design/
├── SKILL.md                    scope, modes, rules, verification, handoff
├── references/
│   ├── console-patterns.md     tables, detail pages, status, forms, destructive actions, logs, permissions, localization, quotas
│   ├── api-contract.md         display only what the API returns; error mapping; mocks from the contract
│   ├── foundations.md          hierarchy, type, color and tokens, density, depth, controls, motion
│   ├── writing.md              interface copy
│   ├── accessibility.md        a measurable minimum aligned with WCAG 2.2 AA
│   ├── visual-check.md         screenshots at two widths with the tools at hand
│   ├── review.md               five-step review with an approval bar
│   ├── deslop.md               two-pass cleanup of AI slop in generated-looking UI
│   └── design-file.md          reading and saving DESIGN.md
└── assets/DESIGN.template.md
```

## How it is tested

- [`evals/`](evals/README.md): 26 trigger cases for `claude plugin eval`. Thirteen prompts must activate the skill (tables, forms, status, permissions, quotas, reviews, one prompt not in English); thirteen must not (landing pages, backend code, CLI and TUI work, `console.log`, a cloud console task, a game menu). A runner in `bench/` uses the same cases with Codex.
- [`bench/`](bench/README.md): four quality briefs with API contracts and fixtures that include the cases agents get wrong (an unknown status, an internal field, truncated logs, validation errors, a read-only role), a scoring rubric, and a review fixture with 20 seeded defects and 5 deliberate design decisions that should not be flagged.

## Results

Measured with Claude Code and Codex in December 2026, mostly one run per case, so these are small samples. Full numbers, methods, and the runs that went wrong are in [bench/results.md](bench/results.md).

- **Triggering:** in Claude Code (Opus 5.5), all 13 should-trigger cases activated the skill (25 of 25 runs) and the 13 should-not-trigger cases never did (0 of 39 runs). In Codex (GPT-6.2 Sol), 6 of 6 and 0 of 6.
- **Review** (a screen with 20 seeded defects): Sonnet 5.5 found 19 to 20 with the skill and 18 without; GPT-6.2 Sol in Codex found 18 with the skill and 15 without, and rated severity closer to the answer key. No run flagged any of the 5 deliberate design decisions. With the skill, the review ends with an explicit verdict.
- **Building a jobs list and detail page** (Claude Code, Sonnet 5.5): better or equal on 13 of 14 rubric criteria. With the skill, the cancel confirmation named the job, logs paused when scrolled up, times showed their zone, and the layout held at phone width. Without it, the screen used fewer font sizes.

![The jobs list at 390 pixels, without and with the skill](https://raw.githubusercontent.com/tunglambk/calm-console-design/gh-pages/results/b1-jobs-list-390.png)

The visual check catches what type checks miss, but only when it runs. In testing, the agent shipped a clipped column and a blank page when it could not take screenshots. When your agent asks to run a browser, let it.

## FAQ

**How is it different from other design skills?** Most design skills focus on visual identity, often for marketing sites. This one targets the console behind the login, where correct data, complete states, and consistency matter more than novelty. You can install both; their descriptions keep them apart.

**Does it change my stack?** No. It works with any framework and styling approach and follows what your project already uses.

**Do I need a design system?** No. Without one, it proposes a direction before building and can save the decisions to `DESIGN.md`.

**Is it an Anthropic product?** No. See below.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). The scope is deliberately narrow; please read it before opening a pull request.

## Credits and license

Licensed under the [Apache License 2.0](LICENSE).

This project adapts material from two open-source works:

- [interface-design](https://github.com/Dammyjay93/interface-design) by Damola Akinleye (MIT, commit `2f9be32`)
- [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) by Anthropic (Apache-2.0, commit `c82f95b`)

See [NOTICE](NOTICE) for details. This project is not affiliated with or endorsed by Anthropic or by the author of interface-design.
