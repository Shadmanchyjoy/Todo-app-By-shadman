import { fetchTasks } from "./api.js";
import { showMessage, showFormError, renderTasks } from "./ui.js";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");

let tasks = [];

function updateScreen() {
  renderTasks(tasks, toggleTask, deleteTask);
}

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

function toggleTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].completed = !tasks[i].completed;
    }
  }
  updateScreen();
}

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