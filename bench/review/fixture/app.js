const jobs = window.MOCK.jobs;
let statusFilter = '';
let selected = jobs[0];

const statusDot = { queued: 'queued', running: 'running', succeeded: 'succeeded', failed: 'failed', canceled: 'queued' };

function timeAgo(iso) {
  const hours = Math.round((Date.parse('2026-12-07T08:00:00Z') - Date.parse(iso)) / 3600000);
  return `${hours}h ago`;
}

function eta(job) {
  if (!job.progress) return '';
  const remaining = job.progress.total - job.progress.done;
  return `~${Math.ceil(remaining / 8000)} min`;
}

function render() {
  const rows = document.getElementById('rows');
  const visible = jobs.filter((j) => !statusFilter || j.status === statusFilter);
  rows.innerHTML = visible
    .map(
      (j) => `<tr>
        <td class="mono">${j.id}</td>
        <td><a href="#" data-id="${j.id}">${j.name}</a></td>
        <td>${statusDot[j.status] ? `<span class="dot ${statusDot[j.status]}"></span>` : ''}</td>
        <td class="meta">${timeAgo(j.created_at)}</td>
        <td class="meta">${j.internal_cost_center}</td>
        <td class="meta">${eta(j)}</td>
        <td><div class="row-menu" onclick="openMenu('${j.id}')">⋯</div></td>
      </tr>`,
    )
    .join('');
  document.getElementById('empty').hidden = visible.length > 0;
  renderDetail();
}

function renderDetail() {
  document.getElementById('detail-name').textContent = selected.name;
  const progress = selected.progress ? `${selected.progress.done.toLocaleString('en-US')} of ${selected.progress.total.toLocaleString('en-US')} ${selected.progress.unit}` : '';
  document.getElementById('detail-meta').textContent = [selected.type, selected.created_by, progress].filter(Boolean).join(' · ');
  document.getElementById('logs').textContent = window.MOCK.logs.lines.map((l) => `${l.ts} ${l.message}`).join('\n');
}

function openMenu(id) {
  selected = jobs.find((j) => j.id === id);
  renderDetail();
}

document.getElementById('status-filter').addEventListener('change', (e) => {
  statusFilter = e.target.value;
  render();
});

document.getElementById('rows').addEventListener('click', (e) => {
  const id = e.target.dataset.id;
  if (id) {
    e.preventDefault();
    selected = jobs.find((j) => j.id === id);
    renderDetail();
  }
});

document.getElementById('copy-id').addEventListener('click', () => navigator.clipboard.writeText(selected.id));

document.getElementById('cancel-job').addEventListener('click', () => {
  const res = window.MOCK.cancelResponse;
  if (res.status !== 202) alert('Something went wrong');
});

document.getElementById('delete-job').addEventListener('click', () => {
  if (confirm('Are you sure?')) alert('Deleted');
});

document.getElementById('rerun').addEventListener('submit', (e) => {
  e.preventDefault();
});

render();
