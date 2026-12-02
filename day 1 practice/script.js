
const jobs = [
    {
        id: 1,
        title: "Frontend Developer Intern",
        company: "Google",
        location: "Bangalore",
        type: "Internship",
        category: "Technology",
        salary: "₹20,000/month"
    },
    {
        id: 2,
        title: "Software Engineer",
        company: "Microsoft",
        location: "Hyderabad",
        type: "Full-time",
        category: "Technology",
        salary: "₹8 LPA"
    },
    {
        id: 3,
        title: "UI/UX Designer Intern",
        company: "Adobe",
        location: "Mumbai",
        type: "Internship",
        category: "Design",
        salary: "₹15,000/month"
    },
    {
        id: 4,
        title: "Digital Marketing Executive",
        company: "Amazon",
        location: "Kochi",
        type: "Full-time",
        category: "Marketing",
        salary: "₹5 LPA"
    },
    {
        id: 5,
        title: "Business Analyst Intern",
        company: "Deloitte",
        location: "Bangalore",
        type: "Internship",
        category: "Business",
        salary: "₹18,000/month"
    },
    {
        id: 6,
        title: "Graphic Designer",
        company: "Canva",
        location: "Remote",
        type: "Full-time",
        category: "Design",
        salary: "₹6 LPA"
    },
    {
        id: 7,
        title: "Data Analyst Intern",
        company: "Infosys",
        location: "Mysore",
        type: "Internship",
        category: "Technology",
        salary: "₹12,000/month"
    },
    {
        id: 8,
        title: "Marketing Manager",
        company: "Flipkart",
        location: "Bangalore",
        type: "Full-time",
        category: "Marketing",
        salary: "₹7 LPA"
    }
];

let saved = [];
let selectedJob = null;

function displayJobs(list) {
    const jobList = document.getElementById("jobList");

    if (list.length === 0) {
        jobList.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    jobList.innerHTML = list.map(job => `
        <div class="job-card">
            <h3>${job.title}</h3>
            <p class="company">${job.company}</p>

            <div class="job-info">
                <span>${job.type}</span>
                <span>${job.category}</span>
                <span>${job.location}</span>
            </div>

            <p class="salary">${job.salary}</p>

            <div class="job-actions">
                <button class="apply-btn"
                    onclick="applyJob(${job.id})">
                    Apply Now
                </button>

                <button class="save-btn"
                    onclick="saveJob(${job.id})">
                    ${saved.includes(job.id) ? "♥ Saved" : "♡ Save"}
                </button>
            </div>
        </div>
    `).join("");
}

function searchJobs() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const type = document.getElementById("typeFilter").value;

    const filtered = jobs.filter(job => {
        const matchesSearch =
            job.title.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search);

        const matchesType = type === "All" || job.type === type;

        return matchesSearch && matchesType;
    });

    displayJobs(filtered);
}

function filterCategory(category) {
    const filtered = category === "All"
        ? jobs
        : jobs.filter(job => job.category === category);

    displayJobs(filtered);
}

function showAllJobs() {
    document.getElementById("searchInput").value = "";
    document.getElementById("typeFilter").value = "All";
    displayJobs(jobs);
}

function saveJob(id) {
    if (saved.includes(id)) {
        saved = saved.filter(jobId => jobId !== id);
    } else {
        saved.push(id);
    }

    displayJobs(jobs);
    displaySavedJobs();
}

function displaySavedJobs() {
    const container = document.getElementById("savedJobs");

    const savedJobs = jobs.filter(job => saved.includes(job.id));

    if (savedJobs.length === 0) {
        container.innerHTML = "No saved jobs yet.";
        return;
    }

    container.innerHTML = savedJobs.map(job => `
        <div class="saved-job">
            <div>
                <strong>${job.title}</strong>
                <p>${job.company} - ${job.location}</p>
            </div>

            <button onclick="saveJob(${job.id})">
                Remove
            </button>
        </div>
    `).join("");
}

function applyJob(id) {
    selectedJob = jobs.find(job => job.id === id);

    document.getElementById("applicationModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("applicationModal").style.display = "none";
}

function showLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

document.getElementById("applicationForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    alert(
        "Application submitted successfully for " +
        selectedJob.title + " at " + selectedJob.company + "!"
    );

    this.reset();
    closeModal();
});

document.getElementById("loginForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Demo login successful!");

    this.reset();
    closeLogin();
});

displayJobs(jobs);
displaySavedJobs();
