// Mock API client. Requests are served from JSON files under public/mock/.
//
//   GET  /deployments        -> /mock/<scenario>/deployments.json
//   GET  /jobs/job_1/logs    -> /mock/<scenario>/jobs/job_1/logs.json
//   POST /webhook-endpoints  -> /mock/<scenario>/POST/webhook-endpoints.json
//
// <scenario> comes from the page URL (?scenario=empty) and defaults to "default".
// A missing scenario file falls back to the default one. A fixture shaped as
// { "__status": 422, "body": {...} } is returned as an HTTP error with that status.

export class ApiError extends Error {
  constructor(status, body) {
    super(`API error ${status}`);
    this.status = status;
    this.body = body;
  }
}

const DELAY_MS = 300;

function scenario() {
  return new URLSearchParams(window.location.search).get('scenario') ?? 'default';
}

async function load(method, path) {
  const clean = path.replace(/^\//, '').split('?')[0];
  const file = method === 'GET' ? clean : `${method}/${clean}`;
  await new Promise((r) => setTimeout(r, DELAY_MS));
  let res = await fetch(`/mock/${scenario()}/${file}.json`);
  if (!res.ok && scenario() !== 'default') res = await fetch(`/mock/default/${file}.json`);
  if (!res.ok) throw new ApiError(404, { error: { code: 'not_found', message: 'Not found' } });
  const data = await res.json();
  if (data && typeof data === 'object' && data.__status) throw new ApiError(data.__status, data.body);
  return data;
}

export const api = {
  get: (path) => load('GET', path),
  post: (path, _body) => load('POST', path),
  patch: (path, _body) => load('PATCH', path),
  delete: (path) => load('DELETE', path),
};
