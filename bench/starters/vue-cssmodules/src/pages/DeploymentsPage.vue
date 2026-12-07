<script setup>
import { computed, onMounted, ref } from 'vue';
import { api } from '../api/client';

// Deployments list (first version: shows every field the API returns).
const rows = ref([]);
onMounted(async () => {
  rows.value = (await api.get('/deployments')).data;
});
const columns = computed(() => (rows.value[0] ? Object.keys(rows.value[0]) : []));
</script>

<template>
  <div>
    <h1>Deployments</h1>
    <table :class="$style.table">
      <thead>
        <tr>
          <th v-for="c in columns" :key="c">{{ c }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in rows" :key="i">
          <td v-for="c in columns" :key="c">{{ String(r[c]) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style module>
.table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}
.table th,
.table td {
  padding: var(--space-2);
  border-bottom: 1px solid var(--border);
}
</style>
