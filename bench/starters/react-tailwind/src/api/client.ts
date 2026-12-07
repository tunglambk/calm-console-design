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
  constructor(
    public status: number,
    public body: unknown,
  ) {
    super(`API error ${status}`);
  }
}

const DELAY_MS = 300;

function scenario(): string {
  return new URLSearchParams(window.location.search).get('scenario') ?? 'default';
}

async function load(method: string, path: string): Promise<unknown> {
  const clean = path.replace(/^\//, '').split('?')[0];
  const file = method === 'GET' ? clean : `${method}/${clean}`;
  await new Promise((r) => setTimeout(r, DELAY_MS));
  let res = await fetch(`/mock/${scenario()}/${file}.json`);
  if (!res.ok && scenario() !== 'default') res = await fetch(`/mock/default/${file}.json`);
  if (!res.ok) throw new ApiError(404, { error: { code: 'not_found', message: 'Not found' } });
  const data = (await res.json()) as { __status?: number; body?: unknown };
  if (data && typeof data === 'object' && '__status' in data && data.__status) {
    throw new ApiError(data.__status, data.body);
  }
  return data;
}

export const api = {
  get: <T,>(path: string) => load('GET', path) as Promise<T>,
  post: <T,>(path: string, _body: unknown) => load('POST', path) as Promise<T>,
  patch: <T,>(path: string, _body: unknown) => load('PATCH', path) as Promise<T>,
  delete: <T,>(path: string) => load('DELETE', path) as Promise<T>,
};
