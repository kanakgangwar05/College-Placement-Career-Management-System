// create_drive.js - TPO Drive Creation Logic

const form = document.getElementById('driveForm');
const logoInput = document.getElementById('companyLogo');
const logoPreview = document.querySelector('.logo-preview');
const defaultLogo = logoPreview ? logoPreview.src : '';
let logoData = '';

// Set minimum date to today and default deadline to +30 days
const deadlineInput = document.getElementById('deadline');
if (deadlineInput) {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  deadlineInput.min = todayStr;

  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 30);
  deadlineInput.value = defaultDate.toISOString().split('T')[0];
}

// Logo file handling & preview
if (logoInput && logoPreview) {
  logoInput.addEventListener('change', () => {
    const file = logoInput.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, SVG, etc.).');
      logoInput.value = '';
      return;
    }
    if (file.size > 200 * 1024) {
      alert('Logo file size must be less than 200 KB.');
      logoInput.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      logoData = reader.result;
      logoPreview.src = logoData;
    };
    reader.readAsDataURL(file);
  });
}

// Form submission & validation
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();

    const drive = {
      company: form.companyName.value.trim(),
      role: form.jobRole.value.trim(),
      ctc: Number(form.ctc.value),
      deadline: form.deadline.value,
      minCgpa: Number(form.minCgpa.value),
      branches: [...form.branches.selectedOptions].map(o => o.value),
      backlogs: Number(form.backlogs.value),
      logo: logoData
    };

    if (!drive.company || !drive.role) return alert('Please enter both Company Name and Job Role.');
    if (drive.ctc <= 0) return alert('Salary package (CTC) must be greater than 0.');
    if (!drive.deadline) return alert('Please select a registration deadline.');
    if (drive.minCgpa < 0 || drive.minCgpa > 10) return alert('CGPA cutoff must be between 0 and 10.');
    if (drive.branches.length === 0) return alert('Please select at least one eligible branch.');

    const todayStr = new Date().toISOString().split('T')[0];
    if (drive.deadline < todayStr) return alert('Registration deadline must be today or a future date.');

    // Save to localStorage
    const drives = JSON.parse(localStorage.getItem('drives') || '[]');
    drives.push(drive);
    localStorage.setItem('drives', JSON.stringify(drives));

    alert(`Campus placement drive for "${drive.company}" published successfully!`);
    window.location.href = 'dashboard.html';
  });
}

// Logout handler
document.querySelectorAll(".logout-button").forEach(btn => {
  btn.addEventListener("click", () => {
    sessionStorage.removeItem("currentUser");
  });
});