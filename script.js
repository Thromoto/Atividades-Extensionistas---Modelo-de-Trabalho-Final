// --------- Dados do localStorage ----------
let students = JSON.parse(localStorage.getItem("students")) || [];
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

let editSubjectIndex = null;
let editStudentIndex = null;

// --------- FUNÇÕES STUDENTS ---------

function loadStudents() {
    const tbody = document.querySelector("#studentsTable tbody");
    if (!tbody) return; // Se estiver numa página sem a tabela de alunos, retorna

    tbody.innerHTML = "";

    students.forEach((s, i) => {
        const statusClass = s.grade >= 6 ? "status-pass" : "status-fail";
        const statusText = s.grade >= 6 ? "Approved" : "Reproved";

        tbody.innerHTML += `
            <tr>
                <td>${s.name}</td>
                <td>${s.subject}</td>
                <td>${s.grade.toFixed(1)}</td>
                <td class="${statusClass}">${statusText}</td>
                <td class="actions">
                    <button onclick="editStudent(${i})" title="Edit">✏️</button>
                    <button onclick="deleteStudent(${i})" title="Delete">🗑️</button>
                </td>
            </tr>
        `;
    });
}

function openStudentModal(index = null) {
    editStudentIndex = index;

    document.getElementById("studentModal").style.display = "flex";
    document.getElementById("studentModalTitle").innerText =
        index === null ? "Add Student" : "Edit Student";

    if (index !== null) {
        studentName.value = students[index].name;
        studentSubject.value = students[index].subject;
        studentGrade.value = students[index].grade;
    } else {
        studentName.value = "";
        studentSubject.value = "";
        studentGrade.value = "";
    }
}

function closeStudentModal() {
    document.getElementById("studentModal").style.display = "none";
    editStudentIndex = null;
}

function saveStudent() {
    const name = studentName.value.trim();
    const subject = studentSubject.value.trim();
    const grade = parseFloat(studentGrade.value);

    if (!name || !subject || isNaN(grade)) {
        alert("Preencha todos os campos corretamente");
        return;
    }
    if (grade < 0 || grade > 10) {
        alert("Nota deve ser entre 0 e 10");
        return;
    }

    if (editStudentIndex !== null) {
        students[editStudentIndex] = { name, subject, grade };
    } else {
        students.push({ name, subject, grade });
    }

    localStorage.setItem("students", JSON.stringify(students));
    closeStudentModal();
    loadStudents();
    loadSubjectsCards();
    loadDashboard();
}

function editStudent(index) {
    openStudentModal(index);
}

function deleteStudent(index) {
    if (confirm("Excluir este aluno?")) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        loadStudents();
        loadSubjectsCards();
        loadDashboard();
    }
}

// --------- FUNÇÕES SUBJECTS ---------

function openSubjectModal(index = null) {
    editSubjectIndex = index;

    document.getElementById("subjectModal").style.display = "flex";
    document.getElementById("subjectModalTitle").innerText =
        index === null ? "Add Subject" : "Edit Subject";

    if (index !== null) {
        subName.value = subjects[index].name;
        subTeacher.value = subjects[index].teacher;
    } else {
        subName.value = "";
        subTeacher.value = "";
    }
}

function closeSubjectModal() {
    document.getElementById("subjectModal").style.display = "none";
    editSubjectIndex = null;
}

function saveSubject() {
    const name = subName.value.trim();
    const teacher = subTeacher.value.trim();

    if (!name || !teacher) {
        alert("Preencha todos os campos");
        return;
    }

    if (editSubjectIndex !== null) {
        subjects[editSubjectIndex] = { name, teacher };
    } else {
        subjects.push({ name, teacher });
    }

    localStorage.setItem("subjects", JSON.stringify(subjects));
    closeSubjectModal();
    loadSubjectsCards();
    loadDashboard();
}

function deleteSubject(index) {
    if (confirm("Excluir esta matéria?")) {
        subjects.splice(index, 1);
        localStorage.setItem("subjects", JSON.stringify(subjects));
        loadSubjectsCards();
        loadDashboard();
    }
}

function openDetailsModal(index) {
    const subject = subjects[index];
    const related = students.filter(
        s => s.subject.toLowerCase() === subject.name.toLowerCase()
    );

    detailsTitle.innerText = subject.name;
    detailsTeacher.innerText = `Professor: ${subject.teacher}`;

    if (related.length) {
        const avg =
            (related.reduce((a, b) => a + b.grade, 0) / related.length).toFixed(1);
        detailsAvg.innerText = `Average grade: ${avg}`;
    } else {
        detailsAvg.innerText = "No students registered";
    }

    detailsStudents.innerHTML = "";
    related.forEach(s => {
        detailsStudents.innerHTML += `<li>${s.name} — ${s.grade}</li>`;
    });

    document.getElementById("detailsModal").style.display = "flex";
}

function closeDetailsModal() {
    document.getElementById("detailsModal").style.display = "none";
}

function loadSubjectsCards() {
    const grid = document.getElementById("subjectsGrid");
    if (!grid) return;

    grid.innerHTML = "";

    subjects.forEach((subject, index) => {
        grid.innerHTML += `
            <div class="subject-card" onclick="openDetailsModal(${index})">
                <div class="subject-actions" onclick="event.stopPropagation()">
                    <button onclick="openSubjectModal(${index})" title="Edit Subject">✏️</button>
                    <button onclick="deleteSubject(${index})" title="Delete Subject">🗑️</button>
                </div>
                <div class="subject-icon">📘</div>
                <h3>${subject.name}</h3>
                <p class="teacher">👤 ${subject.teacher}</p>
            </div>
        `;
    });
}

// --------- FUNÇÃO DASHBOARD ---------
function loadDashboard() {
    const totalStudentsEl = document.getElementById("totalStudents");
    const totalSubjectsEl = document.getElementById("totalSubjects");

    if (totalStudentsEl) totalStudentsEl.innerText = students.length;
    if (totalSubjectsEl) totalSubjectsEl.innerText = subjects.length;
}

// --------- INIT ---------
window.onload = function () {
    loadStudents();
    loadSubjectsCards();
    loadDashboard();
};
