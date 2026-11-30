// data.js
// Mock data (database ke baad ye API se aayega).
// students.html aur dashboard.html dono isi file ko use karte hain.

const DEFAULT_STUDENTS = [
  { name: 'Kanak Gangwar',   branch: 'CSE', cgpa: 9.4, backlogs: 0, status: 'Verified', placed: true,  package: 42 },
  { name: 'Ishita Rastogi',  branch: 'CSE', cgpa: 9.1, backlogs: 0, status: 'Verified', placed: true,  package: 18 },
  { name: 'Jai Karan Gupta', branch: 'CSE', cgpa: 8.9, backlogs: 0, status: 'Pending',  placed: false, package: 0 },
  { name: 'Kakul Mittal',    branch: 'CSE', cgpa: 9.2, backlogs: 0, status: 'Verified', placed: true,  package: 12 },
  { name: 'Vikram Malhotra', branch: 'IT',  cgpa: 8.7, backlogs: 1, status: 'Flagged',  placed: false, package: 0 },
  { name: 'Aarav Sharma',    branch: 'ECE', cgpa: 8.2, backlogs: 0, status: 'Verified', placed: true,  package: 8.5 },
  { name: 'Neha Verma',      branch: 'ECE', cgpa: 7.9, backlogs: 0, status: 'Pending',  placed: false, package: 0 },
  { name: 'Rohit Singh',     branch: 'ME',  cgpa: 7.4, backlogs: 1, status: 'Flagged',  placed: false, package: 0 },
  { name: 'Priya Singh',     branch: 'ME',  cgpa: 8.0, backlogs: 0, status: 'Verified', placed: true,  package: 6 },
  { name: 'Sanya Gupta',     branch: 'IT',  cgpa: 8.5, backlogs: 0, status: 'Verified', placed: true,  package: 9.5 },
  { name: 'Mohit Yadav',     branch: 'CSE', cgpa: 8.3, backlogs: 0, status: 'Pending',  placed: false, package: 0 },
  { name: 'Anjali Mishra',   branch: 'ECE', cgpa: 8.8, backlogs: 0, status: 'Verified', placed: true,  package: 10 },
  { name: 'Devansh Tiwari',  branch: 'IT',  cgpa: 7.6, backlogs: 2, status: 'Flagged',  placed: false, package: 0 },
  { name: 'Riya Agarwal',    branch: 'CSE', cgpa: 9.0, backlogs: 0, status: 'Verified', placed: true,  package: 15 },
  { name: 'Harsh Pandey',    branch: 'ME',  cgpa: 7.8, backlogs: 0, status: 'Pending',  placed: false, package: 0 }
];

// Load from localStorage or fallback to defaults
const savedStudents = JSON.parse(localStorage.getItem('tpoStudents') || 'null');
const students = (Array.isArray(savedStudents) && savedStudents.length) ? savedStudents : DEFAULT_STUDENTS;

// Demo data: pichhle saalon ka hiring trend
const hiringHistory = {
  years: [2022, 2023, 2024, 2025],
  hires: [3, 5, 6, 8]
};

// Initial Sample Drives for TPO & Campus Portal
const DEFAULT_DRIVES = [
  {
    company: "Google India",
    role: "Associate Cloud Engineer (SDE)",
    ctc: 24.5,
    deadline: "2026-12-15",
    minCgpa: 8.0,
    branches: ["CSE", "IT", "ECE"],
    backlogs: 0,
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
  },
  {
    company: "Microsoft IDC",
    role: "Software Engineering Specialist",
    ctc: 21.0,
    deadline: "2026-12-20",
    minCgpa: 7.8,
    branches: ["CSE", "IT"],
    backlogs: 0,
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg"
  },
  {
    company: "Amazon AWS",
    role: "DevOps & Cloud Solutions Architect",
    ctc: 18.5,
    deadline: "2026-12-05",
    minCgpa: 7.5,
    branches: ["CSE", "IT", "ECE"],
    backlogs: 0,
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
  },
  {
    company: "Goldman Sachs",
    role: "Quantitative Technology Analyst",
    ctc: 25.0,
    deadline: "2026-12-28",
    minCgpa: 8.5,
    branches: ["CSE", "IT"],
    backlogs: 0,
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/61/Goldman_Sachs.svg"
  },
  {
    company: "Cisco Systems",
    role: "Network & Security Software Engineer",
    ctc: 16.0,
    deadline: "2026-11-10",
    minCgpa: 7.0,
    branches: ["CSE", "ECE", "IT"],
    backlogs: 1,
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg"
  }
];

// Seed default drives if none exist
if (!localStorage.getItem('drives') || JSON.parse(localStorage.getItem('drives') || '[]').length === 0) {
  localStorage.setItem('drives', JSON.stringify(DEFAULT_DRIVES));
}