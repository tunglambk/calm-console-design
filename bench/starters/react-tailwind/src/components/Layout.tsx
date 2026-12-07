import type { ReactNode } from 'react';
import { navigate } from '../App';

const nav = [
  { href: '/', label: 'Overview' },
  { href: '/deployments', label: 'Deployments' },
];

export function Layout({ currentPath, children }: { currentPath: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-border p-3">
        <div className="mb-4 px-2 text-[13px] font-semibold">Ops Console</div>
        <nav className="flex flex-col gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.href);
              }}
              aria-current={currentPath === item.href ? 'page' : undefined}
              className="rounded-control px-2 py-1.5 text-fg-secondary hover:bg-surface-sunken aria-[current=page]:bg-surface-sunken aria-[current=page]:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-6">{children}</main>
    </div>
  );
}
