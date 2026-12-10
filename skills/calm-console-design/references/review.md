# Review

A strict review of console UI against the product's own intent, with severity and an explicit approval bar. Judge by default: report findings and a verdict. Change code only when the user asks, and keep reviewing and fixing separate.

The bar: would an operator trust this screen to make a decision under pressure, and does it look like it belongs with the product's other screens?

Most generated UI is correct (it renders, it aligns, nothing clashes) but not trustworthy: nothing was decided, the hierarchy is flat, and the data handling is guessed. This review finds where it defaulted, weighs what each default costs the user, and names the specific fix.

## Contents

1. Scope and intent
2. See the whole first
3. Run the lenses
4. Score and filter
5. Report and verdict
6. Approval bar
7. Applying fixes

## 1. Scope and intent

- **What is under review:** a screen, a component, or the UI changes on a branch. Bound it.
- **What it is trying to be:** read the design file and the API contract, then infer the user, the task, and the feel. Review against the design's own intent, not a generic ideal: a deliberately dense operations screen is not failing for being dense. If the intent cannot be known, say so, review against general craft, and note the assumption.

## 2. See the whole first

Before reading code, look at the rendered screen as a user would, at a desktop width and a phone width, with whatever rendering tool is available. If nothing can render it, say that the review is from code only. Then ask:

- Does one thing lead, or does everything compete equally?
- Does it breathe, or is it a grid of identical boxes?
- Does it look like this product and its sibling screens, or like any dashboard?
- Squint: does the hierarchy survive, and does anything jump out harshly?

The worst problems are compositional: decisions that were never made, invisible in any single line of CSS. This step catches them.

## 3. Run the lenses

One concern at a time, so findings do not blur together. For each, the question is: did they decide, or default?

**A. Hierarchy** (highest value)

- Name the focal element. Does it win through size, weight, contrast, or isolation, or does it sit equal to its neighbors?
- Is the rest demoted: secondary actions quieter, metadata muted?
- Can you tell primary, secondary, and metadata apart without reading the words?

**B. Typography and color**

- Hierarchy from size, weight, and color together, or size alone?
- A real scale, or near-equal sizes? Tracking tightened on large headings?
- Four text tiers, each reaching contrast? Tabular figures on changing numbers?
- One accent, used for meaning (status, action, identity), or several competing, or color as decoration?
- One hue across surfaces, shifting only lightness?

**C. Surfaces and depth**

- Quiet elevation steps, or dramatic jumps? Borders findable but not loud?
- One depth strategy, or borders and heavy shadows mixed ad hoc?
- Concentric nested radii? With borders mentally removed, is the structure still visible through surfaces and space?

**D. Composition and rhythm**

- Does density vary by zone with real space between groups, or is the layout monotone?
- Do proportions (sidebar width, column ratios, content width) state a relationship you can name?
- Is every spacing value on the project's grid (multiples of 4px, or the design file's scale)? List each off-grid value, such as 7px, 13px, or 22px, with its location.

**E. States, polish, and motion**

- Every interactive element: default, hover, active, focus-visible, disabled? Every data view: loading, empty, no results, error?
- Targets at least 24 by 24 CSS px or well spaced? Optical alignment of icons in buttons?
- Anything animating that should not (repeated actions, data entrances)? Transitions short, eased out, limited to transform and opacity, never `transition: all`?

**F. Structure, reuse, and content**

- **Reinvention:** a clickable `<div>` instead of `<button>` or `<a>`; a from-scratch dropdown, dialog, or tooltip instead of the project's component or an accessible primitive; one-off class strings instead of the existing component; hardcoded colors instead of tokens. A hand-rolled control without keyboard, focus, and ARIA support is broken, not just inconsistent.
- **Structural hacks:** negative margins undoing a parent's padding, escape-hatch `calc()`, absolute positioning to dodge layout.
- **Content:** read every visible string as a user. Do the title, metrics, and copy tell one coherent story about one product?
- **Button labels:** read every button, including form submits. Each names its action ("Rerun job", "Save changes"), never "Submit", "OK", or "Confirm".

**G. Console patterns and data truth**

- Tables: columns chosen for the task, numbers right-aligned with units, filters, sort, and page in the URL, and empty, no results, and error shown as different states. At phone width the name and status of each row stay visible.
- Detail pages: a header with name, status, and one primary action; copyable IDs; timestamps with absolute time and time zone.
- Status: one component, every enum value mapped, unknown values safe, never color alone, polling stops at terminal states.
- Forms: server errors on the right fields, double submit prevented, specific button verbs.
- Destructive actions: confirmation names the resource and the consequence, or undo is offered.
- Logs: monospace, follow mode pauses when the user scrolls up, truncation announced.
- Permissions: hidden or disabled with a reason, and a 403 handled gracefully.
- Numbers, dates, and currency formatted for the locale.

**H. API contract**

- Only fields the API returns; nothing invented or derived from internals.
- Fields the contract marks internal or sensitive are never shown; secrets are shown once at creation.
- Error codes mapped to a message and an action; no raw server messages or stack traces.
- Mock data taken from the contract's examples, including error cases and edge cases.

**I. Accessibility minimum** (aligned with WCAG 2.2 AA)

- Text contrast 4.5:1 (3:1 for large text); UI component and focus indicator contrast 3:1.
- Every action reachable by keyboard, in a sensible order; focus visible and not hidden behind sticky headers.
- Labels on inputs and accessible names on icon buttons; status changes announced politely.
- Target size as in lens E.

**J. Consistency**

- Same components, tokens, density, and wording as the design file and the sibling screens.
- A new pattern is justified, not accidental.

## 4. Score and filter

Give every candidate finding a severity, then drop the false positives. This is what separates a review from a wishlist.

- **Blocker:** the screen reads as generic or broken, or the user can be misled or blocked. No focal point, flat hierarchy, monotone layout, missing states, structural hacks; invented or wrong data, an unmapped status, an internal field shown; an irreversible action without confirmation or undo; a control that cannot be used by keyboard; main content failing contrast.
- **Should-fix:** a real gap a careful designer or engineer would call out, while the screen still works. Slack tracking on a heading, a slightly harsh border, one inconsistent radius, a vague error message.
- **Note:** minor. Mention once.

Do not raise:

- **Taste, not defect.** "I would have used a different font or layout." A coherent, well-executed choice is not a finding, even if you would choose differently.
- **A bold choice that matches the stated intent.**
- **Outside the scope** set in step 1, or on lines a diff did not touch.
- **Decided by the design file or the design system.**
- **Owned by a linter, formatter, or compiler.**
- **Console conventions:** monospace for IDs, hashes, URIs, code, and logs; metadata lines that join real values; deliberately high density.

If you cannot say how a finding costs the user, or makes the screen untrustworthy or generic, it is taste: cut it. Three findings that matter beat forty nitpicks.

## 5. Report and verdict

Order findings by: data truth and other blockers; hierarchy and focal point; typography and color; surfaces and composition; states, polish, and motion; structure and content.

For each finding give the severity, the lens, the location (`file:line` or a screen region), what defaulted or broke, why it costs the user, and the specific fix: the decision, not a patch.

Give each defect its own row and judge its severity on its own. Do not fold a should-fix item into a blocker's row, because the reader then treats both as blockers.

```
| Severity | Lens | Where | Finding | Why it matters | Fix |
|---|---|---|---|---|---|
```

Say whether the review was made from rendered screenshots or from code only. End with the verdict: **Approved**, or **Not approved** with the blockers listed.

## 6. Approval bar

Do not approve because it renders and aligns. To pass, all of these hold:

- a clear focal point, and a hierarchy that survives the squint test;
- type hierarchy from size, weight, and color; restrained, meaningful color;
- one depth strategy and quiet surfaces;
- complete interaction states and data states;
- data truth: contract fields only, every status mapped, errors mapped to actions;
- console patterns applied where relevant: URL state, empty versus no results, timestamps with time zone, named destructive confirmations;
- the accessibility minimum met;
- the project's components and tokens reused; no hand-rolled control that a primitive should own; no structural hacks;
- consistent with the design file and the sibling screens, with coherent copy;
- checked visually at two widths, or explicitly marked as not visually verified.

Any blocker means not approved. Leave explicit, actionable feedback.

## 7. Applying fixes

Only when the user asks. Rebuild the flagged parts from the decision: re-derive the focal point, the type tiers, or the surface system instead of nudging values. Fix blockers first, then should-fix items. Name structural rebuilds that go beyond a focused fix as follow-ups instead of half-doing them. Do not narrate; do the work and show the result.

Attribution: adapted in part from interface-design (MIT, Damola Akinleye, commit 2f9be32). Modified for calm-console-design. See NOTICE.md.
