let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const categorySelect = document.getElementById("categorySelect");
  const dueDateInput = document.getElementById("dueDateInput");
  const prioritySelect = document.getElementById("prioritySelect");

  const taskText = taskInput.value.trim();
  const category = categorySelect.value;
  const dueDate = dueDateInput.value;
  const priority = prioritySelect.value;

  if (taskText === "") return;

  const task = {
    id: Date.now(),
    text: taskText,
    category: category,
    dueDate: dueDate,
    priority: priority,
    completed: false
  };

  tasks.push(task);
  taskInput.value = "";
  dueDateInput.value = "";
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  const filterCategory = document.getElementById("filterCategory").value;

  taskList.innerHTML = "";

  const filteredTasks = tasks.filter(task => 
    filterCategory === "All" || task.category === filterCategory
  );

  filteredTasks.forEach(task => {
    const taskItem = document.createElement("div");
    taskItem.className = `task-item category-${task.category} ${task.completed ? "completed" : ""}`;

    taskItem.innerHTML = `
      <div>
        <span onclick="toggleComplete(${task.id})" style="cursor:pointer;">
          ${task.text} (${task.category})
        </span><br>
        Due: ${task.dueDate} | 
        <span class="priority priority-${task.priority.toLowerCase()}">${task.priority}</span>
      </div>
      <div class="actions">
        <button onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskList.appendChild(taskItem);
  });
}

function toggleComplete(id) {
  tasks = tasks.map(task => 
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function filterTasks() {
  renderTasks();
}

// Initial render
renderTasks();