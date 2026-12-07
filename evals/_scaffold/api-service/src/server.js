import { createServer } from 'node:http';
import { listJobs } from './routes/jobs.js';
import { createInvoice } from './routes/billing.js';

const server = createServer(async (req, res) => {
  if (req.method === 'GET' && req.url.startsWith('/jobs')) return listJobs(req, res);
  if (req.method === 'POST' && req.url === '/invoices') return createInvoice(req, res);
  res.writeHead(404, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ error: { code: 'not_found' } }));
});

server.listen(process.env.PORT ?? 3000);
