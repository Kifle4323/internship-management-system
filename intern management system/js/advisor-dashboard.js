 document.addEventListener("DOMContentLoaded", () => {
  const students = [
    {
      id: 1,
      name: "Abel Tesfaye",
      email: "abel@student.com",
      department: "Computer Science",
      year: "4th",
      institution: "Haramaya University",
      projectTitle: "AI-Powered Tutor Bot",
      comment: "",
      progress: 45,
    },
    {
      id: 2,
      name: "Sara Kebede",
      email: "sara@student.com",
      department: "Software Engineering",
      year: "3rd",
      institution: "Addis Ababa University",
      projectTitle: "Internship Management System",
      comment: "",
      progress: 60,
    },
  ];

  const tableBody = document.getElementById("student-table-body");

  function renderStudents() {
    tableBody.innerHTML = "";

    students.forEach((student, index) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.department}</td>
        <td>${student.year}</td>
        <td>${student.institution}</td>
        <td>${student.projectTitle}</td>
        <td>
          <input type="number" min="0" max="100" class="form-control form-control-sm progress-input" 
            data-index="${index}" value="${student.progress}" />
        </td>
        <td>
          <textarea class="form-control form-control-sm comment-box" rows="2" 
            data-index="${index}">${student.comment}</textarea>
        </td>
        <td>
          <button class="btn btn-primary btn-sm save-btn" data-index="${index}">Save</button>
        </td>
      `;

      tableBody.appendChild(row);
    });
  }

  renderStudents();

  // Event delegation for save buttons
  tableBody.addEventListener("click", (e) => {
    if (e.target.classList.contains("save-btn")) {
      const index = e.target.dataset.index;
      const comment = tableBody.querySelector(`textarea[data-index="${index}"]`).value;
      const progress = tableBody.querySelector(`input[data-index="${index}"]`).value;

      students[index].comment = comment;
      students[index].progress = parseInt(progress);

      alert(`Updated info for ${students[index].name}`);
    }
  });

  // Navigation buttons
  const logoutBtn = document.getElementById("logout-btn");
  const profileLink = document.getElementById("profile-link");

  logoutBtn.addEventListener("click", () => {
    window.location.href = "../auth/login-register.html";
  });

  profileLink.addEventListener("click", () => {
    window.location.href = "advisor-profile.html";
  });
});
