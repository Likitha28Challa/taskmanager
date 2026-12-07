let tasks = [];
 
function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value.trim() === "") {
        alert("Please enter a task");
        return;
    }
    tasks.push({ title: input.value.trim(), completed: false });
    input.value = "";
    displayTasks();
}
 
function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";
    tasks.forEach((task, index) => {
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
        displayTasks();
    }
}
function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}
