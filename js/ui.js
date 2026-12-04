const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const statusMsg = document.getElementById("status-msg");
const formError = document.getElementById("form-error");

export function showMessage(text) {
  taskList.innerHTML = "";
  taskCount.textContent = "0 of 0 completed";
  statusMsg.textContent = text;
  statusMsg.style.display = "block";
}

export function showFormError(text) {
  formError.textContent = text;
}

export function renderTasks(tasks, onToggle, onDelete) {
  // Count completed tasks
  let done = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed) {
      done++;
    }
  }
  taskCount.textContent = done + " of " + tasks.length + " completed";

  // Handle empty list
  if (tasks.length === 0) {
    showMessage("No tasks yet. Add one above!");
    return;
  }

  // Hide status message and clear old list
  statusMsg.style.display = "none";
  taskList.innerHTML = "";

  // Build each task row
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    const li = document.createElement("li");
    li.className = "task-item";

    const left = document.createElement("div");
    left.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", function () {
      onToggle(task.id);
    });

    const span = document.createElement("span");
    span.textContent = task.title;
    if (task.completed) {
      span.className = "done";
    }

    left.appendChild(checkbox);
    left.appendChild(span);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", function () {
      onDelete(task.id);
    });

    li.appendChild(left);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  }
}
