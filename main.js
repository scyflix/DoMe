const taskInput = document.getElementById("taskInput");
const createTaskBtn = document.getElementById("createTask");
const createdTasks = document.getElementById("createdTasks");

const savedTask = JSON.parse(localStorage.getItem("taskSaver")) || [];

savedTask.forEach((task) => {
  const taskLabelContainer = document.createElement("div");
  taskLabelContainer.classList.add("taskLabelContainer");

  const taskLabel = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("deleteBtn");
  deleteBtn.innerHTML = `<svg
  class="icon-bin"
  viewBox="0 0 64 64"
  xmlns="http://www.w3.org/2000/svg"
>
  <rect x="20" y="18" width="24" height="36" rx="2" />
  <rect x="18" y="14" width="28" height="4" />
  <rect x="26" y="10" width="12" height="4" />
  <line x1="26" y1="22" x2="26" y2="50" />
  <line x1="32" y1="22" x2="32" y2="50" />
  <line x1="38" y1="22" x2="38" y2="50" />
</svg>
`;
  taskLabel.append(checkbox, task);
  taskLabelContainer.append(taskLabel, deleteBtn);
  createdTasks.prepend(taskLabelContainer);
});

createTaskBtn.addEventListener("click", () => {
  const taskInputText = taskInput.value.trim();
  if (!taskInputText) {
    alert("Please type a task");
    return;
  }
  const taskLabelContainer = document.createElement("div");
  taskLabelContainer.classList.add("taskLabelContainer");

  const taskLabel = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("deleteBtn");
  deleteBtn.innerHTML = `<svg
  class="icon-bin"
  viewBox="0 0 64 64"
  xmlns="http://www.w3.org/2000/svg"
>
  <rect x="20" y="18" width="24" height="36" rx="2" />
  <rect x="18" y="14" width="28" height="4" />
  <rect x="26" y="10" width="12" height="4" />
  <line x1="26" y1="22" x2="26" y2="50" />
  <line x1="32" y1="22" x2="32" y2="50" />
  <line x1="38" y1="22" x2="38" y2="50" />
</svg>
`;
  taskLabel.append(checkbox, taskInputText);
  taskLabelContainer.append(taskLabel, deleteBtn);
  createdTasks.prepend(taskLabelContainer);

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

const createdTaskCheckbox = document.querySelectorAll("#createdTasks input");
const completedTasks = document.getElementById("completedTasks");
createdTaskCheckbox.forEach((checkbox) => {
  checkbox.addEventListener("click", () => {
    const taskLabelContainer = checkbox.closest(".taskLabelContainer");

    completedTasks.append(taskLabelContainer);
  });
});

const deleteBtn = document.querySelectorAll(".deleteBtn");

deleteBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    const taskEl = btn.closest(".taskLabelContainer");
    const taskText = taskEl.querySelector("label").innerText.trim();

    let tasks = JSON.parse(localStorage.getItem("taskSaver")) || [];

    tasks = tasks.filter((t) => t !== taskText);

    localStorage.setItem("taskSaver", JSON.stringify(tasks));

    taskEl.remove();
  });
});
