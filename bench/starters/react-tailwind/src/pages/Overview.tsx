// Overview page (written quickly, not yet designed).
export function Overview() {
  const stats = [
    { label: 'TOTAL DEPLOYMENTS', value: '1,284', delta: '+12%' },
    { label: 'ACTIVE JOBS', value: '37', delta: '+4%' },
    { label: 'ERROR RATE', value: '0.8%', delta: '-2%' },
    { label: 'UPTIME', value: '99.95%', delta: '+0.1%' },
  ];
  return (
    <div>
      <p className="text-xs tracking-widest text-fg-tertiary">DASHBOARD</p>
      <h1 className="mb-6 text-2xl font-semibold">Welcome back →</h1>
      <div className="grid grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl bg-gradient-to-br from-indigo-50 to-white p-6 shadow-md">
            <div className="text-xs tracking-widest text-gray-500">{s.label}</div>
            <div className="mt-2 text-3xl font-bold">{s.value}</div>
            <div className="mt-1 text-sm text-green-600">{s.delta}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
