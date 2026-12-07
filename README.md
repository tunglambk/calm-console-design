# Calm Console Design

An agent skill for web consoles and admin panels that are clear, consistent, and honest about state.

For web consoles, admin panels, and internal tools. Not for landing pages or terminal UIs.

> **Status:** early development (0.1.0). The skill is a placeholder and is not ready for use yet.

## Install

With the [skills CLI](https://github.com/vercel-labs/skills), for Claude Code, Codex, and other agents that support Agent Skills:

```bash
npx skills add tunglambk/calm-console-design
```

As a Claude Code plugin:

```text
/plugin marketplace add tunglambk/calm-console-design
/plugin install calm-console-design@calm-console-design
```

Manual: copy `skills/calm-console-design` into `~/.claude/skills/` (Claude Code) or `~/.agents/skills/` (Codex and most other agents).

## What this skill does and does not do

It is plain text: instructions and reference notes for your coding agent. It ships no scripts, no hooks, and no telemetry, and it runs with the same permissions as your agent.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits and license

Licensed under the [Apache License 2.0](LICENSE).

This project adapts material from two open-source works:

- [interface-design](https://github.com/Dammyjay93/interface-design) by Damola Akinleye (MIT, commit `2f9be32`)
- [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) by Anthropic (Apache-2.0, commit `c82f95b`)

See [NOTICE](NOTICE) for details. This project is not affiliated with or endorsed by Anthropic or by the author of interface-design.
