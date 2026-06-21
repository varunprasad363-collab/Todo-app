let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {

    const total = tasks.length;

    document.getElementById("totalTasks").textContent = total;

    const completed = tasks.filter(task => task.completed).length;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent =
        total - completed;

    let percentage = total === 0 ? 0 :
    Math.round((completed / total) * 100);

    document.getElementById("progressFill").style.width =
    percentage + "%";

    document.getElementById("progressText").innerText =
    percentage + "% Completed";
}
function renderTasks() {

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");
        li.className = "task";

       li.innerHTML = `
<div class="task-info">
    <span class="${task.completed ? "completed" : ""}">
        ${task.text}
    </span>
    <small>${task.date || ""}</small>
</div>

<div class="actions">

                <button onclick="toggleTask(${index})">
                    ${task.completed ? "↩️" : "✅"}
                </button>

                <button onclick="editTask(${index})">
                    ✏️
                </button>

                <button onclick="deleteTask(${index})">
                    🗑️
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

    updateStats();
}

function addTask() {

    const input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Enter a task!");
        return;
    }

   tasks.push({
    text: input.value,
    completed: false,
    date: new Date().toLocaleString()
});

    input.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

function editTask(index) {

    const updatedTask = prompt(
        "Edit Task",
        tasks[index].text
    );

    if (updatedTask !== null && updatedTask.trim() !== "") {

        tasks[index].text = updatedTask;

        saveTasks();
        renderTasks();
    }
}

function toggleTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function filterTasks(filter) {

    currentFilter = filter;

    renderTasks();
}

renderTasks();
document.getElementById("taskInput").addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});function clearAllTasks(){
    if(confirm("Delete all tasks?")){
        tasks = [];
        saveTasks();
        renderTasks();
    }
}function toggleTheme(){
    document.body.classList.toggle("dark-mode");

    let btn = document.getElementById("themeBtn");

    if(document.body.classList.contains("dark-mode")){
        btn.innerText = "☀️ Light Mode";
    }else{
        btn.innerText = "🌙 Dark Mode";
    }
}function updateDateTime(){

    const now = new Date();

    document.getElementById("clock").innerText =
    now.toLocaleTimeString();

    document.getElementById("date").innerText =
    now.toDateString();
}

setInterval(updateDateTime,1000);

updateDateTime();