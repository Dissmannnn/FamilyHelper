let tasks = JSON.parse(localStorage.getItem("familyTasks")) || [];

function save() {
  localStorage.setItem("familyTasks", JSON.stringify(tasks));
}

function addTask() {
  const title = document.getElementById("title").value.trim();
  const cat = document.getElementById("category").value;
  const date = document.getElementById("deadline").value;
  const mem = document
    .getElementById("members")
    .value.split(",")
    .map((m) => m.trim())
    .filter((m) => m);

  if (!title) return alert("Введите название!");

  tasks.push({
    id: Date.now(),
    title,
    cat,
    date: date || "",
    mem,
    done: false,
  });

  save();
  render();
  document.getElementById("title").value =
    document.getElementById("members").value =
    document.getElementById("deadline").value =
      "";
}

function toggleDone(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  save();
  render();
}

function deleteTask(id) {
  if (confirm("Удалить?")) {
    tasks = tasks.filter((t) => t.id !== id);
    save();
    render();
  }
}

function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  const newTitle = prompt("Новое название:", task.title);
  if (newTitle?.trim()) {
    task.title = newTitle.trim();
    save();
    render();
  }
}

function render() {
  // Таблица задач
  document.getElementById("taskBody").innerHTML = tasks
    .map(
      (t) => `
      <tr>
        <td class="${t.done ? "done" : ""}">${t.title}</td>
        <td>${t.cat}</td>
        <td>${t.date || "-"}</td>
        <td>${t.mem.join(", ") || "-"}</td>
        <td>${t.done ? "Выполнено" : "В работе"}</td>
        <td>
          <button class="btn-small btn-complete" onclick="toggleDone(${t.id})">
            ${t.done ? "Отменить" : "Выполнено"}
          </button>
          <button class="btn-small btn-edit" onclick="editTask(${
            t.id
          })">Изменить</button>
          <button class="btn-small btn-delete" onclick="deleteTask(${
            t.id
          })">Удалить</button>
        </td>
      </tr>
    `
    )
    .join("");

  // Рейтинг
  const rating = {};
  tasks
    .filter((t) => t.done)
    .forEach((t) => t.mem.forEach((m) => (rating[m] = (rating[m] || 0) + 1)));

  const sorted = Object.entries(rating).sort((a, b) => b[1] - a[1]);
  document.getElementById("rating").innerHTML = sorted.length
    ? `<ul>${sorted
        .map(([n, c]) => `<li><strong>${n}:</strong> ${c} задач</li>`)
        .join("")}</ul>`
    : "<p>Нет выполненных задач</p>";
}

window.onload = render;
