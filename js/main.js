import { fetchTasks } from "./api.js";
import { showMessage, showFormError, renderTasks } from "./ui.js";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");

let tasks = [];

function updateScreen() {
  renderTasks(tasks, toggleTask, deleteTask);
}

// 1. Add a task
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = input.value.trim();
  if (title === "") {
    showFormError("Please enter a task title.");
    return;
  }

  showFormError("");
  tasks.unshift({
    id: Date.now(),
    title: title,
    completed: false,
  });

  input.value = "";
  updateScreen();
});

input.addEventListener("input", function () {
  showFormError("");
});

// 2. Mark complete or incomplete
function toggleTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].completed = !tasks[i].completed;
    }
  }
  updateScreen();
}

// 3. Delete a task
function deleteTask(id) {
  const newList = [];
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== id) {
      newList.push(tasks[i]);
    }
  }
  tasks = newList;
  updateScreen();
}

// 4. Load tasks when the page opens
async function loadApp() {
  showMessage("Loading tasks...");

  try {
    tasks = await fetchTasks();
    updateScreen();
  } catch (error) {
    showMessage("Could not load tasks. Please check your internet connection.");
  }
}

loadApp();
