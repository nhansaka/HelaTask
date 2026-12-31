// 1. Get HTML elements
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const categorySelect = document.getElementById('categorySelect');
const prioritySelect = document.getElementById('prioritySelect');
const taskList = document.getElementById('taskList');

const pendingCountEl = document.getElementById('pendingCount');
const completedCountEl = document.getElementById('completedCount');
const totalCountEl = document.getElementById('totalCount');

// 2. Load tasks from LocalStorage (or start with an empty list)
let tasks = JSON.parse(localStorage.getItem('helaTasks')) || [];

// 3. Save tasks to LocalStorage
function saveTasks() {
  localStorage.setItem('helaTasks', JSON.stringify(tasks));
}

// 4. Show tasks and update dashboard numbers
function renderTasks() {
  taskList.innerHTML = '';

  let pending = 0;
  let completed = 0;

  if (tasks.length === 0) {
    taskList.innerHTML = '<li class="empty-state">No tasks yet. Add one above!</li>';
  }

  tasks.forEach((task) => {
    if (task.completed) {
      completed++;
    } else {
      pending++;
    }

    const li = document.createElement('li');
    li.className = task.completed ? 'task-item completed' : 'task-item';

    li.innerHTML = `
      <div class="task-info">
        <span class="task-title"></span>
        <span class="task-meta">
          <span>${task.category}</span> •
          <span class="priority-badge priority-${task.priority}">${task.priority}</span>
        </span>
      </div>
      <div class="task-actions">
        <button class="btn-done ${task.completed ? 'btn-undo' : ''}" onclick="toggleTask(${task.id})">
          ${task.completed ? 'Undo' : 'Done'}
        </button>
        <button class="btn-delete" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    // Safely insert the task title as plain text
    li.querySelector('.task-title').textContent = task.title;

    taskList.appendChild(li);
  });

  // Update dashboard counts
  pendingCountEl.textContent = pending;
  completedCountEl.textContent = completed;
  totalCountEl.textContent = tasks.length;
}

// 5. Add a new task
taskForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const title = taskInput.value.trim();
  if (!title) return;

  const newTask = {
    id: Date.now(),
    title: title,
    category: categorySelect.value,
    priority: prioritySelect.value,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskForm.reset();
});

// 6. Mark task as Done or Undo
function toggleTask(id) {
  tasks.forEach((task) => {
    if (task.id === id) {
      task.completed = !task.completed;
    }
  });
  saveTasks();
  renderTasks();
}

// 7. Delete a task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

// Show saved tasks when page loads
renderTasks();
