import { ref } from 'vue';

// Minimal router: the current path, and navigate() to change it.
export const currentPath = ref(window.location.pathname);

window.addEventListener('popstate', () => {
  currentPath.value = window.location.pathname;
});

export function navigate(to) {
  window.history.pushState({}, '', to);
  currentPath.value = window.location.pathname;
}
