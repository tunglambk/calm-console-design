# Writing in console UI

Words in an interface exist to make it easier to understand and use. Treat them as design: as deliberate and as minimal as spacing and color.

## Contents

1. Principles
2. Names and verbs
3. Status labels
4. Errors
5. Empty and no-results states
6. Confirmations
7. Numbers, units, and time
8. Help text and tooltips
9. Before and after

## 1. Principles

- Before writing anything, ask what the screen needs to say and how it can best help the person get through the task. Each element does exactly one job.
- Write from the user's side. Name things by what users understand, not by how the system is built: a user manages notifications, not webhook configuration. When the users are engineers who configure webhooks, "webhook" is their language. Use the words the product's users actually use.
- Describe what something is or does in plain terms; do not sell it. Specific and legible beats clever.
- Sentence case, plain verbs, active voice, no filler. Match the tone to the product and its audience.

## 2. Names and verbs

- A button says exactly what happens: "Save changes", "Create deployment", "Revoke key". Not "Submit", "OK", or "Confirm".
- An action keeps its name through the whole flow. The "Publish invoice" button opens a "Publish invoice?" dialog and ends in an "Invoice published" toast.
- One name per concept across the product. If the navigation says "Deployments", the list, the detail page, breadcrumbs, and empty states do not say "Releases".
- No `→` appended to buttons or links, and no decorative labels above content that the heading already names.

## 3. Status labels

- Short and consistent in form: Queued, Running, Succeeded, Failed, Canceled.
- The same label everywhere the status appears: tables, detail headers, notifications, filters.
- An unknown value from the API shows as the raw value made readable ("Paused"), never as an empty badge.

## 4. Errors

- Say what happened and how to fix it, in the interface's voice. Errors do not apologize and are never vague.
- "Something went wrong" is acceptable only when the cause is truly unknown. Then add what the user can do: retry, or contact support with the request ID, which is shown and copyable.
- Field errors sit at the field and state what is valid: "Use 3 to 63 lowercase letters, numbers, or hyphens."
- Conflicts name the conflict: "An endpoint with this URL already exists."
- Permission errors name the role or permission needed, when the product may reveal it: "You need the Billing admin role to change payment methods."

## 5. Empty and no-results states

- Empty (nothing exists yet) is an invitation to act: "No API keys yet. Create a key to call the API from your services." with a "Create API key" button.
- No results (filters exclude everything) says so and offers the way out: "No jobs match these filters." with "Clear filters".
- Never reuse the empty copy for no results, or either one for an error.

## 6. Confirmations

Name the resource and the consequence, and make the confirming button the verb:

```
Title:   Delete deployment api-prod-7?
Body:    Its 3 running jobs will stop. This can't be undone.
Buttons: Delete deployment | Cancel
```

Never ask "Are you sure?" without saying about what.

## 7. Numbers, units, and time

- Units are always visible, in the column header or next to the value. No bare numbers.
- Format numbers, dates, currency, and plurals with the user's locale. Never build sentences by joining strings; word order and plurals differ between languages.
- A relative time ("5 minutes ago") has the absolute time and time zone nearby or on hover.
- Round to the precision the user needs, and never round away meaning: "99.95%" and "100%" are different promises.

## 8. Help text and tooltips

- Help text explains what a field does or why it matters, in one sentence. It does not restate the label.
- Tooltips carry supplementary information only. Anything needed to complete the task is visible without hovering.

## 9. Before and after

| Before | After |
|---|---|
| Submit | Create endpoint |
| Oops! Something went wrong. | Couldn't create the endpoint: the URL must use HTTPS. |
| No data | No invoices yet. Invoices appear here after the first billing cycle. |
| Are you sure? | Revoke key "ci-deploy"? Services using it stop authenticating immediately. |
| Error 403 | You need the Billing admin role to change payment methods. |
| Remove member, then a toast "Item deleted" | Remove member, then a toast "Member removed" |
| Last updated: 1796626980 | Updated 5 minutes ago (2026-12-07 14:03 UTC+7) |

Attribution: adapted in part from frontend-design (Apache-2.0, Anthropic, anthropics/skills commit c82f95b). Modified for calm-console-design. See NOTICE.md.
