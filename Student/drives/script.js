
// HTML entity escaping for security
function escapeHtml(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

const searchInput = document.getElementById("driveSearch");
const categorySelect = document.getElementById("roleCategory");
const drivesList = document.getElementById("drivesList");
const heading = document.getElementById("drivesSectionHeading");

let appliedDrives = JSON.parse(
    localStorage.getItem("appliedDrives")
) || [];

let applicationStatuses = JSON.parse(
    localStorage.getItem("applicationStatuses")
) || {};

// Dynamically inject TPO created drives & Recruiter posted jobs
function injectDynamicDrives() {
    if (!drivesList) return;

    // 1. TPO Drives
    const tpoDrives = JSON.parse(localStorage.getItem("drives") || "[]");
    tpoDrives.forEach(function (d) {
        const card = document.createElement("div");
        card.className = "job-card";
        const cat = d.role.toLowerCase().includes("data") ? "Data" : (d.role.toLowerCase().includes("cloud") ? "Cloud" : "Software");
        card.setAttribute("data-cat", cat);

        const branchesHtml = (d.branches && d.branches.length ? d.branches : ["All Branches"])
            .map(b => `<span class="skill-mini-tag">${escapeHtml(b)}</span>`).join("");

        card.innerHTML = `
            <div>
                <h3>${escapeHtml(d.company)} — ${escapeHtml(d.role)}</h3>
                <p>CTC: <strong>₹${escapeHtml(d.ctc)} LPA</strong> &bull; Cutoff: ${escapeHtml(d.minCgpa || "6.0")} CGPA &bull; Deadline: ${escapeHtml(d.deadline)}</p>
                <div class="skill-tags-group">
                    ${branchesHtml}
                    <span class="skill-mini-tag" style="background-color: #ecfdf5; color: #059669; border: 1px solid #a7f3d0;">TPO Drive</span>
                </div>
            </div>
            <a href="#" class="btn-apply">Apply Now</a>
        `;
        drivesList.appendChild(card);
    });

    // 2. Recruiter Jobs
    const recruiterJobs = JSON.parse(localStorage.getItem("glaRecruiterJobs") || "[]");
    recruiterJobs.forEach(function (j) {
        const card = document.createElement("div");
        card.className = "job-card";
        const cat = j.title.toLowerCase().includes("data") ? "Data" : (j.title.toLowerCase().includes("cloud") ? "Cloud" : "Software");
        card.setAttribute("data-cat", cat);

        const skillsHtml = (j.skills && j.skills.length ? j.skills : ["Tech Skills"])
            .map(s => `<span class="skill-mini-tag">${escapeHtml(s)}</span>`).join("");

        card.innerHTML = `
            <div>
                <h3>${escapeHtml(j.company)} — ${escapeHtml(j.title)}</h3>
                <p>CTC: <strong>${escapeHtml(j.package)}</strong> &bull; Location: ${escapeHtml(j.location)} &bull; Cutoff: ${escapeHtml(j.minimumCgpa || "6.0")} CGPA</p>
                <div class="skill-tags-group">
                    ${skillsHtml}
                    <span class="skill-mini-tag" style="background-color: #f0f7ff; color: #0866ff; border: 1px solid #bfdbfe;">Recruiter Opening</span>
                </div>
            </div>
            <a href="#" class="btn-apply">Apply Now</a>
        `;
        drivesList.appendChild(card);
    });
}

// Run injection
injectDynamicDrives();

const jobCards = document.querySelectorAll(".job-card");

if (heading) {
    heading.textContent = `Available Placement Drives (${jobCards.length})`;
}

// Search and Category Filter
function filterDrives() {
    if (!searchInput || !categorySelect) {
        return;
    }

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categorySelect.value;

    jobCards.forEach(function(card) {
        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.getAttribute("data-cat");

        const matchesSearch = cardText.includes(searchText);

        const matchesCategory =
            selectedCategory === "ALL" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

if (searchInput) {
    searchInput.addEventListener("input", filterDrives);
}

if (categorySelect) {
    categorySelect.addEventListener("change", filterDrives);
}

// Restore previously applied drives and bind Apply button
jobCards.forEach(function(card) {
    const button = card.querySelector(".btn-apply");

    if (!button) {
        return;
    }

    const company = card.querySelector("h3").textContent.trim();

    if (appliedDrives.includes(company)) {
        button.textContent = "Applied ✓";
        button.classList.add("btn-applied");
        button.removeAttribute("href");
        button.style.pointerEvents = "none";
    }

    button.addEventListener("click", function(event) {
        event.preventDefault();

        if (appliedDrives.includes(company)) {
            alert("You have already applied for this drive.");
            return;
        }

        const confirmApply = confirm(
            `Are you sure you want to apply for ${company}?`
        );

        if (!confirmApply) {
            return;
        }

        // Save application
        appliedDrives.push(company);

        // Initial application status
        applicationStatuses[company] = "Applied";

        localStorage.setItem(
            "appliedDrives",
            JSON.stringify(appliedDrives)
        );

        localStorage.setItem(
            "applicationStatuses",
            JSON.stringify(applicationStatuses)
        );

        // Update button
        button.textContent = "Applied ✓";
        button.classList.add("btn-applied");
        button.removeAttribute("href");
        button.style.pointerEvents = "none";

        alert("Application submitted successfully!");
    });
});

// Logout handler
document.querySelectorAll(".logout-button").forEach(function(btn) {
    btn.addEventListener("click", function() {
        sessionStorage.removeItem("currentUser");
    });
});
