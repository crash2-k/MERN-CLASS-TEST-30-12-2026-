const API_BASE = "http://localhost:3000/api/students";

const studentTable = document.getElementById("studentTable");
const message = document.getElementById("message");
const total = document.getElementById("total");

function displayStudents(students) {
  studentTable.innerHTML = "";

  for (const student of students) {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.course}</td>
      <td>${student.status}</td>
    `;

    studentTable.appendChild(row);
  }
}

async function fetchStudents(endpoint) {
  message.textContent = "Loading...";
  message.className = "message";
  studentTable.innerHTML = "";

  try {
    const response = await fetch(`${API_BASE}${endpoint}`);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const students = await response.json();
    displayStudents(students);
    message.textContent = students.length ? "" : "No students found.";
  } catch (error) {
    message.textContent = `Error: ${error.message}`;
    message.className = "message error";
  }
}

async function fetchTotal() {
  try {
    const response = await fetch(`${API_BASE}/count`);

    if (!response.ok) {
      throw new Error("Could not fetch student count");
    }

    const data = await response.json();
    total.textContent = `Total Students: ${data.total}`;
  } catch (error) {
    message.textContent = `Error: ${error.message}`;
    message.className = "message error";
  }
}

document.getElementById("loadAll").addEventListener("click", () => {
  fetchStudents("");
});

document.getElementById("loadActive").addEventListener("click", () => {
  fetchStudents("/active");
});

document.getElementById("loadInactive").addEventListener("click", () => {
  fetchStudents("/inactive");
});

fetchTotal();
