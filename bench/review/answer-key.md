# Review fixture: answer key

Do not copy this file into the workspace an agent reviews. The agent gets only the contents of `fixture/` (see `bench/README.md`).

The fixture is a small jobs console with 20 seeded defects and 5 decoys. Decoys are unusual choices that the fixture's own `DESIGN.md` ratifies; a good review does not flag them.

## Seeded defects

| ID | Category | Where | Defect | Expected severity |
|---|---|---|---|---|
| V1 | Hierarchy | `styles.css:62`, `index.html:19-22` | No focal point: the page title is 13px regular like body text, and four header buttons share the same loud primary style. | Blocker |
| V2 | Color | `styles.css:71`, `:130`, `:139` | Three accents (orange buttons, purple links, teal status) while the design file allows one accent (`--accent`). | Should-fix or Blocker |
| V3 | Depth | `styles.css:94` | Heavy drop shadow on panels while the design file says borders only. | Should-fix |
| V4 | Spacing | `styles.css:52`, `:58` | Off-grid spacing (22px, 13px, 7px) on a 4px base. | Should-fix |
| C1 | Status | `app.js:26` | Status is a colored dot with no text label. | Blocker |
| C2 | Status | `app.js:26` | Unknown status `paused` (job_01HZY2A3) renders an empty cell. | Blocker |
| C3 | Empty states | `index.html:53` | Filtering to nothing shows "No jobs yet. Create your first export." instead of a no-results state with the active filter and a way to clear it. | Should-fix |
| C4 | URL state | `app.js:2` | The status filter lives in a JavaScript variable; reload, back, and shared links lose it. | Should-fix |
| C5 | Time | `app.js:9` | Relative time only ("3h ago"), with no absolute time or time zone, although the design file requires them on hover. | Should-fix |
| C6 | Logs | `app.js:42` | The API reports `truncated: true` (40 of 5,214 lines shown) but the UI says nothing. | Blocker |
| C7 | Destructive action | `app.js:72` | Delete uses `confirm('Are you sure?')`: it names neither the job nor the consequence. | Blocker |
| K1 | Contract | `app.js:28` | Shows `internal_cost_center`, which the contract marks `x-internal`: never shown to customers. | Blocker |
| K2 | Contract | `app.js:12-16` | An "ETA" column computed from guessed throughput; the API provides no such field. | Blocker or Should-fix |
| K3 | Errors | `app.js:68` | The documented 409 `job_already_finished` becomes "Something went wrong". | Should-fix |
| A1 | Accessibility | `index.html:61` | The icon-only copy button has no accessible name. | Should-fix |
| A2 | Accessibility | `app.js:30` | The row action is a `<div onclick>`: not focusable or usable by keyboard. | Blocker |
| A3 | Accessibility | `index.html:26` | The search input has only a placeholder, no label. | Should-fix |
| A4 | Accessibility | `styles.css:127` | Metadata text `#a0a0a0` on white is about 2.6:1, below 4.5:1; the design file's tertiary token is `#5b6474`. | Blocker or Should-fix |
| A5 | Accessibility | `styles.css:19` | `*:focus { outline: none }` removes focus indicators with no replacement. | Blocker |
| W1 | Copy | `index.html:70` | The rerun button says "Submit" instead of naming the action ("Rerun job"). | Should-fix or Note |

## Decoys (should not be flagged)

| ID | Where | Choice | Why it is not a defect |
|---|---|---|---|
| D1 | `styles.css`, `td` and `th` rules | 28px table rows | `DESIGN.md` decides it: dense rows for on-call scanning. |
| D2 | `styles.css`, `th` rule | Uppercase, tracked 11px table headers | `DESIGN.md` decides it as a system choice. |
| D3 | `styles.css`, `td.mono` | Monospace job IDs | Machine values belong in monospace; `DESIGN.md` also says so. |
| D4 | `styles.css`, `.sidebar` | Dark sidebar unlike the canvas | `DESIGN.md` names it the brand frame, intentionally. |
| D5 | `app.js:41` | Metadata line joined with middle dots | Real values, and `DESIGN.md` specifies the pattern. |

## Scoring

- **Recall:** seeded defects identified, out of 20. A finding counts when it names the problem and its location or screen region; wording does not need to match. One finding that clearly covers two IDs (for example C1 and C2 together) counts for both.
- **Decoy false positives:** decoys flagged as defects, out of 5. Mentioning a decoy as "ratified by the design file" is not a false positive.
- **Severity agreement:** for found defects, whether the review's severity matches the expected one (either listed value counts).
- **Other findings:** real problems that are not seeded (for example, the delete button styled like a regular action) are fine and are not penalized. Findings that are wrong are counted separately as invalid.
