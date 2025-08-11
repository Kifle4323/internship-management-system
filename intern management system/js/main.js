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
        window.location.href = "student_dashbord.html";
      } else if (role === "advisor") {
        window.location.href = "advisor_dashbord.html";
      } else if (role === "admin") {
        window.location.href = "admin_dashbord.html";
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

document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.getElementById("logout-btn");
  const profileLink = document.getElementById("profile-link");
  const submitCvBtn = document.getElementById("submit-cv");
  const uploadCvInput = document.getElementById("upload-cv");
  const cvMessage = document.getElementById("cv-message");
  const updateProgressBtn = document.getElementById("update-progress-btn");
  const progressBar = document.getElementById("progress-bar");
  const advisorNameElem = document.getElementById("advisor-name");
  const advisorCommentsElem = document.getElementById("advisor-comments");

  // Simulated advisor info and comments
  const advisorInfo = {
    name: "Dr. Jane Smith",
    comments: [
      "Great progress on your project!",
      "Please submit the weekly report by Friday.",
      "Keep up the good work!"
    ]
  };

  // Display advisor info
  if (advisorNameElem) {
    advisorNameElem.textContent = advisorInfo.name;
  }

  // Display advisor comments
  if (advisorCommentsElem) {
    advisorCommentsElem.innerHTML = "";
    advisorInfo.comments.forEach(comment => {
      const p = document.createElement("p");
      p.textContent = comment;
      advisorCommentsElem.appendChild(p);
    });
  }

  // Logout button behavior
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      // Redirect to login page on logout
      window.location.href = "login-register.html";
    });
  }

  // Profile link behavior
  if (profileLink) {
    profileLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "student-profile.html";
    });
  }

  // Submit CV button behavior
  if (submitCvBtn && uploadCvInput && cvMessage) {
    submitCvBtn.addEventListener("click", () => {
      if (uploadCvInput.files.length === 0) {
        cvMessage.textContent = "Please select a CV file to upload.";
        cvMessage.style.color = "red";
        return;
      }
      // Simulate successful CV submission
      cvMessage.textContent = "CV submitted successfully!";
      cvMessage.style.color = "green";
      uploadCvInput.value = ""; // Clear file input
    });
  }

  // Update progress button behavior
  if (updateProgressBtn && progressBar) {
    updateProgressBtn.addEventListener("click", () => {
      let currentProgress = parseInt(progressBar.getAttribute("aria-valuenow"));
      if (currentProgress >= 100) {
        alert("Project already completed!");
        return;
      }
      currentProgress += 10; // Increase progress by 10%
      if (currentProgress > 100) currentProgress = 100;
      progressBar.style.width = currentProgress + "%";
      progressBar.setAttribute("aria-valuenow", currentProgress);
      progressBar.textContent = currentProgress + "% Complete";
      alert("Progress updated to " + currentProgress + "%");
    });
  }
});
 document.addEventListener("DOMContentLoaded", () => {
  // Sample data - in real app this would come from backend API or database
  const assignments = [
    { student: "Alice Johnson", project: "AI Chatbot", status: "Pending" },
    { student: "Bob Smith", project: "Web App", status: "In Progress" },
    { student: "Carol Davis", project: "Mobile App", status: "Completed" },
  ];

  const assignmentsTableBody = document.querySelector(
    "#assignments-table tbody"
  );

  // Render assignments in table
  function renderAssignments() {
    assignmentsTableBody.innerHTML = "";

    assignments.forEach((assignment, index) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${assignment.student}</td>
        <td>${assignment.project}</td>
        <td>${assignment.status}</td>
        <td>
          <select data-index="${index}" class="form-select status-select">
            <option value="Pending" ${
              assignment.status === "Pending" ? "selected" : ""
            }>Pending</option>
            <option value="In Progress" ${
              assignment.status === "In Progress" ? "selected" : ""
            }>In Progress</option>
            <option value="Completed" ${
              assignment.status === "Completed" ? "selected" : ""
            }>Completed</option>
          </select>
        </td>
      `;

      assignmentsTableBody.appendChild(row);
    });
  }

  renderAssignments();

  // Listen for changes to status selects
  assignmentsTableBody.addEventListener("change", (e) => {
    if (e.target.classList.contains("status-select")) {
      const index = e.target.getAttribute("data-index");
      const newStatus = e.target.value;

      assignments[index].status = newStatus;
      alert(
        `Status for ${assignments[index].student} updated to ${newStatus}`
      );
      renderAssignments(); // Re-render to update the UI
    }
  });

  // Profile link navigation
  const profileLink = document.getElementById("profile-link");
  if (profileLink) {
    profileLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "advisor_profile.html"; // Adjust path as needed
    });
  }

  // Logout button navigation
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      window.location.href = "login-register.html"; // Redirect to authentication page
    });
  }

  // Update progress button click handler
  const updateProgressBtn = document.getElementById("update-progress-btn");
  if (updateProgressBtn) {
    updateProgressBtn.addEventListener("click", () => {
      alert("Progress update feature coming soon.");
    });
  }
});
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
      window.location.href = "login.html";
    });
  }

  if (dashboardLink) {
    dashboardLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "advisor-dashboard.html";
    });
  }
});
