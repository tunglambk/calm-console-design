# UI bound to the API contract

The interface shows what the API actually provides, handles what the API actually returns (including errors), and respects the contract's rules about what users may see. Read whenever a screen displays or edits data from an API.

## Contents

1. Find the contract
2. Display only what the API returns
3. Types to display
4. Errors
5. Mock data from the contract
6. Boundary rules
7. Write operations
8. When the contract is not enough
9. Checklist

## 1. Find the contract

Look for, in this order:

- An OpenAPI or Swagger document, a GraphQL schema, protobuf or gRPC definitions, or JSON Schema.
- Types generated from the API, a typed API client, or tRPC routers.
- API documentation in the repository.
- Existing fixtures and mocks: mock-server handlers, JSON fixture files, request collections, test data.

If there is no contract, ask for one. If you must proceed, derive the shape from real responses or existing calling code and state the assumption in the handoff.

## 2. Display only what the API returns

- Show only fields the API returns. Do not invent fields (an "owner", an "ETA", a "health score") because the screen seems to need them.
- Do not derive values from fields that were not meant for display, such as computing a cost from internal counters.
- If the screen needs data the API does not provide, say so as an API gap and propose the addition. Do not fake it in the UI.
- Optional and nullable fields have a designed absent state: "Not set", "None", or the field is omitted. Never an empty cell that could mean "loading" or "error".

## 3. Types to display

| Contract type | Display |
|---|---|
| Enum (status, type, role) | The mapping from the design file: label, tone, icon. Every value mapped, plus a safe fallback for unknown values. |
| Timestamp (ISO 8601) | Locale-formatted; relative time with the absolute time and time zone available. |
| Duration | Human units ("2 min 14 s"), with the precision the task needs. |
| Money | Amount with the currency from the API, formatted for the locale. Respect minor units if the API uses them. |
| Bytes, counts, rates | Locale-formatted with units; byte units as decided in the design file. |
| Identifier | Opaque: show it in monospace and make it copyable. Never parse meaning out of its structure. |
| Boolean | Words that mean something in context ("Enabled", "Public"), not "true". |
| Array | A count plus the items, or the first few items and "and 12 more". |
| Pagination shape | Cursor fields get next and previous controls; offset and total fields allow numbered pages. |

## 4. Errors

Map every error the contract documents to a message and an action. Prefer the API's machine-readable error code over the HTTP status when the contract defines one.

| Case | Message and action |
|---|---|
| 400 or 422 validation | Errors attached to the matching form fields; the rest in a summary. |
| 401 | The session ended: sign in again, then return to the same place with unsaved input preserved. |
| 403 | Explain which permission or role is missing, if the product may reveal it. |
| 404 | A not-found state with a way back; for deleted resources, say so. |
| 409 conflict | Name the conflict (name taken, resource changed since loading) and offer to refresh or rename. |
| 429 | Say the limit was reached and when to retry, using `Retry-After` if present (it can be a number of seconds or an HTTP date). |
| 5xx | Say the action failed on the server, offer a retry, and show the request or trace ID if the API returns one, copyable. |
| Network failure | Say the connection failed and offer a retry; keep the user's input. |

Never show raw server messages, stack traces, or internal error names to users.

## 5. Mock data from the contract

- Build mocks and fixtures from the contract's examples, including its error examples.
- Add edge cases the screen must survive: an empty list, very long names, an unknown enum value, null optional fields, many items, a slow response, and each documented error.
- No lorem ipsum: realistic values make layout problems visible.
- If the project has a tool that generates mocks from the schema, use it rather than writing fixtures by hand.

## 6. Boundary rules

When the contract says some data must not reach users, the UI follows the same rule.

- Fields marked internal (for example with an extension such as `x-internal`, a description saying "not user-visible", or a separate admin-only schema) are never displayed, even if the response contains them.
- Secrets are write-only or shown once at creation, with a clear "copy it now, it won't be shown again" message. Never re-display or log them.
- Personal data follows the contract's masking rules (for example, the last four digits only).
- When the contract says a missing resource and a forbidden resource must look the same (404 instead of 403), the UI does not reveal the difference.

## 7. Write operations

- Send only fields the contract accepts; omit read-only fields.
- Mirror the contract's constraints (required, length, pattern, range) in client validation, with messages that say what is valid.
- Use the API's idempotency mechanism for create actions if it has one.
- Handle optimistic concurrency when the API supports it (ETag or version fields): on a 412 (ETag with `If-Match`) or a 409 (version field), explain that the resource changed and offer to reload.

## 8. When the contract is not enough

If the UI needs something the contract does not provide, propose a contract change: the field, its type, and why the screen needs it. Do not work around the gap by guessing, scraping other endpoints, or hardcoding values.

## 9. Checklist

- [ ] Every displayed field exists in the contract's response.
- [ ] No field marked internal or sensitive is displayed.
- [ ] Every enum value is mapped, and unknown values render safely.
- [ ] Every documented error code has a message and an action.
- [ ] Mocks include error responses and edge cases.
- [ ] Write requests send only accepted fields, with client validation that matches the contract.
- [ ] API gaps are reported, not faked.
