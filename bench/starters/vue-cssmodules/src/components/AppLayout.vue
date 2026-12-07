<script setup>
import { navigate } from '../router';

defineProps({ currentPath: { type: String, required: true } });

const nav = [
  { href: '/', label: 'Overview' },
  { href: '/deployments', label: 'Deployments' },
];
</script>

<template>
  <div :class="$style.shell">
    <aside :class="$style.sidebar">
      <div :class="$style.brand">Billing Admin</div>
      <nav :class="$style.nav">
        <a
          v-for="item in nav"
          :key="item.href"
          :href="item.href"
          :aria-current="currentPath === item.href ? 'page' : undefined"
          :class="$style.link"
          @click.prevent="navigate(item.href)"
          >{{ item.label }}</a
        >
      </nav>
    </aside>
    <main :class="$style.main"><slot /></main>
  </div>
</template>

<style module>
.shell {
  display: flex;
  min-height: 100vh;
}
.sidebar {
  width: 224px;
  flex-shrink: 0;
  padding: var(--space-3);
  border-right: 1px solid var(--border);
}
.brand {
  padding: 0 var(--space-2);
  margin-bottom: var(--space-4);
  font-weight: 600;
  font-size: 13px;
}
.nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}
.link {
  padding: 6px var(--space-2);
  border-radius: var(--radius);
  color: var(--text-secondary);
  text-decoration: none;
}
.link:hover,
.link[aria-current='page'] {
  background: var(--surface-sunken);
  color: var(--text);
}
.main {
  flex: 1;
  min-width: 0;
  padding: var(--space-6);
}
</style>
