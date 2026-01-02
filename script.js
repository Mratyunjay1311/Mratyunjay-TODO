let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span style="text-decoration:${task.done ? "line-through" : "none"}">
        ${task.text}
      </span>
      <button onclick="toggle(${index})">✔</button>
      <button onclick="removeTask(${index})">❌</button>
    `;

    list.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value) return;

  tasks.push({ text: input.value, done: false });
  input.value = "";
  render();
}

function toggle(index) {
  tasks[index].done = !tasks[index].done;
  render();
}

function removeTask(index) {
  tasks.splice(index, 1);
  render();
}

render();
