<script setup>
import { computed, watchEffect } from 'vue';
import { currentPath } from './router';
import AppLayout from './components/AppLayout.vue';
import OverviewPage from './pages/OverviewPage.vue';
import DeploymentsPage from './pages/DeploymentsPage.vue';

// Register pages here.
const routes = {
  '/': { title: 'Overview', component: OverviewPage },
  '/deployments': { title: 'Deployments', component: DeploymentsPage },
};

const route = computed(() => routes[currentPath.value] ?? routes['/']);
watchEffect(() => {
  document.title = `${route.value.title} | Billing Admin`;
});
</script>

<template>
  <AppLayout :current-path="currentPath">
    <component :is="route.component" />
  </AppLayout>
</template>
