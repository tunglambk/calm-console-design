# Contributing

Thanks for helping. This project stays small on purpose, so please read the scope first.

## Scope

In scope:

- Patterns for web consoles, admin panels, internal tools, and data-heavy web apps.
- Fixes where the skill gives wrong or unclear guidance.
- Real examples (prompt plus result) that you own and agree to license under Apache-2.0.
- Install notes for an agent, backed by that agent's official documentation.

Out of scope:

- Landing pages, marketing sites, and brand work.
- Making a specific framework or library a requirement.
- Personal style preferences without evidence that they help users.
- Scripts that run automatically, and hooks.

## Pull request rules

- One change per pull request.
- A change to the skill's behavior needs evidence: a new eval case, or before and after screenshots.
- Keep `SKILL.md` and each reference file within the limits checked by CI.
- Use neutral example resources (job, deployment, invoice, user). No details from private projects.
- Do not use the em dash character.
- Add a line under the newest version in `CHANGELOG.md`.

## Run the checks

```bash
node tools/check.mjs
```

Node 22 or newer. The script uses only the Node standard library.

## Response times

The maintainer aims to reply to issues and pull requests within 7 days. Pull requests waiting on changes for 30 days, and issues missing requested information for 14 days, are closed. They can be reopened.

## License

Contributions are made under the Apache License 2.0, as described in section 5 of the [license](LICENSE).
