---
version: alpha
name: "[Product name]"
description: "[One line: what the product is and who uses it]"
---

# Design

<!-- Design decisions for this product's UI, kept so later screens stay consistent. Section order follows the DESIGN.md format (https://github.com/google-labs-code/design.md). Replace the bracketed values and delete sections you do not need. -->

## Overview

Users: [who, and in what situation]
Main tasks: [verbs: find, triage, approve, configure]
Feel: [words that constrain choices]
Density: [compact, regular, or comfortable], because [reason]

## Colors

Token source: `@[path/to/tokens.css]`
Accent: [token], used for [primary actions, focus, selection]
Semantic: success [token], warning [token], danger [token], info [token]
Text tiers: primary [token], secondary [token], tertiary [token], disabled [token]. All but disabled reach 4.5:1.
Dark mode: [notes]

## Typography

Families: UI [family]; mono [family], for IDs, hashes, URIs, code, and logs only
Scale: ratio [1.2], steps [12, 14, 17, 20, 24, 29] px
Weights: [400, 500, 600]
Numbers: tabular figures for changing and aligned numbers

## Layout

Base unit: [4px]
Table row height: [36px]. Control height: [32px]. Panel padding: [12px].
Sidebar: [240px]. Content max width: [value or none]

## Elevation & Depth

Strategy: [borders only, subtle shadows, layered shadows, or surface shifts]
Surfaces: [canvas, raised, overlay, dialog], as [tokens or values]
Borders: [subtle, standard, emphasis, focus ring], as [tokens or values]

## Shapes

Radius: [4px controls, 6px cards, 8px dialogs]

## Motion

Durations: [150ms] standard, [300ms] large surfaces. Easing: [curve]
Never animated: data entering the screen, actions repeated by keyboard

## Voice & Content Strategy

Terms: [concept]: [the one name used everywhere]
Dates: [format]. Relative times show the absolute time and time zone on [hover or inline].
Numbers: formatted for the locale. Bytes in [KB or KiB]. Currency: [rules]
Errors: say what happened and how to fix it; show the request ID for server errors
Empty: [pattern]. No results: [pattern].

## Components

### Status badge

| API value | Label | Tone | Icon | Terminal |
|---|---|---|---|---|
| [value] | [Label] | [neutral, info, success, warning, or danger] | [icon] | [yes or no] |
| (unknown) | readable raw value | neutral | none | no |

### Data table

[row height, alignment rules, sticky header, row actions, pagination style, URL query keys]

### Detail page header

[name, status badge, primary action, secondary actions menu, copyable ID]

### Confirmation

[when to confirm and when to offer undo; title and button pattern]

## Do's and Don'ts

| Decision | Reason | Date |
|---|---|---|
| [decision] | [why] | [YYYY-MM-DD] |
