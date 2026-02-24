// ===============================
// Select elements
// ===============================
const jobCards = document.querySelectorAll(".job-card");

const totalCount = document.getElementById("total-count");
const interviewCount = document.getElementById("interview-count");
const rejectedCount = document.getElementById("rejected-count");

const allTab = document.getElementById("all-tab");
const interviewTab = document.getElementById("interview-tab");
const rejectedTab = document.getElementById("rejected-tab");

// ===============================
// Update dashboard counts
// ===============================
function updateCount() {
  let interview = 0;
  let rejected = 0;

  jobCards.forEach((card) => {
    if (card.dataset.status === "interview") interview++;
    if (card.dataset.status === "rejected") rejected++;
  });

  totalCount.textContent = jobCards.length;
  interviewCount.textContent = interview;
  rejectedCount.textContent = rejected;
}

// ===============================
// Filter jobs by status
// ===============================
function filterJobs(status) {
  jobCards.forEach((card) => {
    if (status === "all") {
      card.style.display = "block";
    } else if (card.dataset.status === status) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// ===============================
// Card button actions
// ===============================
jobCards.forEach((card) => {
  const interviewBtn = card.querySelector(".interview-btn");
  const rejectedBtn = card.querySelector(".rejected-btn");
  const deleteBtn = card.querySelector(".delete-btn");
  const statusBadge = card.querySelector(".status-badge");

  // Default state
  card.dataset.status = "";

  interviewBtn.addEventListener("click", () => {
    card.dataset.status = "interview";

    statusBadge.textContent = "Interview";
    statusBadge.className =
      "inline-block px-3 py-2 mt-3 text-[14px] rounded bg-green-100 text-green-700";

    updateCount();
  });

  rejectedBtn.addEventListener("click", () => {
    card.dataset.status = "rejected";

    statusBadge.textContent = "Rejected";
    statusBadge.className =
      "inline-block px-3 py-2 mt-3 text-[14px] rounded bg-red-100 text-red-700";

    updateCount();
  });

  deleteBtn.addEventListener("click", () => {
    card.remove();
    updateCount();
  });
});

// ===============================
// Tabs actions
// ===============================
allTab.addEventListener("click", () => filterJobs("all"));
interviewTab.addEventListener("click", () => filterJobs("interview"));
rejectedTab.addEventListener("click", () => filterJobs("rejected"));

// ===============================
// Initial count load
// ===============================
updateCount();
