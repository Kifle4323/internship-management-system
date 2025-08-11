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
});
