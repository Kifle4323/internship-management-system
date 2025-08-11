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
    },
  ];

  const tableBody = document.getElementById("student-table-body");
  const modalBodyContent = document.getElementById("modal-body-content");
  const studentNameSpan = document.getElementById("studentName");
  const progressHistoryModal = new bootstrap.Modal(document.getElementById('progressHistoryModal'));


  function renderStudents() {
    tableBody.innerHTML = "";

    const progressUpdates = JSON.parse(localStorage.getItem("progressUpdates")) || [];

    students.forEach((student, index) => {
      const row = document.createElement("tr");

      // For this example, we'll associate all updates with the first student.
      // In a real app, you would filter updates by student ID.
      const studentUpdates = (index === 0) ? progressUpdates : [];
      const latestUpdate = studentUpdates.length > 0 ? studentUpdates[studentUpdates.length - 1] : { text: "No updates yet" };

      row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.department}</td>
        <td>${student.year}</td>
        <td>${student.institution}</td>
        <td>${student.projectTitle}</td>
        <td>${latestUpdate.text}</td>
        <td>
          <textarea class="form-control form-control-sm comment-box" rows="2"
            data-index="${index}">${student.comment}</textarea>
        </td>
        <td>
          <button class="btn btn-primary btn-sm save-btn" data-index="${index}">Save Comment</button>
          <button class="btn btn-info btn-sm view-history-btn" data-index="${index}">View History</button>
        </td>
      `;

      tableBody.appendChild(row);
    });
  }

  renderStudents();

  // Event delegation for table buttons
  tableBody.addEventListener("click", (e) => {
    const index = e.target.dataset.index;

    if (e.target.classList.contains("save-btn")) {
      const comment = tableBody.querySelector(`textarea[data-index="${index}"]`).value;
      students[index].comment = comment;
      alert(`Comment saved for ${students[index].name}`);
    }

    if (e.target.classList.contains("view-history-btn")) {
      const student = students[index];
      studentNameSpan.textContent = student.name;

      const progressUpdates = JSON.parse(localStorage.getItem("progressUpdates")) || [];
      const studentUpdates = (index === 0) ? progressUpdates : [];

      modalBodyContent.innerHTML = "";

      if (studentUpdates.length === 0) {
        modalBodyContent.innerHTML = "<p>No progress history available.</p>";
        return;
      }

      const list = document.createElement("ul");
      list.className = "list-group";
      studentUpdates.slice().reverse().forEach(update => {
        const item = document.createElement("li");
        item.className = "list-group-item";
        item.innerHTML = `
          <p class="mb-1">${update.text}</p>
          <small class="text-muted">${new Date(update.timestamp).toLocaleString()}</small>
        `;
        list.appendChild(item);
      });
      modalBodyContent.appendChild(list);
      progressHistoryModal.show();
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
