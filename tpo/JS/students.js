// students.js
// Note: `students` array data.js se aata hai, isliye data.js pehle load hona chahiye.

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ===== Page elements =====
const tbody = document.querySelector('.student-table tbody');
const searchInput = document.querySelector('.search-box input');
const [branchSelect, sortSelect] = document.querySelectorAll('.filter-select');
const info = document.querySelector('.pagination-info');
const paginationControls = document.querySelector('.pagination-controls');

const PAGE_SIZE = 10;
let currentPage = 1;

const badgeClass = {
  Verified: 'badge-selected',
  Pending: 'badge-in-review',
  Flagged: 'badge-flagged'
};

// Dropdown me jo branch missing ho (jaise IT), wo apne aap add ho jaayegi
[...new Set(students.map(s => s.branch))].sort().forEach(b => {
  if (![...branchSelect.options].some(o => o.value === b)) {
    branchSelect.add(new Option(b, b));
  }
});

// ===== Table render with 10 records per page =====
function render() {
  const totalEl = document.getElementById('statTotalStudents');
  const verifiedEl = document.getElementById('statVerifiedStudents');
  const pendingEl = document.getElementById('statPendingStudents');
  const flaggedEl = document.getElementById('statFlaggedStudents');

  if (totalEl) totalEl.textContent = students.length;
  if (verifiedEl) verifiedEl.textContent = students.filter(s => s.status === 'Verified').length;
  if (pendingEl) pendingEl.textContent = students.filter(s => s.status === 'Pending').length;
  if (flaggedEl) flaggedEl.textContent = students.filter(s => s.status === 'Flagged').length;

  const q = searchInput.value.trim().toLowerCase();
  const branch = branchSelect.value;
  const sort = sortSelect.value;

  // Search + branch filter
  const list = students.filter(s =>
    s.name.toLowerCase().includes(q) && (!branch || s.branch === branch)
  );

  // Sort (HTML me "asc" ka matlab High to Low hai)
  if (sort === 'asc')  list.sort((a, b) => b.cgpa - a.cgpa);
  if (sort === 'desc') list.sort((a, b) => a.cgpa - b.cgpa);

  // Pagination calculation
  const totalItems = list.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE) || 1;
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageItems = list.slice(startIndex, startIndex + PAGE_SIZE);

  tbody.innerHTML = pageItems.length
    ? pageItems.map(s => {
        const i = students.indexOf(s);
        return `
        <tr>
          <td>
            <div class="student-cell">
              <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(s.name)}&background=0866ff&color=fff"
                   alt="${escapeHtml(s.name)}" class="avatar" />
              <span>${escapeHtml(s.name)}</span>
            </div>
          </td>
          <td>${escapeHtml(s.branch)}</td>
          <td>${s.cgpa.toFixed(2)}</td>
          <td>${s.backlogs}</td>
          <td><span class="status-badge ${badgeClass[s.status] || 'badge-in-review'}">${escapeHtml(s.status)}</span></td>
          <td>
            <div class="action-cell">
              <button type="button" class="icon-btn verify-btn" title="Verify Details" data-i="${i}">
                <i class="fa-solid fa-circle-check"></i>
              </button>
              <button type="button" class="icon-btn flag-btn" title="Flag Discrepancy" data-i="${i}">
                <i class="fa-solid fa-flag"></i>
              </button>
            </div>
          </td>
        </tr>`;
      }).join('')
    : '<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--text-muted)">No students found matching your filters</td></tr>';

  // Pagination text
  if (info) {
    if (totalItems === 0) {
      info.textContent = 'Showing 0 of 0 students';
    } else {
      const from = startIndex + 1;
      const to = Math.min(startIndex + PAGE_SIZE, totalItems);
      info.textContent = `Showing ${from}–${to} of ${totalItems} students`;
    }
  }

  // Render pagination buttons
  if (paginationControls) {
    let paginationHtml = `<button type="button" class="page-btn prev-btn" ${currentPage === 1 ? 'disabled' : ''} title="Previous Page"><i class="fa-solid fa-chevron-left"></i></button>`;
    for (let p = 1; p <= totalPages; p++) {
      paginationHtml += `<button type="button" class="page-btn page-num-btn ${p === currentPage ? 'active' : ''}" data-page="${p}">${p}</button>`;
    }
    paginationHtml += `<button type="button" class="page-btn next-btn" ${currentPage === totalPages ? 'disabled' : ''} title="Next Page"><i class="fa-solid fa-chevron-right"></i></button>`;
    paginationControls.innerHTML = paginationHtml;
  }
}

// ===== Events =====
searchInput.addEventListener('input', () => {
  currentPage = 1;
  render();
});

branchSelect.addEventListener('change', () => {
  currentPage = 1;
  render();
});

sortSelect.addEventListener('change', () => {
  render();
});

// Pagination button click delegation
if (paginationControls) {
  paginationControls.addEventListener('click', e => {
    const pageNumBtn = e.target.closest('.page-num-btn');
    if (pageNumBtn) {
      currentPage = Number(pageNumBtn.dataset.page);
      render();
      return;
    }
    const prevBtn = e.target.closest('.prev-btn');
    if (prevBtn && !prevBtn.disabled && currentPage > 1) {
      currentPage--;
      render();
      return;
    }
    const nextBtn = e.target.closest('.next-btn');
    if (nextBtn && !nextBtn.disabled) {
      currentPage++;
      render();
      return;
    }
  });
}

// Verify / Flag buttons (persist to localStorage)
tbody.addEventListener('click', e => {
  const btn = e.target.closest('button[data-i]');
  if (!btn) return;
  const index = Number(btn.dataset.i);
  if (index >= 0 && index < students.length) {
    students[index].status = btn.classList.contains('verify-btn') ? 'Verified' : 'Flagged';
    localStorage.setItem('tpoStudents', JSON.stringify(students));
    render();
  }
});

// Logout handler
document.querySelectorAll(".logout-button").forEach(btn => {
  btn.addEventListener("click", () => {
    sessionStorage.removeItem("currentUser");
  });
});

// Pehli baar table dikhao
render();
