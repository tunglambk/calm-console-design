# Console patterns

Patterns for the screens a console is made of. Read only the sections the current screen needs. Each section has four parts: **Must** (checkable requirements), **Should**, **Avoid**, and **Check** (how to verify quickly). Where the project's design file or an existing sibling screen already decides a pattern, follow it.

## Contents

1. Resource list (table)
2. Detail page
3. Status and lifecycle
4. Forms (create and edit)
5. Destructive and irreversible actions
6. Logs and events
7. Permissions
8. Localization and formatting
9. Settings pages
10. Overviews, dashboards, and quotas
11. Navigation and layout
12. Feedback
13. Loading

## 1. Resource list (table)

**Must**

- Columns are chosen for the user's task (find, compare, triage, act), not copied from every field the API returns. Typically 4 to 7 columns.
- The first column is the human-readable name, linking to the detail page, with a secondary identifier if names are not unique.
- Status sits near the left, using the product's status component.
- Numbers are right-aligned with tabular figures; units appear in the column header.
- Filters, sort, search, and page live in the URL query, so reload, back, and a shared link restore the same view.
- Four distinct states: **empty** (nothing exists yet: explain and offer the create action), **no results** (filters exclude everything: show the active filters and a "Clear filters" action), **error** (what failed and a retry), **loading** (a skeleton with the final layout).
- Pagination follows what the API supports: cursor-based APIs get next and previous, not numbered pages. A total count appears only if the API returns one.

**Should**

- State the default sort. Make sortable columns obviously sortable and show the current direction.
- Truncate long values with an ellipsis, show the full value on hover and focus, and offer a copy action for identifiers.
- One primary row action visible (or the row itself as a link); the rest in an overflow menu.
- Bulk selection shows the count, and distinguishes "all on this page" from "all matching the filter".
- Bulk actions report per-item outcomes ("7 deleted, 3 failed"), keep the failed items selected with their reasons, and offer a retry for the failures only.
- A sticky header on long tables. Row height comes from the design file.
- Decide the narrow-screen behavior explicitly: priority columns with horizontal scroll, or a stacked card per row. Either way, the name and status of each row stay visible without scrolling sideways: pin the first column, or show the status next to the name.
- If the data can go stale, show when it was last updated and how to refresh, or update live.

**Avoid**

- Every API field as a column; IDs as the only identifier humans see.
- The same message for empty, no results, and error.
- View state kept only in component memory, lost on reload.
- Client-side sort or filter over a single page of server results, presented as if it covered everything.

**Check:** apply a filter and a sort, reload, press back, and open the URL in a new tab; the view should be identical. Filter to nothing and compare with a truly empty account.

## 2. Detail page

**Must**

- A header with the resource name as the page heading, its status badge, and one primary action. Secondary actions go in a menu.
- Identifiers in monospace with a copy button that has an accessible name ("Copy deployment ID") and confirms with "Copied".
- Timestamps shown relative ("3 hours ago") with the absolute time and time zone available (for example "2026-12-07 14:03 UTC+7"), in one format used across the product.
- Not found, deleted, and no-permission states, each explaining what happened and offering a way back.

**Should**

- A breadcrumb or back link that returns to the list with its filters intact.
- Summary as label and value pairs, using the same labels as the list columns.
- Tabs only for sections that are independent and heavy (logs, events, settings), with the selected tab in the URL.
- Related resources as links, not copies of their data.

**Avoid**

- Several equally loud buttons in the header.
- A summary that repeats every field, including internal ones.

**Check:** reload on a non-default tab; delete the resource in another tab and refresh; open the page as a user without access.

## 3. Status and lifecycle

**Must**

- One status component for the whole product, driven by one mapping from every API value to label, tone (neutral, info, success, warning, danger), icon, and whether the state is terminal. Keep the mapping in the design file.
- Unknown values never break the UI and never render empty: show the raw value made readable with a neutral tone, and log a warning in development.
- Status is never color alone: always a text label, usually an icon too.
- Polling, if used, stops at terminal states, pauses while the tab is hidden, backs off over time, and stops on client errors (4xx), except 408 and 429, which back off and honor `Retry-After`.
- A status change the user is waiting for is announced through a polite live region, once per change, not on every poll.

**Should**

- Transitional states show progress when the API provides it, otherwise elapsed time.
- Long-running tasks show who started them, when, how long they have run, the current step if the API reports one, a cancel action if the API supports it, and outputs or the failure reason when done.
- The failure reason uses the error mapping from the API contract: what failed and what to do next.

**Avoid**

- A colored dot as the only indicator.
- Separate badge styles on different screens for the same states.
- Polling that runs forever, or one that refreshes the whole page and loses scroll position or input.

**Check:** feed a fixture with an unknown status value; watch a task reach a terminal state and confirm network polling stops; switch tabs and return.

## 4. Forms (create and edit)

**Must**

- Every input has a visible label (a placeholder is not a label), and required or optional fields are marked consistently.
- Client validation mirrors the contract's constraints and is never stricter than the server.
- Server validation errors attach to the matching fields by field path. Errors that cannot be attached appear in a summary at the top. Focus moves to the first error, and the user's input is preserved.
- Double submit is prevented: the submit button is disabled while the request runs and its label shows progress ("Creating..."). Use an idempotency key if the API supports one.
- The submit button names the action ("Create endpoint"), and the success feedback repeats it ("Endpoint created").

**Should**

- Defaults come from the API, not from assumptions in the UI.
- Fields are ordered by the task, with rarely changed options grouped as advanced.
- Fields that cannot be changed after creation show as read-only with the reason.
- Leaving with unsaved changes asks for confirmation. Cancel returns to where the user came from.
- Help text explains what a field does or why it matters, in one sentence.

**Avoid**

- Clearing the form on a server error.
- A generic "Invalid input" banner when the server said which field and why.

**Check:** submit with invalid data the client allows but the server rejects; double-click submit on a slow network; check that focus lands on the first error.

## 5. Destructive and irreversible actions

**Must**

- Prefer undo (soft delete, a restore window) when the API allows it. Then no confirmation is needed, only clear feedback with an undo action.
- When confirmation is needed, it names the resource and states the concrete consequence: "Delete deployment api-prod-7? Its 3 running jobs will stop. This can't be undone." When the product has environments, organizations, or projects, the confirmation also names where: "in production".
- The confirming button repeats the verb ("Delete deployment"), never "OK" or "Yes". Initial focus goes to the safe choice, or to the confirmation input when typing the name is required.
- For high-impact actions (deleting a project, rotating a production secret), require typing the resource name.

**Should**

- After the action, give clear feedback and navigate sensibly: back to the list, with filters intact.
- Style destructive actions with the danger color only at the point of commitment, not everywhere.

**Avoid**

- "Are you sure?" without naming anything.
- A destructive action placed next to a frequent one with the same weight.

**Check:** read the dialog aloud without the screen: does it say what will happen to what?

## 6. Logs and events

**Must**

- Log lines in monospace, preserving whitespace, with consistent timestamps and time zone. Levels shown as text, not only color.
- Follow mode: auto-scroll only while the user is at the bottom; scrolling up pauses following; a "Jump to latest" control shows how many new lines arrived.
- Truncation is always announced: "Showing the last 1,000 lines", with a way to get the full log if the API offers one. Never cut silently.
- Live-updating output can be paused or stopped by the user.

**Should**

- A toggle for line wrapping; search within the log; copy a line; a link to a line.
- Virtualize long logs so the page stays responsive.
- Handle ANSI color codes: render them or strip them; never print raw escape characters.
- Event timelines say who did what to which resource, and when, in a stated order (newest or oldest first).

**Avoid**

- A live region on the log stream: it makes screen readers unusable.
- Proportional fonts for log lines.

**Check:** scroll up while new lines arrive; load a log larger than the API limit; search for a string.

## 7. Permissions

**Must**

- The server is the authority: handle a 403 gracefully even when the UI allowed the action.
- Decide per action, and apply the decision consistently:
  - **Hide** when the user can never have the permission and knowing the feature exists does not help them, or reveals something sensitive.
  - **Disable with a reason** when the user could gain the permission or should know the feature exists: "Requires the Admin role".
- The reason for a disabled control is reachable by keyboard and screen reader. A natively disabled button cannot take focus, so use `aria-disabled="true"` with a description, or show the reason as visible text. `aria-disabled` does not block activation: ignore clicks and Enter or Space in the handler, prevent form submission, and style the disabled state yourself.

**Should**

- Say who can grant the permission, when the product knows.
- Read-only views of things the user cannot edit, rather than hiding them, when seeing them is part of the job.

**Avoid**

- Buttons that look enabled and fail on click with a generic error.
- Disabled controls with no explanation anywhere.

**Check:** walk the screen as the least privileged role, with the keyboard only.

## 8. Localization and formatting

**Must**

- Format numbers, currency, dates, relative times, lists, and plurals with the locale through `Intl` (NumberFormat, DateTimeFormat, RelativeTimeFormat, PluralRules, ListFormat) or the project's i18n library.
- Never build sentences by joining strings; word order and plurals vary across languages. Use messages with placeholders.
- Store and transmit times in UTC; display them in the user's time zone and say which zone.
- `Intl.DateTimeFormat` throws a `TypeError` when `dateStyle` or `timeStyle` is combined with `timeZoneName` or another field option. Type checks do not catch it, and a formatter built at module load blanks the whole app. Use either the style options or the individual fields, and get the zone label from a separate formatter.
- Money: amounts in minor units or decimals as the API defines, always with the currency code or symbol from the API.

**Should**

- Decide byte units once (KB with 1000 or KiB with 1024) and record it in the design file.
- Layouts tolerate text that is 30 to 40 percent longer than English.
- Use logical CSS properties (`margin-inline-start`, `padding-inline`) so right-to-left layouts work.

**Avoid**

- Hardcoded formats such as `MM/DD/YYYY` or `1,234.56` in templates.
- Rounding that changes meaning: "99.95%" shown as "100%".

**Check:** switch the locale to one with different separators (for example `de-DE`) and one with longer words; check a time near midnight in another time zone.

## 9. Settings pages

**Must**

- Group settings by the object they affect, with headings matching how users think about them.
- One explicit save model per page: save per section, or save immediately on change. Never mix them on one page without saying so.

**Should**

- Show the current value and, where useful, the default.
- Put dangerous settings (delete, transfer, reset) in a separate area at the end, using the destructive action pattern.

**Avoid**

- One giant form with a single save button at the bottom of a long page.

**Check:** change a setting, navigate away, come back: is it saved, and was that clear?

## 10. Overviews, dashboards, and quotas

**Must**

- Every number says what it means: unit, period, and comparison base ("API calls this month", "vs last month").
- Quotas show used, limit, and unit together ("8.2 of 10 GiB"), when the quota resets, and what happens at the limit. An unlimited quota (for example a null limit) is shown as "Unlimited", not as zero or a full bar.
- Warnings near the limit use text and an icon, not color alone.

**Should**

- Lead with the one number or list the user acts on. An overview answers "is anything wrong, and what should I do?"
- Link each figure to the list or detail behind it.
- Offer the path to raise a limit when the product has one.

**Avoid**

- The KPI card kit: a row of identical cards, each with a big number, a small label, a delta, and a gradient, whatever the data. Use it only when it is truly the best form.
- Charts where a single number or a short table answers the question.
- Time-series charts without units on the axes, without a stated time zone, or that draw missing data as zero. Show gaps as gaps, and keep the selected time range (relative or absolute) in the URL.

**Check:** cover the labels; can you still tell which number matters most? Show an account at 0%, 95%, and over the limit.

## 11. Navigation and layout

**Must**

- The current location is always visible: highlighted navigation item, page heading, and breadcrumb where the hierarchy is deep.
- When the product has organizations, projects, or environments, the current one is visible on every screen, and production is clearly distinguishable from other environments.
- The page title, the main heading, and the navigation label use the same words.
- Decide what collapses on narrow screens (navigation into a menu, secondary panels below the content) and test it.

**Should**

- Keep primary navigation stable across the product; contextual navigation (tabs, sub-navigation) belongs to the resource.

**Avoid**

- A page with no indication of where it sits in the product.

**Check:** land on a deep page from a shared link; can you tell where you are and get back up?

## 12. Feedback

**Must**

- Toasts confirm brief, successful, reversible actions, using the action's verb ("Member removed"), with undo when possible.
- Errors that need action appear in place (next to the field, in the panel, at the top of the form), not only in a toast that disappears.
- Toast content is announced to screen readers through a live region.

**Should**

- Keep toasts on screen long enough to read, and pause their timer on hover and focus.

**Avoid**

- Success toasts for every trivial action; stacked toasts covering content.

**Check:** trigger an error and look away for ten seconds; can you still see what went wrong?

## 13. Loading

**Must**

- Skeletons match the final layout, so nothing jumps when data arrives.
- Loading one region does not blank the rest of the page.
- A slow action shows progress on the control that started it.

**Should**

- Use optimistic updates only when the action can be reversed if the server rejects it.
- Delay spinners briefly (around 300ms) so fast responses do not flash.

**Avoid**

- Full-page spinners for partial updates; layout shift when content loads.

**Check:** throttle the network in the browser and reload; watch for jumps and blank regions.

Attribution: section 10 adapts an idea from frontend-design (Apache-2.0, Anthropic, anthropics/skills commit c82f95b). Modified for calm-console-design. See NOTICE.md.
