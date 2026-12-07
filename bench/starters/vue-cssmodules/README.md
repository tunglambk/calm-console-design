# Starter: Vue 3 + JavaScript + CSS modules

A small billing admin app used as a starting point for evaluations. It is not a template to copy into real projects.

Conventions an agent should discover and follow:

- Tokens live in `src/styles/tokens.css` as CSS variables (`--surface`, `--text-secondary`, `--space-3`, `--radius`, ...). Components style themselves with `<style module>` and those variables.
- `src/components/BaseButton.vue` is the button component, with `primary`, `secondary`, and `danger` variants.
- Pages are registered in `src/App.vue`; navigation uses `src/router.js`. Data comes from `src/api/client.js`, which serves JSON fixtures from `public/mock/<scenario>/`; pick a scenario with `?scenario=<name>` in the page URL.

Run: `npm install`, then `npm run dev`.
