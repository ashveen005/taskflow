// Get HTML elements
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const progressBar = document.getElementById("progress-bar");

// Get filter buttons
const allButton = document.getElementById("all-btn");
const pendingButton = document.getElementById("pending-btn");
const completedButton = document.getElementById("completed-btn");

// Load saved tasks from local storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Store current filter
let currentFilter = "all";

// Add a new task
taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskInput.focus();
});

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    // Filter pending tasks
    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(function (task) {
            return !task.completed;
        });
    }

    // Filter completed tasks
    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function (task) {
            return task.completed;
        });
    }

    // Loop through filtered tasks
    // Show message when no tasks are available
    if (filteredTasks.length === 0) {
        const emptyMessage = document.createElement("li");

        emptyMessage.className = "empty-message";

        if (tasks.length === 0) {
            emptyMessage.textContent =
                "No tasks yet. Add your first task!";
        } else if (currentFilter === "pending") {
            emptyMessage.textContent =
                "All tasks completed. Great job!";
        } else if (currentFilter === "completed") {
            emptyMessage.textContent =
                "No completed tasks yet.";
        }

        taskList.appendChild(emptyMessage);
    }
    filteredTasks.forEach(function (task) {
        const listItem = document.createElement("li");
        listItem.className = "task-item";

        // Create checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Complete " + task.text);

        // Handle checkbox change
        checkbox.addEventListener("change", function () {
            toggleTask(task.id);
        });

        // Create task text
        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.classList.add("completed");
        }

        // Create edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        // Handle edit button click
        editButton.addEventListener("click", function () {
            editTask(task.id);
        });

        // Create delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        // Handle delete button click
        deleteButton.addEventListener("click", function () {
            deleteTask(task.id);
        });

        // Add elements to list item
        listItem.appendChild(checkbox);
        listItem.appendChild(taskText);
        listItem.appendChild(editButton);
        listItem.appendChild(deleteButton);

        // Add list item to task list
        taskList.appendChild(listItem);
    });

    updateTaskCounter();
    updateFilterButtons();
}

// Update task counter and progress bar
function updateTaskCounter() {
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(function (task) {
        return task.completed;
    }).length;

    // Calculate completion percentage
    let percentage = 0;

    if (totalTasks > 0) {
        percentage = Math.round((completedTasks / totalTasks) * 100);
    }

    // Update progress bar
    progressBar.style.width = percentage + "%";

    // Update task counter
    taskCounter.textContent =
        `${completedTasks} of ${totalTasks} tasks completed (${percentage}%)`;
}

// Mark task as completed or pending
function toggleTask(id) {
    const task = tasks.find(function (task) {
        return task.id === id;
    });

    if (task) {
        task.completed = !task.completed;

        saveTasks();
        displayTasks();
    }
}

// Delete a task
function deleteTask(id) {
    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });

    saveTasks();
    displayTasks();
}

// Edit an existing task
function editTask(id) {
    const task = tasks.find(function (task) {
        return task.id === id;
    });

    if (task) {
        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText === null || updatedText.trim() === "") {
            return;
        }

        task.text = updatedText.trim();

        saveTasks();
        displayTasks();
    }
}

// Show all tasks
allButton.addEventListener("click", function () {
    currentFilter = "all";
    displayTasks();
});

// Show pending tasks
pendingButton.addEventListener("click", function () {
    currentFilter = "pending";
    displayTasks();
});

// Show completed tasks
completedButton.addEventListener("click", function () {
    currentFilter = "completed";
    displayTasks();
});

// Highlight selected filter
function updateFilterButtons() {
    allButton.classList.remove("active");
    pendingButton.classList.remove("active");
    completedButton.classList.remove("active");

    if (currentFilter === "all") {
        allButton.classList.add("active");
    }

    if (currentFilter === "pending") {
        pendingButton.classList.add("active");
    }

    if (currentFilter === "completed") {
        completedButton.classList.add("active");
    }
}

// Save tasks to local storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display saved tasks when page loads
displayTasks();