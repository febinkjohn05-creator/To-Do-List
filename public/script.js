const API = "http://localhost:5000/tasks";


// Load Tasks
async function loadTasks() {

    const response = await fetch(API);

    const tasks = await response.json();

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        taskList.innerHTML += `

        <div class="task">

            <h3 class="${task.completed ? "completed" : ""}">
                ${task.name}
            </h3>

            <p>${task.description}</p>

            <button onclick="toggleTask('${task._id}')">
                ${task.completed ? "Undo" : "Complete"}
            </button>

            <button onclick="deleteTask('${task._id}')">
                Delete
            </button>

        </div>
        `;
    });
}


// Add Task
async function addTask() {

    const name = document.getElementById("taskName").value;

    const description = document.getElementById("taskDescription").value;

    if (name === "") {
        alert("Please enter task name");
        return;
    }

    await fetch(API, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            description
        })
    });

    document.getElementById("taskName").value = "";
    document.getElementById("taskDescription").value = "";

    loadTasks();
}


// Toggle Complete
async function toggleTask(id) {

    await fetch(`${API}/${id}`, {
        method: "PUT"
    });

    loadTasks();
}


// Delete Task
async function deleteTask(id) {

    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}


loadTasks();