let tasks = [];
let currentFilter = "all";

function setFilter(filter) {
    currentFilter = filter;
    displayTasks();
}

 
function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value.trim() === "") {
        alert("Please enter a task");
        return;
    }
    tasks.push({ title: input.value.trim(), completed: false });
    input.value = "";
    saveTasks();
    displayTasks();
}
 
function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";
    tasks.forEach((task, index) => {

        if (currentFilter === "pending" && task.completed) return;
        if (currentFilter === "completed" && !task.completed) return;
 
        let li = document.createElement("li");
        let title = document.createElement("span");
        title.textContent = task.title;
        li.appendChild(title);
        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editTask(index);
        li.appendChild(editButton);
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteTask(index);
        li.appendChild(deleteButton);
        let completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.onclick = () => completeTask(index);
        li.appendChild(completeButton);
        if (task.completed) {
            title.classList.add("completed");
        }

        list.appendChild(li);
    });
    document.getElementById("summary").textContent =
        "Total: " + tasks.length +
        " | Pending: " + tasks.filter(t => !t.completed).length +
        " | Completed: " + tasks.filter(t => t.completed).length;
}
 
displayTasks();
function editTask(index) {
    let newTitle = prompt("Edit task:", tasks[index].title);
    if (newTitle !== null && newTitle.trim() !== "") {
        tasks[index].title = newTitle.trim();
        saveTasks();
        displayTasks();
    }
}
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

async function loadTasks() {
    let response = await fetch("/api/tasks");
    tasks = await response.json();
    displayTasks();
}
async function saveTasks() {
    await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tasks)
    });
}
