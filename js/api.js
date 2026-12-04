export async function fetchTasks() {
  const response = await fetch("https://dummyjson.com/todos?limit=10");

  if (!response.ok) {
    throw new Error("Server error");
  }

  const data = await response.json();
  const list = [];

  for (let i = 0; i < data.todos.length; i++) {
    list.push({
      id: data.todos[i].id,
      title: data.todos[i].todo,
      completed: data.todos[i].completed,
    });
  }

  return list;
}