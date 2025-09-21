const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskContainer = document.getElementById("taskContainer");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskContainer.innerHTML = "";
  tasks.forEach(task => {
    const taskEl = document.createElement("div");
    taskEl.classList.add("task");

    const textEl = document.createElement("span");
    textEl.classList.add("task-text");
    textEl.textContent = task.text;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete");

    // Delete functionality
    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    // Edit functionality
    editBtn.addEventListener("click", () => {
      if (editBtn.textContent === "Edit") {
        textEl.contentEditable = true;
        textEl.focus();
        editBtn.textContent = "Save";
      } else {
        textEl.contentEditable = false;
        const updated = textEl.textContent.trim();
        if (updated) {
          task.text = updated;
          saveTasks();
        }
        editBtn.textContent = "Edit";
      }
    });

    taskEl.appendChild(textEl);
    taskEl.appendChild(editBtn);
    taskEl.appendChild(deleteBtn);
    taskContainer.appendChild(taskEl);
  });
}

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) {
    alert("Please enter a task!");
    return;
  }
  const newTask = { id: Date.now(), text };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
  input.value = "";
});

renderTasks();
