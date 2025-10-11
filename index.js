let todos = JSON.parse(localStorage.getItem("todos")) || [];
let editingIndex = null;

const todoForm = document.getElementById("todo-form");
const todoList = document.getElementById("todo-list");
const todoTitle = document.getElementById("todo-title");
const todoDate = document.getElementById("todo-date");
const todoStatus = document.getElementById("todo-status");
const todoClass = document.getElementById("todo-class");
const todoTime = document.getElementById("todo-time");
const todoNotes = document.getElementById("todo-notes");

function renderTodos(records = todos) {
  todoList.innerHTML = "";
  records.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${todo.title}</td>
      <td>${todo.date}</td>
      <td>${todo.status}</td>
      <td>${todo.classDept}</td>
      <td>${todo.time}</td>
      <td>${todo.notes}</td>
      <td>
        <button onclick="editRecord(${index})">✏️ Edit</button>
        <button onclick="deleteRecord(${index})">🗑️ Delete</button>
      </td>
    `;
    todoList.appendChild(row);
  });
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newTodo = {
    title: todoTitle.value,
    date: todoDate.value,
    status: todoStatus.value,
    classDept: todoClass.value,
    time: todoTime.value,
    notes: todoNotes.value
  };

  if (editingIndex !== null) {
    todos[editingIndex] = newTodo;
    editingIndex = null;
  } else {
    todos.push(newTodo);
  }

  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
  todoForm.reset();
});

function editRecord(index) {
  const t = todos[index];
  todoTitle.value = t.title;
  todoDate.value = t.date;
  todoStatus.value = t.status;
  todoClass.value = t.classDept;
  todoTime.value = t.time;
  todoNotes.value = t.notes;
  editingIndex = index;
}

function deleteRecord(index) {
  todos.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}


document.getElementById("clear-all").addEventListener("click", () => {
  if (confirm("Clear all records?")) {
    todos = [];
    localStorage.removeItem("todos");
    renderTodos();
  }
});

document.getElementById("mark-completed").addEventListener("click", () => {
  todos.forEach(t => t.status = "Completed");
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
});

document.getElementById("export-csv").addEventListener("click", () => {
  let csv = "ID,Task,Date,Status,Class,Time,Notes\n";
  todos.forEach((t, i) => {
    csv += `${i+1},${t.title},${t.date},${t.status},${t.classDept},${t.time},${t.notes}\n`;
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "todo_records.csv";
  a.click();
});

renderTodos();
