const jobs = [
  { id: 'job_1', type: 'export', status: 'running', created_at: '2026-12-07T06:00:00Z' },
  { id: 'job_2', type: 'import', status: 'failed', created_at: '2026-12-07T05:00:00Z' },
];

export function listJobs(_req, res) {
  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ data: jobs }));
}
