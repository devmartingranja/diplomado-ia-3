const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const STORAGE_KEY = 'tasks';

function getTasks() {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
}

function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTask(task) {
    const taskItem = document.createElement('li');
    taskItem.className = 'task-item';
    taskItem.dataset.taskId = task.id;

    if (task.completed) {
        taskItem.classList.add('completed');
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', function() {
        taskItem.classList.toggle('completed');
        updateTaskStatus(task.id, checkbox.checked);
    });

    const taskTextSpan = document.createElement('span');
    taskTextSpan.className = 'task-text';
    taskTextSpan.textContent = task.text;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'task-delete';
    deleteButton.textContent = 'Eliminar';
    deleteButton.addEventListener('click', function() {
        deleteTask(task.id);
        taskItem.remove();
    });

    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskTextSpan);
    taskItem.appendChild(deleteButton);

    taskList.appendChild(taskItem);
}

function loadTasks() {
    const tasks = getTasks();
    taskList.innerHTML = '';
    tasks.forEach(task => renderTask(task));
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Por favor escribe una tarea antes de agregarla.');
        return;
    }

    const tasks = getTasks();
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasks(tasks);
    renderTask(newTask);

    taskInput.value = '';
    taskInput.focus();
}

function updateTaskStatus(taskId, completed) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = completed;
        saveTasks(tasks);
    }
}

function deleteTask(taskId) {
    const tasks = getTasks();
    const filteredTasks = tasks.filter(t => t.id !== taskId);
    saveTasks(filteredTasks);
}

addButton.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

loadTasks();
