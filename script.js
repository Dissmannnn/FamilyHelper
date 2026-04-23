let tasks = JSON.parse(localStorage.getItem("familyTasks")) || [];

const titleEl = document.getElementById("title");
const catEl = document.getElementById("category");
const dateEl = document.getElementById("deadline");
const memEl = document.getElementById("members");
const taskBody = document.getElementById("taskBody");
const rating = document.getElementById("rating");

function save() {
  localStorage.setItem("familyTasks", JSON.stringify(tasks));
}

function addTask() {
  const title = titleEl.value.trim();
  if (!title) return alert("Введите название!");

  tasks.push({
    id: Date.now(),
    title,
    cat: catEl.value,
    date: dateEl.value,
    mem: memEl.value
      .split(",")
      .map((m) => m.trim())
      .filter(Boolean),
    done: false,
  });

  save();
  render();
  titleEl.value = memEl.value = dateEl.value = "";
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
  const t = tasks.find((t) => t.id === id);
  const n = prompt("Новое название:", t.title);
  if (n && n.trim()) {
    t.title = n.trim();
    save();
    render();
  }
}

function render() {
  taskBody.innerHTML = tasks
    .map(
      (t) => `
    <tr>
      <td class="${t.done ? "done" : ""}">${t.title}</td>
      <td>${t.cat}</td>
      <td>${t.date ? new Date(t.date).toLocaleDateString("ru-RU") : "-"}</td>
      <td>${t.mem.join(", ") || "-"}</td>
      <td>${t.done ? "Выполнено" : "В работе"}</td>
      <td>
        <button class="btn-small btn-complete" onclick="toggleDone(${t.id})">${
        t.done ? "Отменить" : "Выполнено"
      }</button>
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

  const r = {};
  tasks
    .filter((t) => t.done)
    .forEach((t) => t.mem.forEach((m) => (r[m] = (r[m] || 0) + 1)));

  rating.innerHTML =
    Object.keys(r)
      .sort((a, b) => r[b] - r[a])
      .map(
        (n) => `
    <div class="rating-row">
      <div>${n}</div>
      <div class="rating-bar"><div class="rating-fill" style="width:${
        r[n] * 20
      }%"></div></div>
      <div>${r[n]} ${r[n] === 1 ? "балл" : r[n] < 5 ? "балла" : "баллов"}</div>
    </div>
  `
      )
      .join("") || "<p>Нет выполненных задач</p>";
}

window.onload = render;
