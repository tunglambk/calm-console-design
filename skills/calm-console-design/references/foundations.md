# Foundations

Visual hierarchy, tokens, type, spacing, depth, controls, polish, and motion for console UI. Read for new screens, new components, redesigns, and reviews. Where the project's design system or design file has already decided something, that decision wins.

## Contents

1. Hierarchy and composition
2. Typography
3. Color and tokens
4. Spacing and density
5. Surfaces, borders, and depth
6. Controls and components
7. Polish
8. Motion
9. CSS conflicts
10. Avoid

## 1. Hierarchy and composition

Generated UI fails through flatness: everything the same size, weight, and spacing, so nothing leads and the eye has nowhere to land. These moves fix it.

**One focal point per screen.** Every screen has one thing the user came for: the failed job, the invoice to approve, the usage against the limit. Name it, then make it win through size, contrast, position, or the space around it. Demote the rest on purpose: secondary actions quieter, metadata muted. Promotion without demotion is not hierarchy.

**Defaults hide in what feels like infrastructure.**

- Type is not a container. Weight and size shape how the product reads before anyone reads a word.
- Navigation is part of the product: where you are, where you can go. A page floating without context is a component demo, not software.
- Data is not decoration. A number should say what it means to this user. "3 of 10 seats used" with a meter tells a story; a lone "3" in a card fills space.
- Token names are design. Names that say what a value is for (`--text-secondary`, `--surface-raised`) keep a system coherent; raw palette steps used directly in components do not.

**Intent is systemic.** If the stated feel is dense, then spacing, type size, and information architecture are all dense. Every choice of layout, color, type, spacing, and depth should trace back to the intent. "It's common" or "it works" is not a reason; it means you defaulted.

**Rhythm.** Do not space everything equally. Group related things tightly and put real space between groups; let dense control zones give way to open content. The same card size, gap, and density everywhere reads as no one deciding.

**Proportions state relationships.** A 240px sidebar beside full-width content says navigation serves content; two equal columns say they are peers. Choose widths that say something you can name.

**Restraint.** Most of the screen is structure: roughly 60% dominant neutral surface, 30% secondary tone, 10% accent. Separate things with whitespace and tonal shifts before reaching for lines and dividers.

**Structure is information.** Borders, numbering, labels, eyebrows, and dividers must encode something about the content, not decorate it. Use numbered markers only for real sequences: steps, a timeline, an ordered process.

**Spend emphasis in one place.** One element may be memorable: the focal point, or a distinctive way of presenting the product's key data. Keep everything around it quiet and disciplined.

**Consistency within a product.** The same kind of data gets the same presentation on every screen: one status badge, one way to show timestamps, one table style, one empty-state pattern. Identity comes from the product's tokens, density, and data presentation, not from making each screen look different.

## 2. Typography

**The project's fonts win.** If the project has a type setup, use it. For a new project, one family for UI plus one monospace family for machine values is enough; a system UI font stack is a legitimate choice for tools. If you use two UI families, make them clearly different.

**The scale is a ratio.** Pick sizes from a ratio instead of by feel: about 1.2 for dense consoles, about 1.25 for most product UI. From a 14px base at 1.2 the steps are 12, 14, 17, 20, 24, 29. At 1.25 they are 11, 14, 18, 22, 27, 34. Round to whole pixels. Near-equal sizes (13, 14, 15) do not read as tiers.

**Weight and color carry hierarchy.** Size alone is the weakest lever. At a single size, three tiers separate cleanly through weight and color: value 600 in primary text, label 500 in secondary, metadata 400 in tertiary. Use size, weight, and color together. If you squint and cannot tell the title from the body from a label, the hierarchy is too weak.

Worked example, a metric:

- Flat: "Revenue" and "$48,200", both 14px regular gray, in three identical boxes.
- Decided: "Revenue" at 12px, 500, secondary; "$48,200" at 28px, 600, primary, tabular figures; "+12% vs last month" at 12px, 500, success color, with the sign and words so it does not rely on color. Secondary metrics drop to a lower tier.

**Case.** Sentence case by default. No tracked all-caps eyebrow above headings. Table headers follow the design system; if it uses uppercase, keep headers short and slightly tracked.

**Numbers.** Use tabular figures (`font-variant-numeric: tabular-nums`) for anything that updates or aligns in columns: counts, prices, durations, timers.

**Large type.** Tighten letter-spacing slightly on large headings; leave body tracking alone. Body line-height around 1.5.

**Line length.** Keep prose (help text, descriptions, documentation panels) under about 80 characters per line. Tables and logs are exempt.

**Wrapping.** `text-wrap: balance` on headings and `text-wrap: pretty` on short paragraphs avoid ragged lines and orphans.

## 3. Color and tokens

**Token architecture.** Every color traces back to a small set of primitives: text, surface, border, accent, and semantic colors (success, warning, danger, info). No random hex values in components.

**Role names.** Name tokens by role (`--text-secondary`, `--surface-raised`, `--border-subtle`, `--status-danger`), or follow the project's existing naming. Components use role tokens, never raw palette steps.

**Four text tiers.** Primary (content), secondary (labels, supporting text), tertiary (metadata), and disabled. Primary, secondary, and tertiary must each reach 4.5:1 contrast against their background; only disabled text is exempt. Two tiers are too flat. A muted gray that fails contrast is a bug, not a tier.

**Color communicates.** Gray builds structure; color means status, action, or identity. In a console most of the color budget goes to status and the primary action. One accent used with intent beats several used without thought.

**Brand first.** If the product has a brand color, the accent comes from it. For a new product without one, take the palette from the domain: what would the physical version of this work look like (a ledger, a server room, a lab bench)? Choose a temperature and keep surfaces, text, and borders consistent with it.

**One hue for surfaces.** Shift lightness, not hue, between surface levels. Different hues per area fragment the screen into separate worlds.

**Dark mode.** The same hierarchy with inverted values. Shadows read poorly on dark backgrounds, so lean on borders and surface lightness. Desaturate semantic colors slightly so they do not glow. Check contrast again: dark mode often fails on secondary text.

## 4. Spacing and density

**A base unit.** 4px or 8px, multiples only. Scale by context: micro (icon gaps), component (inside buttons and cells), section (between groups), major (between regions). Off-grid values such as 13px or 22px signal that nothing was decided.

**Density is decided in pixels.** Table row height (for example 32, 40, or 48px), control height, cell padding, and section spacing are numbers, recorded in the design file and repeated everywhere. Panel padding of 12 to 16px reads as a workbench; 24px reads as a brochure. Choose for the task and how often it is done.

**Symmetric padding.** Equal padding on all sides unless the content demands otherwise, and then for a stated reason.

## 5. Surfaces, borders, and depth

You should barely notice the structure working.

**Elevation is a numbered scale.** Canvas, then raised surfaces (cards, panels), then overlays (dropdowns, popovers), then dialogs. Each step changes lightness by only a few percent; in dark mode, for example, canvas, then +7%, +9%, +12%. Light mode stays light and adds a subtle shadow instead. One step alone is barely visible; stacked, the hierarchy emerges.

- Sidebar: by default the same background as the canvas with a subtle border. A differently colored sidebar splits the screen into two worlds. The design system may decide otherwise.
- Dropdowns and popovers sit one level above their parent surface, or they blend in.
- Inputs are often slightly darker than their surroundings, since they receive content. Follow the design system.

**Borders.** Findable when you look for them, invisible when you do not. Low-opacity borders (around `rgba(255,255,255,0.06)` to `0.12` on dark, slightly stronger on light) define an edge without shouting; solid mid-gray borders look harsh. Keep a small set: subtle separator, standard, emphasis, focus ring. Match strength to the importance of the boundary.

**Choose one depth strategy and commit.** Borders only (clean, technical, suits dense tools); subtle shadows (softer); layered shadows (more dimensional); or surface color shifts without shadows. Record it in the design file. If the strategy uses shadows, a layered transparent shadow adapts to any background. On light: `0 0 0 1px rgba(0,0,0,.06), 0 1px 2px -1px rgba(0,0,0,.06), 0 2px 4px rgba(0,0,0,.04)`. On dark, collapse it to a single ring: `0 0 0 1px rgba(255,255,255,.08)`.

**Radius is a scale.** Small for inputs and buttons, medium for cards, large for dialogs. Nested rounded elements are concentric: outer radius equals inner radius plus padding. The same radius on parent and child looks off. Do not put large radii on small elements.

**Squint test.** Blur your eyes at the screen. You should still see what sits above what and where sections divide, while nothing jumps out harshly.

## 6. Controls and components

**Native, then primitive, then hand-rolled.**

1. Native HTML where it works: `<button>`, `<a>`, `<input>`, `<select>`, `<textarea>`, `<dialog>`, `<details>`. A native `<select>` is accessible and fine in a console; do not replace it only to restyle it.
2. The project's component, or an accessible headless primitive, for stateful widgets that native HTML does not cover well: combobox, menu, popover, tooltip, tabs, date picker, command palette. Use what the framework's ecosystem already trusts, then style it to the system.
3. Hand-roll only when nothing fits. Then you owe the full behavior: keyboard (arrow keys, Enter, Escape), focus management and focus return, ARIA roles and states, click outside to close, and scroll lock for overlays. A styled control missing these is broken, however good it looks.

**Styling: system, component, token, utility.**

1. If the project has a design system or component library, use its components and variants before writing a one-off.
2. When a styled element repeats, extract a component or variant on the second real use, not the first.
3. Bind to semantic tokens, not literals. With Tailwind, for example `bg-card text-muted-foreground` where the project defines such semantic colors, not `bg-white text-gray-500`.
4. Inline utilities are for genuine one-offs. The same long class string on many elements is a missing component.

**Control tokens.** Give inputs, selects, and checkboxes their own background, border, and focus tokens instead of reusing surface tokens, so controls can be tuned on their own.

**States are not optional.** Every interactive element has default, hover, active, focus-visible, and disabled. Every data view has loading, empty, no results, and error. Missing states are the fastest sign of unfinished work.

## 7. Polish

- **Target size.** At least 24 by 24 CSS px, or enough space around smaller targets (WCAG 2.2 AA, success criterion 2.5.8). Primary controls on touch screens should be larger, as the design system specifies. Extend small visible controls with padding or a pseudo-element; never let two hit areas overlap.
- **Optical alignment.** When geometric centering looks off, adjust: icon-side padding slightly smaller than text-side padding; nudge directional icons toward their direction.
- **Tabular figures** for changing numbers (see Typography).
- **Image and avatar edges.** A 1px inset outline in pure black or white at about 10% opacity, not a tinted near-black, which reads as dirt.
- **Font smoothing.** `-webkit-font-smoothing: antialiased` on the root is common in product UI on macOS. Follow the project if it already decides.

## 8. Motion

Motion should be felt, not watched, and never in the way.

- **Should it animate at all?** Actions repeated many times a day (keyboard shortcuts, the command palette, row selection, switching table tabs) get no animation. Occasional surfaces (dialogs, drawers, toasts) get a short transition. Data does not animate in: no fade or slide entrance for rows, cards, or sections, and no staggered reveals.
- **Duration.** Most transitions take 100 to 250ms; large surfaces such as drawers up to about 300ms.
- **Easing.** A strong ease-out for things entering or responding, for example `cubic-bezier(0.23, 1, 0.32, 1)`; ease-in-out for things moving on screen. Avoid `ease-in` for entrances: it delays the first frames, the moment the user is watching.
- **Press feedback.** A subtle `transform: scale(0.97)` on `:active` is enough; never below 0.95.
- **Start from something.** Enter from `scale(0.95)` with `opacity: 0`, never from `scale(0)`. Popovers grow from their trigger (`transform-origin` at the trigger); dialogs stay centered.
- **Cheap properties.** Animate only `transform` and `opacity`; width, height, margin, and padding trigger layout and drop frames. Never `transition: all`; name the properties.
- **Reduced motion.** Under `prefers-reduced-motion: reduce`, keep opacity and color changes and drop movement.

## 9. CSS conflicts

Styles that cancel each other cause "the spacing is wrong and I can't see why". Check that what you wrote is what applies.

- **Plain CSS.** A section-level selector (`.section`) and a component selector (`.cta`) can fight over padding and margin; the winner depends on specificity and source order, not intent. Keep specificity flat, prefer one class per element, and consider `@layer` to order base, components, and utilities explicitly.
- **Utility CSS such as Tailwind.** Two conflicting utilities on one element (`p-4 p-6`) resolve by stylesheet order, not by their order in the class attribute. Use the project's class-merging helper if it has one, and keep variant logic in one place.
- **CSS modules.** Composition and global overrides can bring the same fights back; keep overrides local to the module.
- **CSS-in-JS.** Style objects merged in different orders give different results; merge in one predictable order.
- **Spacing between sections** is the most frequent victim. Decide whether the parent's `gap` or the child's margin owns the space, never both.

## 10. Avoid

- Borders that are the first thing you see; dramatic jumps between surface levels; heavy drop shadows.
- Flat hierarchy; monotone layout; inconsistent spacing.
- Mixed depth strategies; different hues for different surfaces; several accent colors.
- Large radius on small elements; thick decorative borders; gradients and color used as decoration.
- Missing interaction or data states.
- Structural hacks: negative margins undoing a parent's padding, escape-hatch `calc()`, absolute positioning to dodge the layout flow.

Attribution: adapted in part from interface-design (MIT, Damola Akinleye, commit 2f9be32) and frontend-design (Apache-2.0, Anthropic, anthropics/skills commit c82f95b). Modified for calm-console-design. See NOTICE.md.
