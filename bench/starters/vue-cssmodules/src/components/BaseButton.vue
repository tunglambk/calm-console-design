<script setup>
defineProps({
  variant: { type: String, default: 'secondary' }, // primary | secondary | danger
});
</script>

<template>
  <button :class="[$style.button, $style[variant]]"><slot /></button>
</template>

<style module>
.button {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: 32px;
  padding: 0 var(--space-3);
  border-radius: var(--radius);
  border: 1px solid transparent;
  font: 500 13px/1 system-ui, sans-serif;
  cursor: pointer;
}
.button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.primary {
  background: var(--accent);
  color: var(--accent-contrast);
}
.secondary {
  background: var(--surface);
  color: var(--text);
  border-color: var(--border);
}
.danger {
  background: var(--danger);
  color: #fff;
}
</style>
