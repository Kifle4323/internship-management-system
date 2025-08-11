document.addEventListener("DOMContentLoaded", () => {
  const profileForm = document.getElementById("profile-form");
  const logoutBtn = document.getElementById("logout-btn");
  const dashboardLink = document.getElementById("dashboard-link");

  if (profileForm) {
    profileForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("full-name").value.trim();
      const email = document.getElementById("email-address").value.trim();
      const phone = document.getElementById("phone-number").value.trim();
      const dept = document.getElementById("department").value.trim();
      const office = document.getElementById("office-location").value.trim();
      const qualification = document.getElementById("qualification").value.trim();
      const username = document.getElementById("username").value.trim();

      const currentPassword = document.getElementById("current-password").value;
      const newPassword = document.getElementById("new-password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (
        fullName &&
        email &&
        phone &&
        dept &&
        office &&
        qualification &&
        username &&
        currentPassword &&
        newPassword &&
        confirmPassword
      ) {
        if (newPassword !== confirmPassword) {
          alert("New password and confirmation do not match.");
          return;
        }

        // Simulate password check (this is where you'd check from DB or storage)
        if (currentPassword !== "advisor123") {
          alert("Current password is incorrect.");
          return;
        }

        alert("Profile updated successfully!");
        window.location.href = "advisor-dashboard.html";
      } else {
        alert("Please fill in all required fields.");
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      window.location.href = "../auth/login-register.html";
    });
  }

  if (dashboardLink) {
    dashboardLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "advisor-dashboard.html";
    });
  }
});
