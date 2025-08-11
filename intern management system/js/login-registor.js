 document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const formTitle = document.getElementById("form-title");
  const showRegister = document.getElementById("show-register");
  const showLogin = document.getElementById("show-login");
  const profileForm = document.getElementById("profile-form");
  const logoutBtn = document.getElementById("logout-btn");
  const profileLink = document.getElementById("profile-link");
  const updateProgressBtn = document.getElementById("update-progress-btn");

  // Toggle between login and register
  if (showRegister) {
    showRegister.addEventListener("click", () => {
      loginForm.style.display = "none";
      registerForm.style.display = "block";
      formTitle.textContent = "Register";
    });
  }

  if (showLogin) {
    showLogin.addEventListener("click", () => {
      registerForm.style.display = "none";
      loginForm.style.display = "block";
      formTitle.textContent = "Login";
    });
  }

  // Handle login form submission
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const role = document.getElementById("login-role").value;

      if (role === "student") {
        window.location.href = "student-dashboard.html";
      } else if (role === "advisor") {
        window.location.href = "advisor-dashboard.html";
      } else if (role === "admin") {
        window.location.href = "admin-dashboard.html";
      } else {
        alert("Invalid role selected.");
      }
    });
  }

  // Handle register form submission
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Registration successful! Please login.");
      registerForm.reset();
      registerForm.style.display = "none";
      loginForm.style.display = "block";
      formTitle.textContent = "Login";
    });
  }

  // Handle profile form update
  if (profileForm) {
    profileForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Profile updated successfully!");
      window.location.href = "advisor-dashboard.html";
    });
  }

  // Handle logout button
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      window.location.href = "login.html";
    });
  }

  // Handle profile link
  if (profileLink) {
    profileLink.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "advisor-profile.html";
    });
  }

  // Handle update progress button
  if (updateProgressBtn) {
    updateProgressBtn.addEventListener("click", function () {
      alert("Progress update feature coming soon.");
    });
  }
});
