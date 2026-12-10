---
name: calm-console-design
description: Designs, builds, and reviews web UI for operational consoles, admin panels, dashboards, internal tools, SaaS apps, and other data-heavy web apps, covering resource tables, detail pages, forms, long-running task status, logs and events, quotas, settings, and permissions. Use when creating or changing screens or components in such an app, reviewing its UI, cleaning up UI that looks generated (AI slop), aligning screens with the project's design system and API contract, or checking accessibility and visual quality before handoff. Favors clarity, cross-screen consistency, and trustworthy status and numbers over novelty. Works with any framework or styling approach. Not for landing pages, marketing sites, brand campaigns, or terminal, CLI, or TUI output.
license: Apache-2.0. Complete terms in LICENSE.txt
metadata:
  version: "1.0.1"
  homepage: "https://github.com/tunglambk/calm-console-design"
---

# Calm Console Design

Build and review the web UI of consoles, admin panels, and internal tools so that every screen is clear, consistent with the rest of the product, and truthful about state.

## What calm means here

- Clarity, consistency across screens, and trustworthy status and numbers matter more than novelty.
- Distinct means recognizably this product, not surprising. Identity lives in tokens, density, and how data is presented, not in decoration.
- Decide, don't default. Code generation pulls toward the average dashboard. Every visible choice should have a reason you can state.
- Precedence: the user's request, then the project's design system and components, then the project's design file, then this skill.

## Scope

Use for the web UI of operational consoles, admin panels, dashboards, internal tools, SaaS apps, and other data-heavy web apps.

Not for landing pages, marketing sites, brand campaigns, terminal, CLI, or TUI output, or backend-only work. If the request is one of these, do not apply this skill.

## Pick the mode

| The request looks like | Mode | Read |
|---|---|---|
| A new screen or component, or a redesign | Build | `references/console-patterns.md` (only the sections this screen needs), `references/foundations.md`, `references/writing.md` |
| A small change to existing UI | Edit | The design file; a reference only when the change touches its topic |
| "Review", "audit", "is this ready to ship" | Review | `references/review.md` |
| "Looks AI-generated", "clean up this branch" | Deslop | `references/deslop.md` |
| The screen shows data from an API | Always | `references/api-contract.md` |
| Visible UI is about to be handed off | Verify | `references/visual-check.md`, `references/accessibility.md` |
| Design decisions to read or save | Design file | `references/design-file.md` |

Read only what the mode needs. Each reference stands on its own.

## 1. Read the project first

Before writing UI code, find out what already exists, in this order:

1. Framework, styling approach (plain CSS, CSS modules, Tailwind, CSS-in-JS), and component library.
2. Design tokens and theme: CSS variables, Tailwind config, theme objects.
3. The design file: `DESIGN.md` at the root or in `docs/`, other design-system docs, or `.interface-design/system.md`. If one exists, its decisions are made; apply them.
4. The API contract and fixtures for the data on this screen: OpenAPI, GraphQL schema, generated types, mocks.
5. The i18n setup: message files and locale-aware formatting helpers.
6. One existing screen of the same type. It is the consistency anchor: match its structure and components unless asked to change them.

Follow the project's conventions over this skill. Do not introduce a new library, styling approach, or token system without asking.

## 2. Intent

Answer these in a few lines before designing. Be specific; "users" is not an answer.

- **Who, in what situation?** An on-call engineer looking for the failed deployment at night is not a finance admin approving invoices on Monday morning.
- **What must they accomplish?** Name the verb: find, compare, triage, approve, configure, recover. The verb decides what leads and what hides.
- **How often, over how much data?** Ten rows once a month and ten thousand rows all day call for different densities.
- **What should it feel like?** Words that constrain choices: dense like a trading desk, calm like a reading app, precise like an instrument. "Clean and modern" constrains nothing.

Use the domain's vocabulary for names and copy. If the request is too vague to answer these, ask one short question, or state your assumption and continue.

## 3. Plan before code (new screens and components only)

For a new screen, a new reusable component, or a redesign, write a compact plan first:

```
Intent:   who, the verb, how often, the feel
Focal:    the one element this screen is for, and how it wins (size, weight, contrast, space)
Data:     fields from the contract; states (loading, empty, no results, error, partial)
Layout:   ASCII wireframe of the main regions, and alignment
Tokens:   existing tokens to use; a new token only if one is missing, and why
Type:     scale steps for title, section, body, meta
Density:  row height, control height, base spacing, in px
Depth:    the project's depth strategy (borders, shadows, or surface shifts)
```

Then run the default check: which parts of this plan would you produce for any console, without thinking about this product and this user? Revise those parts, say in one or two lines what you changed and why, then write code.

If there is no design system and no design file, and the direction is unclear, propose a direction first: the domain's vocabulary, three obvious defaults you reject and what replaces each, and the resulting direction. Ask whether it fits before building.

Small edits skip the plan. Follow the design file and the surrounding code.

## 4. Rules that always apply

**Use what exists.** Native HTML first (`<button>`, `<a>`, `<input>`, `<select>`, `<dialog>`). Then the project's component or an accessible primitive for stateful widgets (menu, combobox, popover, tabs, date picker). Hand-roll a control only as a last resort, and then own its keyboard, focus, and ARIA behavior. Never put `onClick` on a `<div>` to imitate something the platform provides.

**Tokens, not literals.** Use the project's semantic tokens; no raw hex or rgb values and no one-off spacing where a token exists. When a styled element repeats, extract a component or variant on the second real use.

**One focal point.** Name the element the screen is for and make it win; demote everything else. Build hierarchy from size, weight, and color together, never size alone.

**Density is a number.** Choose row height, control height, and spacing values, then hold them everywhere.

**One depth strategy.** Borders, subtle shadows, or surface shifts. Do not mix them.

**Data truth.** Show only data the API returns, or values computed from it for display (durations, percentages, relative times). Never invent a field, and never compute a value from fields the contract does not mean for display. Map every enum value and render unknown values safely. Map error codes to a message and an action.

**Every data view has its states.** Loading, empty (nothing exists yet), no results (filters exclude everything), and error, plus partial failure where it can happen. Each one says what happened and what to do next.

**View state lives in the URL.** Filters, sort, page, search, and the selected tab survive reload, back, and a shared link.

**Status is never color alone.** One status component for the whole product, always with a text label.

**Destructive actions name the resource and the consequence.** Prefer undo where the API allows it.

**Copy.** Buttons are specific verbs. An action keeps its name through the flow ("Publish" leads to "Published"). Errors say what happened and how to fix it.

**Monospace is for machine values** such as IDs, hashes, URIs, code, and logs, not for decoration.

**Motion answers actions.** No entrance animation on data, short transitions, and `prefers-reduced-motion` respected.

**Watch the cascade.** Selectors and utility classes can silently cancel each other. Check that the styles you wrote are the styles that apply.

## 5. Console patterns

Read the matching section of `references/console-patterns.md` when the screen has any of these:

- a resource list or table, or a detail page;
- a status that changes over time, or a long-running task;
- a create or edit form;
- a destructive or irreversible action;
- logs or an event timeline;
- actions that depend on permissions;
- dates, numbers, money, or text that must be localized;
- a settings page, an overview or dashboard, or a quota;
- navigation, toasts and inline feedback, or loading states.

## 6. Verify before handoff

1. Run the project's build, type check, linter, and tests if they exist.
2. Check visually at a desktop width and a phone width: open `references/visual-check.md` and try its options in order, look at the images, fix what is wrong, and check again. Layout bugs such as a sidebar that eats a phone screen or a clipped table column only show up here. Write "Not visually verified" in the handoff only after every option there has failed; say what you tried and list what to look at.
3. Check the accessibility minimum in `references/accessibility.md`: contrast, keyboard, focus, labels, target size.
4. Squint test: blur your eyes at the result. The hierarchy should survive and nothing should jump out harshly.
5. Consistency: same components, tokens, density, and wording as the sibling screens and the design file.
6. Remove one accessory: cut one decoration, border, or label that does not earn its place.

## 7. Handoff

Keep it short and concrete: what was built, the decisions that matter (focal point, density, any new token or component), what was verified and how, and open questions. Do not narrate the process or announce modes.

When the work produced decisions that later screens should follow, offer once to save them to the design file (`references/design-file.md`).

## 8. Generic tells to catch in your own output

Defaults hide in the parts that feel like infrastructure: type, navigation, data display, token names. Before handoff, look for:

- No focal point; everything the same size and weight.
- A grid of identical cards (the KPI card kit: big number, small label, delta, gradient), whatever the data.
- One accent smeared everywhere, or several competing; color used as decoration.
- Borders doing the work of spacing; mixed depth strategies; harsh solid borders.
- A tracked all-caps eyebrow above every heading; `→` appended to buttons; numbered markers on content that is not a sequence.
- Hand-rolled controls; raw color and spacing literals; the same long class string repeated.
- Missing states; status shown as a colored dot; "Something went wrong" when the cause is known.

The full list, with fixes, is in `references/deslop.md`.

Attribution: adapted in part from interface-design (MIT, Damola Akinleye, commit 2f9be32) and frontend-design (Apache-2.0, Anthropic, anthropics/skills commit c82f95b). Modified for calm-console-design. See NOTICE.md.
