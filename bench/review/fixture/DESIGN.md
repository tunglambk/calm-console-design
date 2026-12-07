---
version: alpha
name: Ops Console
description: Operations console where platform engineers find and debug export and import jobs.
---

# Design

## Overview

Users: platform engineers on call, triaging failed jobs several times a day.
Feel: dense and precise; data first. Compact density, because sessions are long and frequent.

## Colors

Token source: `@styles.css`
Accent: `--accent` (#2f5bd3), the only accent, for primary actions, links, focus, and selection.
Semantic: success `--success`, warning `--warning`, danger `--danger`.
Text tiers: primary `--text`, secondary `--text-secondary`, tertiary `--text-tertiary` (#5b6474), disabled `--text-disabled`.
Sidebar: dark navy (#1f2430) with light text. This is the product's brand frame and is intentional.

## Typography

UI: system-ui stack. Mono: ui-monospace stack, for job IDs and log lines.
Scale 1.2 from 13px: 11, 13, 16, 19, 22. Page titles 22px/600.
Table headers: uppercase, 11px, 600, letter-spacing 0.06em. This is a deliberate system choice for dense tables.

## Layout

Base unit 4px. Table rows 28px (deliberately dense). Controls 28px. Panel padding 12px.

## Elevation & Depth

Borders only. Border `--border`. No shadows, except dialogs.

## Shapes

Radius 4px controls, 6px panels, 8px dialogs.

## Voice & Content Strategy

Dates: relative time with the absolute time and time zone on hover.
Detail header metadata: a single line of real values joined with middle dots, for example "export · mira@example.com · 41,250 of 120,000 rows".

## Do's and Don'ts

| Decision | Reason | Date |
|---|---|---|
| 28px rows | On-call engineers scan hundreds of jobs | 2026-09-01 |
| Uppercase table headers | Separates headers from dense data | 2026-09-01 |
| Dark sidebar | Brand frame shared with other internal tools | 2026-09-01 |
