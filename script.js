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
        list.appendChild(li);
    });
    document.getElementById("summary").textContent =
        "Total: " + tasks.length +
        " | Pending: " + tasks.filter(t => !t.completed).length +
        " | Completed: " + tasks.filter(t => t.completed).length;
}
 
displayTasks();
