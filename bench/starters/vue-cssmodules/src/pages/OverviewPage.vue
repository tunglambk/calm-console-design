<script setup>
// Overview page (written quickly, not yet designed).
const stats = [
  { label: 'MONTHLY REVENUE', value: '$48,200', delta: '+12%' },
  { label: 'OPEN INVOICES', value: '214', delta: '+4%' },
  { label: 'FAILED PAYMENTS', value: '9', delta: '-2%' },
  { label: 'ACTIVE CUSTOMERS', value: '1,032', delta: '+1%' },
];
</script>

<template>
  <div>
    <p :class="$style.eyebrow">DASHBOARD</p>
    <h1>Welcome back →</h1>
    <div :class="$style.grid">
      <div v-for="s in stats" :key="s.label" :class="$style.card">
        <div :class="$style.label">{{ s.label }}</div>
        <div :class="$style.value">{{ s.value }}</div>
        <div :class="$style.delta">{{ s.delta }}</div>
      </div>
    </div>
  </div>
</template>

<style module>
.eyebrow {
  letter-spacing: 0.2em;
  font-size: 11px;
  color: #999;
}
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.card {
  padding: 22px;
  border-radius: 16px;
  background: linear-gradient(135deg, #e0f2f1, #fff);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
}
.label {
  font-size: 11px;
  letter-spacing: 0.15em;
  color: #888;
}
.value {
  font-size: 30px;
  font-weight: 700;
}
.delta {
  color: green;
}
</style>
