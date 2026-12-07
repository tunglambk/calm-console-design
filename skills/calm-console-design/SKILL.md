---
name: calm-console-design
description: Designs, builds, and reviews web UI for operational consoles, admin panels, dashboards, internal tools, SaaS apps, and other data-heavy web apps, covering resource tables, detail pages, forms, long-running task status, logs and events, quotas, settings, and permissions. Use when creating or changing screens or components in such an app, reviewing or cleaning up its UI, aligning screens with the project's design system and API contract, or checking accessibility and visual quality before handoff. Favors clarity, cross-screen consistency, and trustworthy status and numbers over novelty. Works with any framework or styling approach. Not for landing pages, marketing sites, brand campaigns, or terminal, CLI, or TUI output.
license: Apache-2.0. Complete terms in LICENSE.txt
metadata:
  version: "0.1.0"
  homepage: "https://github.com/tunglambk/calm-console-design"
---

# Calm Console Design

This skill is under construction (version 0.1.0). The guidance below is a minimal placeholder until the full content lands.

## Scope

Use for web UI of operational consoles, admin panels, internal tools, SaaS apps, and data-heavy web apps.

Not for landing pages, marketing sites, brand campaigns, or terminal, CLI, or TUI output.

## Rules that always apply

- Follow the project's existing framework, styling approach, design system, and components before anything else.
- Show only fields the API returns. Never invent fields.
- Every data view has loading, empty, no-results, and error states.
- Status is never shown by color alone.

Attribution: adapted in part from interface-design (MIT, Damola Akinleye, commit 2f9be32) and frontend-design (Apache-2.0, Anthropic, anthropics/skills commit c82f95b). Modified for calm-console-design. See NOTICE.md.
