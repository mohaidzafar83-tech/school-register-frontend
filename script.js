// ✅ Login
function login() {
  const role = document.getElementById("role").value;
  document.getElementById("login").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("welcome").innerText = `Welcome, ${role}!`;

  if (role === "admin") {
    document.getElementById("adminPanel").style.display = "block";
  } else if (role === "teacher") {
    document.getElementById("teacherPanel").style.display = "block";
    showAttendance();
  } else {
    document.getElementById("studentPanel").style.display = "block";
    showStudentInfo();
  }
}

// ✅ LocalStorage: Add Student
function addStudent() {
  let name = document.getElementById("studentName").value;
  if (!name) return alert("Enter student name");

  let students = JSON.parse(localStorage.getItem("students")) || [];
  let student = { id: Date.now(), name };
  students.push(student);
  localStorage.setItem("students", JSON.stringify(students));

  document.getElementById("studentName").value = "";
  showStudents();
}

function showStudents() {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  let list = document.getElementById("studentList");
  list.innerHTML = "";
  students.forEach(s => {
    let li = document.createElement("li");
    li.innerText = s.name;
    list.appendChild(li);
  });
}

// ✅ LocalStorage: Attendance
function markAttendance() {
  let date = new Date().toISOString().split("T")[0];
  let students = JSON.parse(localStorage.getItem("students")) || [];
  let attendance = JSON.parse(localStorage.getItem("attendance")) || {};
  attendance[date] = students.map(s => ({ id: s.id, name: s.name, status: "Present" }));
  localStorage.setItem("attendance", JSON.stringify(attendance));
  showAttendance();
}

function showAttendance() {
  let attendance = JSON.parse(localStorage.getItem("attendance")) || {};
  document.getElementById("attendanceLog").innerText = JSON.stringify(attendance, null, 2);
}

// ✅ LocalStorage: Show Student Info
function showStudentInfo() {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  if (students.length > 0) {
    document.getElementById("studentInfo").innerText = JSON.stringify(students[0], null, 2);
  } else {
    document.getElementById("studentInfo").innerText = "No student record found.";
  }
}

// Load students list when Admin logs in
showStudents();
