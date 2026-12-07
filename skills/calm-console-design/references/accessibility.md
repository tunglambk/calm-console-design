# Accessibility minimum

A measurable minimum for console UI, aligned with WCAG 2.2 level AA. Meeting this list does not make a product "compliant"; it catches the failures that generated UI makes most often. Numbers in parentheses are WCAG 2.2 success criteria.

## Contents

1. Contrast and color
2. Keyboard and focus
3. Targets and pointer input
4. Names, labels, and structure
5. Errors and forms
6. Changing content
7. Zoom and reflow
8. Dialogs, menus, and tooltips
9. How to check

## 1. Contrast and color

- Text contrast at least 4.5:1, or 3:1 for large text (at least 24px, or 18.66px bold) (1.4.3). This includes secondary and tertiary text tiers, placeholders that carry meaning, and text on colored badges. Only disabled controls are exempt.
- Contrast of UI component boundaries, focus indicators, and meaningful icons at least 3:1 against adjacent colors (1.4.11).
- Color is never the only way information is conveyed: status, errors, required fields, chart series, and selection also use text, icons, or patterns (1.4.1).
- Check both light and dark themes.

## 2. Keyboard and focus

- Every action works with the keyboard alone (2.1.1), with no keyboard trap (2.1.2).
- Focus order follows the visual and logical order (2.4.3).
- Focus is always visible (2.4.7). Never remove outlines without a replacement that meets 3:1 contrast.
- Focus is not hidden behind sticky headers, footers, or panels (2.4.11). Use `scroll-padding` or `scroll-margin` for sticky regions.
- Table row actions are reachable without a mouse; a clickable row also contains a real link or button.

## 3. Targets and pointer input

- Targets are at least 24 by 24 CSS px, or small targets have enough spacing that a 24px circle centered on each does not overlap another target (2.5.8). Inline links in text are exempt.
- Anything done by dragging (reordering, resizing) also has a single-pointer alternative, such as move up and down buttons (2.5.7).

## 4. Names, labels, and structure

- Every input has a programmatic label, visible on screen (1.3.1, 3.3.2).
- Icon-only buttons have accessible names that say the action ("Copy deployment ID", not "Copy" next to five other copy buttons) (4.1.2).
- Custom controls expose the correct role, state, and value (4.1.2).
- Headings form a real outline, and headings and labels describe their content (1.3.1, 2.4.6).
- Each page has a descriptive title that matches its heading (2.4.2), and the page language is set (3.1.1).
- Tables use real table markup with header cells, so screen readers can announce columns.

## 5. Errors and forms

- Errors are identified in text and tied to their field (3.3.1), with a suggestion for fixing them when known (3.3.3).
- Actions that delete data, or have legal or financial effect, can be reversed, checked, or confirmed (3.3.4).
- Users are not asked to re-enter information they already gave in the same process; prefill or let them select it (3.3.7).
- Sign-in does not require solving a puzzle or memorizing; allow paste and password managers (3.3.8).

## 6. Changing content

- Status messages that appear without moving focus (toasts, "Saved", a task finishing, search result counts) are announced through a live region, politely, once per change (4.1.3).
- Content that updates automatically, starts by itself, and runs alongside other content (live logs, auto-refreshing tables, tickers) can be paused or stopped (2.2.2).
- Session timeouts warn the user and allow extending the session (2.2.1).

## 7. Zoom and reflow

- Text resizes to 200% without loss of content or function (1.4.4).
- At a viewport width of 320 CSS px, content reflows without horizontal scrolling (1.4.10). Data tables, logs, and code are exempt, since they need two-dimensional layout; they may scroll horizontally inside their own container.
- Increased letter, word, and line spacing does not break the layout (1.4.12).

## 8. Dialogs, menus, and tooltips

- Dialogs move focus inside when opened, keep it there while open, close with Escape, and return focus to the trigger when closed.
- Menus and comboboxes follow the expected keyboard pattern (arrow keys, Enter, Escape). The project's component or an accessible primitive usually provides this.
- Content shown on hover or focus can be dismissed without moving the pointer, can itself be hovered, and stays until dismissed (1.4.13). Required information is never available only in a tooltip.

## 9. How to check

Without extra tools:

1. Walk the whole flow with the keyboard only: Tab, Shift+Tab, Enter, Space, Escape, arrow keys. Note anything unreachable, invisible when focused, or trapped.
2. Compute contrast from the token values for every text tier and status color, in both themes.
3. Zoom the browser to 200%, and check at 320px width.
4. Read the accessible names of icon buttons in the markup.

With tools the project already has: run its accessibility linter, axe-based tests, or the browser's built-in audit (such as Lighthouse). Do not add a new testing dependency without asking.

Report what was checked and how. If a check was not possible, say so.
