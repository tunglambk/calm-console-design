import { useEffect, useState } from 'react';
import { api } from '../api/client';

type Deployment = Record<string, unknown>;

// Deployments list (first version: shows every field the API returns).
export function Deployments() {
  const [rows, setRows] = useState<Deployment[]>([]);
  useEffect(() => {
    api.get<{ data: Deployment[] }>('/deployments').then((r) => setRows(r.data));
  }, []);
  const columns = rows[0] ? Object.keys(rows[0]) : [];
  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Deployments</h1>
      <table className="w-full text-left">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} className="border-b border-border p-2">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {columns.map((c) => (
                <td key={c} className="border-b border-border p-2">
                  {String(r[c])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
