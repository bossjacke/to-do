function addTask() {
  const taskInput = document.getElementById("taskInput");
  const prioritySelect = document.getElementById("fruit");
  const taskList = document.getElementById("taskList");

  const taskText = taskInput.value.trim();
  const priority = prioritySelect.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.className = getPriorityClass(priority);

  const span = document.createElement("span");
  span.textContent = `${taskText} (${getPriorityText(priority)})`;

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit-btn";
  editBtn.onclick = () => editTask(span, li, editBtn);

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = () => li.remove();

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
  prioritySelect.selectedIndex = 0;
}

function editTask(span, li, editBtn) {
  if (editBtn.textContent === "Edit") {
    const textOnly = span.textContent.split(" (")[0]; // remove priority part
    const input = document.createElement("input");
    input.type = "text";
    input.value = textOnly;
    input.className = "edit-input";

    li.insertBefore(input, span);
    li.removeChild(span);
    editBtn.textContent = "Save";
  } else {
    const input = li.querySelector(".edit-input");
    const updatedText = input.value.trim();
    if (updatedText === "") {
      alert("Task can't be empty.");
      return;
    }

    const priorityText = li.className.includes("low") ? "Low" :
                         li.className.includes("medium") ? "Medium" :
                         "High";

    const newSpan = document.createElement("span");
    newSpan.textContent = `${updatedText} (${priorityText})`;

    li.insertBefore(newSpan, input);
    li.removeChild(input);
    editBtn.textContent = "Edit";
  }
}

function getPriorityText(value) {
  switch (value) {
    case "apple":
      return "Low";
    case "banana":
      return "Medium";
    case "orange":
      return "High";
    default:
      return "";
  }
}

function getPriorityClass(value) {
  switch (value) {
    case "apple":
      return "low-priority";
    case "banana":
      return "medium-priority";
    case "orange":
      return "high-priority";
    default:
      return "";
  }
}
