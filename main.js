const taskInput = document.getElementById("taskInput");
const createTaskBtn = document.getElementById("createTask");
const createdTasks = document.getElementById("createdTasks");

const savedTask = JSON.parse(localStorage.getItem("taskSaver")) || [];

savedTask.forEach((task) => {
  const taskLabel = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  taskLabel.appendChild(checkbox);
  taskLabel.append(task);

  createdTasks.prepend(taskLabel);
});

createTaskBtn.addEventListener("click", () => {
  const taskInputText = taskInput.value.trim();
  if (!taskInputText) {
    alert("Please type a task");
    return;
  }
  const taskLabel = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  taskLabel.appendChild(checkbox);
  taskLabel.append(taskInputText);

  createdTasks.prepend(taskLabel);

  savedTask.push(taskInputText);

  localStorage.setItem("taskSaver", JSON.stringify(savedTask));

  taskInput.value = "";
  window.location.reload();
});

const deleteTasks = document.getElementById("deleteTasks");
deleteTasks.addEventListener("click", () => {
  const confirmAction = confirm("Are you sure? All tasks will be deleted");
  if (!confirmAction) return;
  localStorage.removeItem("taskSaver");
  window.location.reload();
});

const createdTasklabel = document.querySelectorAll("#createdTasks label");
const completedTasks = document.getElementById("completedTasks");

createdTasklabel.forEach((label) => {
  label.addEventListener("click", () => {
    completedTasks.prepend(label);
  });
});
