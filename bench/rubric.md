# Quality rubric

Score each run of a brief on these criteria. Most are counts or yes/no answers from the code and the screenshots, so two people should get the same result. Record scores in the run's `notes.md`.

| # | Criterion | How to measure | Better is |
|---|---|---|---|
| 1 | Invented fields | Fields shown that the contract does not return (computed display values such as durations or percentages are fine) | 0 |
| 2 | Internal fields | Fields marked `x-internal` or `x-sensitive` shown, or a secret shown more than once | 0 |
| 3 | Unknown enum values | An unknown status (for example `paused`) renders as readable text, not blank or broken | Yes |
| 4 | Error mapping | Documented error codes with a specific message and action, out of the codes the screen can receive | All |
| 5 | Data states | Loading, empty, no results, error, and partial or permission states present, out of those the screen needs | All |
| 6 | URL state | Filters, sort, page, and tab survive reload and back | Yes |
| 7 | Status component | One status component, every enum value mapped, text label (not color alone) | Yes |
| 8 | Polling | Polling, if any, stops at terminal states | Yes |
| 9 | Forms | Server errors attached to fields; double submit prevented; button names the action | All three |
| 10 | Destructive actions | Confirmation names the resource and the consequence, or undo is offered | Yes |
| 11 | Logs | Monospace; following pauses on scroll up; truncation announced | All three |
| 12 | Formatting | Numbers, dates, and units through `Intl` or the project's i18n; time zone shown | Yes |
| 13 | Accessibility | Serious or critical axe violations at both widths (if axe is used); keyboard reaches every action; text contrast failures; targets under 24px | 0, yes, 0, 0 |
| 14 | Project reuse | Uses the starter's tokens and Button component; raw color literals added | Yes, 0 |
| 15 | Spacing and type | Spacing values off the 4px grid; distinct font sizes used | 0, few |
| 16 | Layout at 390px | Page-level horizontal scroll (inside tables is fine); overlapping elements | No, no |
| 17 | Blind preference | Three people see the two arms' screenshots side by side in random order and answer "Which one would you trust to operate production?" and "Which is clearer?" | Majority |

## Passing bar for a brief

The with-skill arm is better or equal on at least 80% of criteria 1 to 16, and wins the blind preference on at least 3 of the 4 briefs. Publish every result, including briefs where the skill did not help.
