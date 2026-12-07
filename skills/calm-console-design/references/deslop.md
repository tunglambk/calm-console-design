# Deslop

A fast, surgical, behavior-preserving pass that removes the signs that make a console UI look generated, and the places where it guessed. It is not a full review with an approval bar. It has one job: make the UI stop looking generated.

Slop is compositional. It is rarely one wrong value; it is the sum of every number the same size, every card identical, one accent everywhere, and structure drawn with borders instead of space. So look at the rendered result first, then fix the lines.

## Contents

1. Pass 1: squint
2. Pass 2: scan the diff
3. Calibration
4. What is not slop
5. Guardrails
6. Output

## 1. Pass 1: squint

Look at the rendered UI at a desktop width, blur your eyes, or step back. If nothing can render it, read the layout structure instead and say so. Ranked by how much each gives away:

1. **No focal point.** Nothing leads. Find the one thing the user came for and make it dominate through size, weight, contrast, or isolation; demote the rest.
2. **Flat hierarchy.** Primary, secondary, and metadata look alike. Build tiers from weight and a four-step text color ramp, not size alone.
3. **Monotone layout.** Same card size, gap, and density edge to edge. Vary density by zone, group by proximity, and shape each card by its content and role.
4. **Timid or smeared color.** A palette spread evenly across many tints, or one accent applied to everything. Keep one accent around 10%, structural neutrals for the rest, and color for status and action.
5. **Borders doing the work of space.** Replace dividers with spacing and surface steps; keep lines where separation needs one.
6. **The KPI card kit.** Identical cards with a big number, a small label, a delta, and a gradient, whatever the data. Show the numbers the task needs, at the tier they deserve. A table, a meter, or a single sentence may serve better.

If the screen survives the squint (one thing leads, tiers are legible, it breathes unevenly, color is restrained), the worst slop is gone. Then scan.

## 2. Pass 2: scan the diff

Stay inside the lines the branch changed.

**Tokens and color.** Raw palette names or inline hex in components become role tokens. Competing accents become one. Decorative gradients and tints are removed, or made to mean status or action. Different hues per surface become one hue with lightness steps.

**Typography.** Size-only hierarchy gains weight and color. Near-equal sizes snap to scale steps. Slack tracking on large headings is tightened. Changing numbers get tabular figures. A tracked all-caps eyebrow above headings is removed. A single word accented inside a heading is evened out. Decorative labels above content are removed.

**Surfaces and depth.** Harsh solid borders become low-opacity borders, or follow the depth strategy. Dramatic elevation jumps shrink to a few percent of lightness. A differently colored sidebar returns to the canvas with a subtle border, unless the design system decides otherwise. Mixed depth strategies become one. Nested elements with the same radius become concentric.

**States and motion.** Missing hover, focus-visible, active, and disabled states are added; they are the fastest sign of unfinished UI. `transition: all` names its properties. `ease-in` on entrances becomes an ease-out, and durations return to 100 to 250ms (large surfaces up to about 300ms); movement on screen keeps ease-in-out. Animation on repeated actions is removed. Fade, slide, or staggered entrances on data are removed. Hit areas under 24 by 24 CSS px are extended. A wholly missing loading, empty, or error state is build work, not cleanup: note it for a review instead of inventing it here.

**Spacing and structure.** Off-grid values snap to the grid. Unmotivated asymmetric padding becomes symmetric. Negative margins, escape-hatch `calc()`, and absolute positioning that dodge the layout are replaced by the clean layout that does not need them.

**Reinvention.** A clickable `<div>` becomes a `<button>` or `<a>`. A from-scratch dropdown, dialog, or tooltip without keyboard, focus, or ARIA support becomes the project's component or an accessible primitive. A one-off class string that duplicates an existing component becomes that component. The same long class string on many elements becomes a component or variant. Hardcoded literals become tokens. An inaccessible hand-rolled control is a bug as well as slop: flag it even if it looks fine.

**Console tells.**

- A status shown as a colored dot alone becomes the status component with a text label.
- One generic empty state used for empty, no results, and error becomes three distinct states (if two are missing entirely, note it for a review).
- "Something went wrong" when the cause is known becomes the specific message and action.
- A relative time with no absolute time gains the absolute time and time zone.
- A field the API does not return is removed and flagged.
- `→` appended to buttons and links is removed.
- Middle-dot strings that join decoration rather than real metadata are removed; real metadata that users need to identify becomes labeled values.
- Numbered markers on content that is not a sequence are removed.

## 3. Calibration

Generated UI currently clusters around a few looks that appear whatever the subject:

1. a warm cream background with a high-contrast serif display face and a terracotta or clay accent;
2. a near-black background with a single bright acid-green or vermilion accent;
3. a broadsheet layout with hairline rules, zero radius, and dense newspaper columns;
4. the SaaS card kit: content chopped into identical rounded cards, one radius everywhere, the same soft gray shadow under each, and gradient washes as decoration;
5. template chrome: a tracked all-caps eyebrow above every heading, labels built from an uppercase word, a spaced dash, and a fragment, a tinted near-black standing in for the system's text color, and an arrow appended to every link and button.

Each is legitimate for some briefs. Where the brief or the design system pins a direction, follow it exactly. Where it leaves a choice free, do not spend that freedom on one of these defaults.

## 4. What is not slop

The point is to remove the generic, not to flatten every choice into a default. A cleanup that strips intent is worse than the slop. Leave these alone:

- A bold or unusual choice that is clearly motivated. Flag it only if it contradicts the stated intent.
- An intentional deviation with a reason: a one-off radius, a heavier border on the focal element, asymmetric padding the content demands.
- Monospace for IDs, hashes, URIs, code, and logs.
- Metadata lines that join real values, such as "us-east-1, 3 replicas, created 2 hours ago".
- Uppercase table headers when the design system specifies them.
- Deliberately high density.
- Anything outside the diff, unless the user asks.
- Anything a linter or formatter owns.
- Anything the design file or design system already decided.

When unsure whether something is a tell or a decision, treat it as a decision and note it.

## 5. Guardrails

- Behavior stays the same unless you are fixing a clear visual bug.
- Minimal, focused edits. If a fix turns into a rebuild, flag it for a review instead of doing it here.
- Fix toward the local conventions (Tailwind or CSS variables, naming, file structure). Slop is partly inconsistency with what is already there.

## 6. Output

A markdown table grouped by category, with Before and After columns, one row per fix, citing the file and property when it is not obvious. Put the compositional fixes from pass 1 first. Omit categories where nothing changed. Close with one or two sentences; if pass 1 found something too structural for a surgical fix, say so and recommend a review.

Attribution: adapted in part from interface-design (MIT, Damola Akinleye, commit 2f9be32) and frontend-design (Apache-2.0, Anthropic, anthropics/skills commit c82f95b). Modified for calm-console-design. See NOTICE.md.
