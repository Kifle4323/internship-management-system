document.addEventListener("DOMContentLoaded", () => {
  const profileForm = document.getElementById("student-profile-form");
  const logoutBtn = document.getElementById("logout-btn");
  const dashboardLink = document.getElementById("dashboard-link");

  // Handle profile form submission
  profileForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validate password confirmation
    const newPassword = document.getElementById("new-password").value.trim();
    const confirmPassword = document.getElementById("confirm-password").value.trim();

    if (newPassword !== confirmPassword) {
      alert("New password and confirmation do not match.");
      return;
    }

    // Simulate saving profile
    alert("Profile updated successfully!");

    // Redirect to student dashboard
    window.location.href = "student-dashboard.html";
  });

  // Logout button handler
  logoutBtn.addEventListener("click", function () {
    window.location.href = "../auth/login-register.html";
  });

  // Dashboard navigation
  dashboardLink.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "../auth/student-dashboard.html";
  });
});
