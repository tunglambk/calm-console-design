# Starter: React + TypeScript + Tailwind

A small console app used as a starting point for evaluations. It is not a template to copy into real projects.

Conventions an agent should discover and follow:

- Tokens live in `src/styles/tokens.css` and are exposed as Tailwind theme colors in `src/styles/index.css` (`bg-surface`, `text-fg-secondary`, `border-border`, `rounded-control`, ...).
- `src/components/Button.tsx` is the button component, with `primary`, `secondary`, and `danger` variants.
- Pages are registered in `src/App.tsx`. Data comes from `src/api/client.ts`, which serves JSON fixtures from `public/mock/<scenario>/`; pick a scenario with `?scenario=<name>` in the page URL.

Run: `npm install`, then `npm run dev`.
