let taskId = 0;

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const priority = document.getElementById("priority").value;
  const text = taskInput.value.trim();
  if (text === "") return;


  const task = document.createElement("div");
  task.className = "task " + priority;
  task.id = "task-" + taskId++;


  const taskText = document.createElement("span");
  taskText.textContent = text;

  const btns = document.createElement("div");

  const moveInProgress = document.createElement("button");
  moveInProgress.textContent = "";
  moveInProgress.className = "move-btn";
  moveInProgress.onclick = () => document.getElementById("inprogress").appendChild(task);

 
  const moveDone = document.createElement("button");
  moveDone.textContent = "";
  moveDone.className = "move-btn";
  moveDone.onclick = () => document.getElementById("done").appendChild(task);

  const del = document.createElement("button");
  del.textContent = "";
  del.className = "delete-btn";
  del.onclick = () => task.remove();

  btns.appendChild(moveInProgress);
  btns.appendChild(moveDone);
  btns.appendChild(del);

  task.appendChild(taskText);
  task.appendChild(btns);

  document.getElementById("todo").appendChild(task);

  taskInput.value = "";
}

function searchTask() {
  const query = document.getElementById("searchTask").value.toLowerCase();
  document.querySelectorAll(".task").forEach(task => {
    const text = task.querySelector("span").textContent.toLowerCase();
    task.style.display = text.includes(query) ? "block" : "none";
  });
}

function clearSearch() {
  document.getElementById("searchTask").value = "";
  document.querySelectorAll(".task").forEach(task => {
    task.style.display = "block";
  });
}
