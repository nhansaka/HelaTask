// 1. HTML Elements ටික අල්ලගන්නවා
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const categorySelect = document.getElementById('categorySelect');
const prioritySelect = document.getElementById('prioritySelect');
const taskList = document.getElementById('taskList');

const pendingCountEl = document.getElementById('pendingCount');
const completedCountEl = document.getElementById('completedCount');
const totalCountEl = document.getElementById('totalCount');

// 2. LocalStorage එකෙන් පරණ tasks ගන්නවා (නැත්නම් හිස් array එකක්)
let tasks = JSON.parse(localStorage.getItem('helaTasks')) || [];

// 3. Tasks ටික LocalStorage එකේ save කරනවා
function saveTasks() {
  localStorage.setItem('helaTasks', JSON.stringify(tasks));
}

// 4. Tasks සහ Dashboard numbers update කරන function එක
function renderTasks() {
  taskList.innerHTML = '';

  let pending = 0;
  let completed = 0;

  tasks.forEach((task) => {
    if (task.completed) {
      completed++;
    } else {
      pending++;
    }

    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;

    li.innerHTML = `
      <div class="task-info">
        <span class="task-title">${task.title}</span>
        <span class="task-meta">${task.category} • ${task.priority}</span>
      </div>
      <div class="task-actions">
        <button type="button" onclick="toggleTask(${task.id})">
          ${task.completed ? 'Undo' : 'Done'}
        </button>
        <button type="button" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  // Dashboard counts update කරනවා
  pendingCountEl.textContent = pending;
  completedCountEl.textContent = completed;
  totalCountEl.textContent = tasks.length;
}

// 5. අලුත් Task එකක් Add කිරීම
taskForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const newTask = {
    id: Date.now(),
    title: taskInput.value.trim(),
    category: categorySelect.value,
    priority: prioritySelect.value,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskForm.reset();
});

// 6. Task එක Done / Undo කිරීම
function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// 7. Task එක Delete කිරීම
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

// Page එක load වෙද්දි tasks පෙන්නනවා
renderTasks();
