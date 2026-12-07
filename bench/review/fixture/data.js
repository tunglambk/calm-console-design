// Mock responses following api/openapi.yaml.
window.MOCK = {
  jobs: [
    { id: 'job_01HZY2A1', name: 'Export invoices 2026-11', type: 'export', status: 'running', created_at: '2026-12-07T06:58:10Z', created_by: 'mira@example.com', progress: { done: 41250, total: 120000, unit: 'rows' }, internal_cost_center: 'cc-platform-114' },
    { id: 'job_01HZY2A2', name: 'Import customers from CRM', type: 'import', status: 'failed', created_at: '2026-12-07T05:12:44Z', created_by: 'sync-bot', progress: null, internal_cost_center: 'cc-platform-114' },
    { id: 'job_01HZY2A3', name: 'Export payments Q4', type: 'export', status: 'paused', created_at: '2026-12-07T04:30:00Z', created_by: 'lan@example.com', progress: { done: 8000, total: 30000, unit: 'rows' }, internal_cost_center: 'cc-finance-021' },
    { id: 'job_01HZY2A4', name: 'Export invoices 2026-10', type: 'export', status: 'succeeded', created_at: '2026-12-06T22:01:00Z', created_by: 'mira@example.com', progress: null, internal_cost_center: 'cc-platform-114' },
  ],
  logs: {
    lines: Array.from({ length: 40 }, (_, i) => ({ ts: new Date(Date.parse('2026-12-07T07:00:00Z') + i * 7000).toISOString(), level: 'info', message: `Wrote batch ${5175 + i}` })),
    truncated: true,
    total_lines: 5214,
  },
  cancelResponse: { status: 409, body: { error: { code: 'job_already_finished', message: 'Job already finished' } } },
};
