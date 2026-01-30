let jobs = JSON.parse(localStorage.getItem("jobs")) || [];

function addJob() {
    const company = document.getElementById("company").value;
    const role = document.getElementById("role").value;
    const date = document.getElementById("date").value;
    const status = document.getElementById("status").value;

    if (!company || !role || !date) {
        alert("Fill all fields");
        return;
    }

    jobs.push({ company, role, date, status });
    localStorage.setItem("jobs", JSON.stringify(jobs));
    displayJobs();
    updateProgress();
    clearForm();
}
function displayJobs(jobArray = jobs) {
    const jobList = document.getElementById("jobList");
    jobList.innerHTML = "";

    jobArray.forEach((job, index) => {
        const div = document.createElement("div");
        div.className = "job-card";
        div.innerHTML = `
    <strong>${job.company}</strong><br>
    ${job.role}<br>
    ${job.date}<br>
    Status: ${job.status}<br>
    <button onclick="deleteJob(${index})">Delete</button>
`;

        jobList.appendChild(div);
    });
}

function filterJobs(status) {
    if (status === "All") {
        displayJobs(jobs);
    } else {
        const filtered = jobs.filter(job => job.status === status);
        displayJobs(filtered);
    }
}
function deleteJob(index) {
    jobs.splice(index, 1);
    localStorage.setItem("jobs", JSON.stringify(jobs));
    displayJobs();
    updateProgress();
}
function updateProgress() {
    const total = jobs.length;
    const interviews = jobs.filter(job => job.status === "Interview").length;
    const offers = jobs.filter(job => job.status === "Offer").length;

    let percent = total === 0 ? 0 : Math.round((offers / total) * 100);

    document.getElementById("progressText").innerText =
        `Total: ${total} | Interviews: ${interviews} | Offers: ${offers}`;

    document.getElementById("progressFill").style.width = percent + "%";
}

function clearForm() {
    company.value = role.value = date.value = "";
}
displayJobs();
updateProgress();