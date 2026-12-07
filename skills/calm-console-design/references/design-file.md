# Design file

Decisions about a product's UI, saved in the project so that later screens and later sessions stay consistent. Each save makes the next screen faster and more consistent.

## Contents

1. Where it lives
2. Format
3. What to record
4. When to update
5. Consistency checks
6. Example

## 1. Where it lives

Read, in this order, and use the first that exists:

1. `DESIGN.md` at the project root or in `docs/`.
2. Other design-system documentation in the project: a docs site, Storybook pages, a tokens README.
3. `.interface-design/system.md`, written by the interface-design skill. Treat it as the design file.

When a design file exists, its decisions are made: apply them, and do not re-ask what it already answers.

To write:

- If a design file exists, update it in place, keeping its structure. Do not rewrite sections you did not change.
- If none exists, ask before creating `DESIGN.md` at the project root, then start from `assets/DESIGN.template.md`.
- Never save without the user's agreement. Offer once, at the end of a task.

## 2. Format

`DESIGN.md` follows the section order of the open DESIGN.md format (https://github.com/google-labs-code/design.md, version alpha), so other tools and agents can read it:

1. Overview
2. Colors
3. Typography
4. Layout
5. Elevation & Depth
6. Shapes
7. Motion
8. Voice & Content Strategy
9. Components
10. Do's and Don'ts

Rules:

- Start with a small front matter block (`version: alpha`, `name`, `description`) so DESIGN.md tools recognize the file. Token values are optional.
- Sections use `##` headings, appear at most once, and may be omitted. Extra sections are allowed.
- Point at the project's real token source instead of copying values that will drift, using an external reference such as `@src/styles/tokens.css` in the prose. Paths resolve from the folder that contains `DESIGN.md` and must not start with `/`.
- If you embed YAML token blocks, define each top-level key (`colors`, `typography`, `spacing`...) only once in the whole file.

## 3. What to record

- **Overview:** who uses the product and in what situation, the main tasks (verbs), the feel in words that constrain choices, and the density choice with its reason.
- **Colors:** the token source; the accent and where it is used; semantic colors; the four text tiers; dark mode notes.
- **Typography:** families (UI and monospace, and what monospace is for); the scale ratio and steps; weights; tabular figures.
- **Layout:** base unit; density numbers (table row height, control height, panel padding); sidebar and content widths.
- **Elevation & Depth:** the one depth strategy; surface levels; the border set.
- **Shapes:** the radius scale.
- **Motion:** durations, easing, and what never animates.
- **Voice & Content Strategy:** terminology (one name per concept); status labels; date, time, and time zone format; number, currency, and byte units (KB or KiB); the patterns for errors, empty states, and no-results states.
- **Components:** the status badge with its full mapping table; table defaults; the detail page header; the confirmation pattern; key components with measurements, for example `Button primary: 32px high, 12px horizontal padding, 6px radius, 13px/500`.
- **Do's and Don'ts:** decisions, each with its reason and date.

The status mapping lists every value the API can return, plus the fallback:

```
| API value | Label     | Tone    | Icon   | Terminal |
|-----------|-----------|---------|--------|----------|
| queued    | Queued    | neutral | clock  | no       |
| running   | Running   | info    | spinner| no       |
| succeeded | Succeeded | success | check  | yes      |
| failed    | Failed    | danger  | alert  | yes      |
| canceled  | Canceled  | neutral | slash  | yes      |
| (unknown) | readable raw value | neutral | none | no |
```

## 4. When to update

- A component is used twice or more, is reusable, or has measurements worth remembering. Not one-offs or small prop variations.
- A decision goes against a common default; record why.
- A new status value, error code mapping, term, or format appears.

## 5. Consistency checks

When the design file defines values, hold to them: spacing on the grid, the declared depth strategy, colors from the palette roles, documented components reused rather than reinvented.

For a design audit or status request:

- With a design file: compare the UI files against it and list the drift (off-grid spacing, unknown colors, a second badge component, a different date format).
- Without one: scan for repeated spacing, radius, color, and component values, and propose a design file built from what the code already does.

## 6. Example

An excerpt of a design file for a dense operations console with borders-only depth:

```markdown
---
version: alpha
name: Operations console
description: Console for platform engineers who run and debug batch jobs.
---

## Overview
Operations console for platform engineers who triage failed jobs several times a day.
Dense and precise; data first. Compact density, because sessions are long and frequent.

## Typography
UI: system-ui stack. Mono: ui-monospace stack, for job IDs, hashes, and logs only.
Scale 1.2 from 13px: 11, 13, 16, 19, 22. Weights 400, 500, 600. Tabular figures in tables.

## Layout
Base unit 4px. Table rows 32px, controls 32px, panel padding 12px, sidebar 232px.

## Elevation & Depth
Borders only. Border subtle rgba(0, 0, 0, 0.08). No shadows except dialogs.

## Shapes
Radius 4px controls, 6px panels, 8px dialogs.

## Do's and Don'ts
| Decision | Reason | Date |
|---|---|---|
| Borders only | Density matters more than lift | 2026-01-15 |
| System fonts | Native feel, fast to load | 2026-01-15 |
```

Attribution: adapted in part from interface-design (MIT, Damola Akinleye, commit 2f9be32). Modified for calm-console-design. See NOTICE.md.
