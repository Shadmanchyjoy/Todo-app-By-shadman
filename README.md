# 📝 To-Do Application

> A clean, responsive task management web application built with vanilla HTML, CSS, and modular JavaScript for **CSE-2340 (Software Development 1)** at **International Islamic University Chittagong (IIUC)**.

---

## ✨ Features

- **API Integration:** Automatically fetches 10 starter tasks from a public REST API on load.
- **Task Management:** Add new tasks, toggle completion status with strikethrough styling, and delete tasks in real time.
- **Input Validation:** Prevents adding empty or whitespace-only tasks with a clear error prompt.
- **Live Progress Counter:** Dynamically tracks and displays completed tasks (e.g., `3 of 10 completed`).
- **Complete State Handling:** Gracefully handles **Loading**, **Error**, and **Empty** states.
- **Mobile-First Responsive UI:** Clean card interface designed to work smoothly down to `375px` width with zero horizontal scrolling.

---

## 🌐 Public API Used

- **JSONPlaceholder Todos API:** [`https://jsonplaceholder.typicode.com/todos?_limit=10`](https://jsonplaceholder.typicode.com/todos?_limit=10)
- Free public REST API requiring no authentication or API key.

---

## 📂 Project Structure & File Responsibilities

The JavaScript codebase follows strict separation of concerns using ES Modules (`import` / `export`):

```text
todo-app/
├── index.html          # Semantic HTML layout and single ES module entry point
├── css/
│   └── style.css       # Custom responsive styling and mobile layout rules
├── js/
│   ├── api.js          # Network layer: fetches tasks from the API (no DOM access)
│   ├── ui.js           # Presentation layer: renders DOM elements and UI states (no fetch calls)
│   └── main.js         # Application controller: manages state, events, and connects api.js & ui.js
└── README.md           # Project documentation
```

| File | Responsibility |
| :--- | :--- |
| **`js/api.js`** | Communicates with the JSONPlaceholder API using `fetch()` and returns parsed JSON data. |
| **`js/ui.js`** | Builds and updates the HTML task list, completion counter, validation alerts, and loading/error/empty messages. |
| **`js/main.js`** | Holds the in-memory `tasks` array, handles user form/button events, and triggers UI redraws after every state change. |

---

## 🚀 How to Run Locally

Because this project uses **ES Modules** (`<script type="module">`), opening `index.html` directly via `file://` will be blocked by browser CORS security policies.

1. Clone or download this repository.
2. Open the `todo-app` folder in **Visual Studio Code**.
3. Right-click `index.html` and select **Open with Live Server** (or click **Go Live** in the bottom-right status bar).
4. View the app in your browser at `http://127.0.0.1:5500`.

---

## 🛠️ Built With

- **HTML5** (Semantic structure, zero inline JavaScript)
- **CSS3** (Flexbox, responsive design, custom card styling)
- **JavaScript (ES6+)** (`async/await`, Fetch API, ES Modules, DOM Manipulation)