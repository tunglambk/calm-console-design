export function createInvoice(_req, res) {
  const total = 19.99 * 3;
  res.writeHead(201, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ id: 'inv_1', total }));
}
