// dashboard.js
// Load order: Chart.js -> data.js -> dashboard.js

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function safeLogoUrl(url) {
  if (!url) return 'https://placehold.co/24x24?text=?';
  if (url.startsWith('data:image/') || url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return 'https://placehold.co/24x24?text=?';
}

// ===== 0. Welcome banner =====
const hour = new Date().getHours();
const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
const adminName = (currentUser && currentUser.name) ? currentUser.name.split(' ')[0] : 'TPO Admin';
const welcomeEl = document.getElementById('welcomeText');
if (welcomeEl) {
  welcomeEl.textContent = `${greeting}, ${adminName}!`;
}

// ===== 1. Stat cards =====
const placed = students.filter(s => s.placed);
const totalPackage = placed.reduce((sum, s) => sum + s.package, 0);

const pct = students.length ? Math.round((placed.length / students.length) * 100) : 0;
const highest = placed.length ? Math.max(...placed.map(s => s.package)) : 0;
const average = placed.length ? totalPackage / placed.length : 0;

document.getElementById('statPlacement').textContent = pct + '%';
document.getElementById('statHighest').textContent = '₹' + highest + ' LPA';
document.getElementById('statAverage').textContent = '₹' + average.toFixed(1) + ' LPA';

// ===== 2. Drives (saved by Create Drive page) =====

let drives = JSON.parse(localStorage.getItem('drives') || 'null');
if (!drives || !Array.isArray(drives) || drives.length === 0) {
  drives = (typeof DEFAULT_DRIVES !== 'undefined') ? DEFAULT_DRIVES : [];
  localStorage.setItem('drives', JSON.stringify(drives));
}

const now = new Date();
const today = now.getFullYear() + '-' +
  String(now.getMonth() + 1).padStart(2, '0') + '-' +
  String(now.getDate()).padStart(2, '0');

const activeDrives = drives.filter(d => d.deadline >= today);

document.getElementById('statDrives').textContent = activeDrives.length;

document.getElementById('driveList').innerHTML = drives.length
  ? drives.map((d, index) => {
      const isActive = d.deadline >= today;
      const branchesHtml = (d.branches && d.branches.length ? d.branches : ["All Branches"])
        .map(b => `<span class="skill-mini-tag">${escapeHtml(b)}</span>`).join("");

      return `
      <div class="tpo-drive-card">
        <div class="tpo-drive-details">
          <img src="${safeLogoUrl(d.logo)}" class="tpo-drive-logo" alt="${escapeHtml(d.company)} logo" />
          <div class="tpo-drive-info">
            <h3>${escapeHtml(d.company)} — ${escapeHtml(d.role)}</h3>
            <p>CTC: <strong>₹${escapeHtml(d.ctc)} LPA</strong> &bull; Cutoff: ${escapeHtml(d.minCgpa || "6.0")} CGPA &bull; Deadline: ${escapeHtml(d.deadline)}</p>
            <div class="skill-tags-group" style="margin-top: 5px;">
              ${branchesHtml}
            </div>
          </div>
        </div>
        <div class="tpo-drive-actions">
          <span class="status-badge ${isActive ? 'badge-selected' : 'badge-flagged'}">
            ${isActive ? 'Active' : 'Closed'}
          </span>
          <button type="button" class="btn-delete-drive" data-i="${index}">
            Delete
          </button>
        </div>
      </div>`;
    }).join('')
  : '<div class="job-card" style="justify-content:center;color:var(--text-muted);padding:24px;">No drives created yet. Click "+ Create New Drive" above to publish one.</div>';

// ===== 3. Charts =====
if (typeof Chart === 'undefined') {
  console.warn('Chart.js did not load (check internet / CDN link)');
} else {
  // Bar chart: department-wise placement %
  const branches = [...new Set(students.map(s => s.branch))].sort();
  const branchPct = branches.map(b => {
    const all = students.filter(s => s.branch === b);
    return Math.round((all.filter(s => s.placed).length / all.length) * 100);
  });

  new Chart(document.getElementById('deptChart'), {
    type: 'bar',
    data: {
      labels: branches,
      datasets: [{ label: 'Placed %', data: branchPct, backgroundColor: '#0866ff', borderRadius: 6 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, max: 100, ticks: { callback: v => v + '%' } } }
    }
  });

  // Line chart: hiring trend (past years = demo data, current year = real count)
  const years = [...hiringHistory.years, new Date().getFullYear()];
  const hires = [...hiringHistory.hires, placed.length];

  new Chart(document.getElementById('trendChart'), {
    type: 'line',
    data: {
      labels: years,
      datasets: [{
        label: 'Students placed',
        data: hires,
        borderColor: '#0866ff',
        backgroundColor: 'rgba(8,102,255,0.12)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
    }
  });
}

document.getElementById('driveList').addEventListener('click', e => {
  const btn = e.target.closest('.btn-delete-drive');
  if (!btn) return;
  if (!confirm('Are you sure you want to delete this drive?')) return;

  drives.splice(Number(btn.dataset.i), 1);
  localStorage.setItem('drives', JSON.stringify(drives));
  location.reload();
});

// Logout handler
document.querySelectorAll(".logout-button").forEach(btn => {
  btn.addEventListener("click", () => {
    sessionStorage.removeItem("currentUser");
  });
});