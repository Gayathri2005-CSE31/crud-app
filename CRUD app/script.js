const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const studentIdInput = document.getElementById("studentId");
const studentList = document.getElementById("studentList");

document.addEventListener("DOMContentLoaded", displayStudents);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value;
  const age = ageInput.value;
  const id = studentIdInput.value;

  let students = JSON.parse(localStorage.getItem("students")) || [];

  if (id) {
    students = students.map(student =>
      student.id == id ? { id, name, age } : student
    );
  } else {
    const newStudent = {
      id: Date.now(),
      name,
      age
    };
    students.push(newStudent);
  }

  localStorage.setItem("students", JSON.stringify(students));

  form.reset();
  studentIdInput.value = "";
  displayStudents();
});

function displayStudents() {
  const students = JSON.parse(localStorage.getItem("students")) || [];
  studentList.innerHTML = "";

  students.forEach(student => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>
          <button onclick="editStudent(${student.id})">Edit</button>
          <button onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      </tr>
    `;
    studentList.innerHTML += row;
  });
}

function editStudent(id) {
  const students = JSON.parse(localStorage.getItem("students")) || [];
  const student = students.find(s => s.id == id);

  nameInput.value = student.name;
  ageInput.value = student.age;
  studentIdInput.value = student.id;
}

function deleteStudent(id) {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  students = students.filter(student => student.id != id);

  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}