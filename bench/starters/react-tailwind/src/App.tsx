import { useEffect, useState, type ReactNode } from 'react';
import { Layout } from './components/Layout';
import { Overview } from './pages/Overview';
import { Deployments } from './pages/Deployments';

// Minimal router: one entry per page. Add pages here.
const routes: Record<string, { title: string; render: () => ReactNode }> = {
  '/': { title: 'Overview', render: () => <Overview /> },
  '/deployments': { title: 'Deployments', render: () => <Deployments /> },
};

export function navigate(to: string) {
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const route = routes[path] ?? routes['/'];
  useEffect(() => {
    document.title = `${route.title} | Ops Console`;
  }, [route]);
  return <Layout currentPath={path}>{route.render()}</Layout>;
}
