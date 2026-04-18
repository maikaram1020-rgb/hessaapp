let students = [];

function addStudent() {
    let name = document.getElementById("studentName").value;
    if (name === "") return;

    students.push(name);

    let li = document.createElement("li");
    li.textContent = name;
    document.getElementById("studentList").appendChild(li);

    document.getElementById("studentName").value = "";
}

function pickRandom() {
    if (students.length === 0) return;

    let randomIndex = Math.floor(Math.random() * students.length);
    document.getElementById("randomResult").textContent =
        "الطالب المختار: " + students[randomIndex];
}

function distributeQuestions() {
    let total = parseInt(document.getElementById("questions").value);
    if (!total || students.length === 0) return;

    let list = document.getElementById("distribution");
    list.innerHTML = "";

    let perStudent = Math.floor(total / students.length);
    let extra = total % students.length;

    students.forEach((student, index) => {
        let count = perStudent + (index < extra ? 1 : 0);

        let li = document.createElement("li");
        li.textContent = student + " → " + count + " سؤال";
        list.appendChild(li);
    });
}