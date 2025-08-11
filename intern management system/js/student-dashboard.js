document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logout-btn");
  const profileLink = document.getElementById("profile-link");
  const announcementsList = document.getElementById("announcements");
  const advisorCommentsList = document.getElementById("advisor-comments");

  // Handle logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      window.location.href = "../auth/login-register.html";
    });
  }

  // Navigate to student profile
  if (profileLink) {
    profileLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "student-profile.html";
    });
  }

  // Load announcements (could be replaced with backend fetch)
  const announcements = [
    "📅 Mid-term Report due August 15.",
    "🛠️ Internship evaluations begin next week.",
    "📢 Submit your progress update by Friday!"
  ];

  function renderList(container, items) {
    if (!container) return;
    const list = document.createElement("ul");
    list.className = "list-group";

    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "list-group-item";
      li.textContent = item;
      list.appendChild(li);
    });

    container.innerHTML = "";
    container.appendChild(list);
  }

  // Render advisor comments (static for now)
  const advisorComments = [
    "📝 Good progress, but add real-time data updates.",
    "✅ UI is clean. Consider adding user feedback form.",
    "📌 Please attend the next review meeting on Monday."
  ];

  renderList(announcementsList, announcements);
  renderList(advisorCommentsList, advisorComments);

  // --- Progress Update Functionality ---

  const progressUpdateForm = document.getElementById("progress-update-form");
  const progressUpdateText = document.getElementById("progress-update-text");
  const progressHistoryContainer = document.getElementById("progress-history");

  // Load and display progress history from local storage
  function loadProgressHistory() {
    const updates = JSON.parse(localStorage.getItem("progressUpdates")) || [];
    progressHistoryContainer.innerHTML = ""; // Clear existing content

    if (updates.length === 0) {
      progressHistoryContainer.innerHTML = "<p>No updates submitted yet.</p>";
      return;
    }

    const list = document.createElement("ul");
    list.className = "list-group";

    updates.slice().reverse().forEach(update => {
      const item = document.createElement("li");
      item.className = "list-group-item";
      item.innerHTML = `
        <p class="mb-1">${update.text}</p>
        <small class="text-muted">${new Date(update.timestamp).toLocaleString()}</small>
      `;
      list.appendChild(item);
    });

    progressHistoryContainer.appendChild(list);
  }

  // Handle progress update form submission
  if (progressUpdateForm) {
    progressUpdateForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = progressUpdateText.value.trim();

      if (text) {
        const newUpdate = {
          text: text,
          timestamp: new Date().toISOString(),
        };

        const updates = JSON.parse(localStorage.getItem("progressUpdates")) || [];
        updates.push(newUpdate);
        localStorage.setItem("progressUpdates", JSON.stringify(updates));

        progressUpdateText.value = ""; // Clear textarea
        loadProgressHistory(); // Refresh history
      }
    });
  }

  // Initial load of progress history
  if (progressHistoryContainer) {
    loadProgressHistory();
  }
});
