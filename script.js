const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const completedCount = document.getElementById('completedCount');
const totalCount = document.getElementById('totalCount');
const progressFill = document.getElementById('progressFill');
const emptyState = document.getElementById('emptyState');
const filterButtons = document.querySelectorAll('.filter-btn');

const STORAGE_KEY = 'tasks';
let currentFilter = 'all';

function getTasks() {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
}

function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getCompletedCount() {
    return getTasks().filter(t => t.completed).length;
}

function getTotalCount() {
    return getTasks().length;
}

function updateStats() {
    const completed = getCompletedCount();
    const total = getTotalCount();

    completedCount.textContent = completed;
    totalCount.textContent = total;

    const percentage = total === 0 ? 0 : (completed / total) * 100;
    progressFill.style.width = percentage + '%';
}

function getFilteredTasks() {
    const tasks = getTasks();

    switch(currentFilter) {
        case 'pending':
            return tasks.filter(t => !t.completed);
        case 'completed':
            return tasks.filter(t => t.completed);
        case 'all':
        default:
            return tasks;
    }
}

function renderTask(task) {
    const taskItem = document.createElement('li');
    taskItem.className = 'task-item';
    taskItem.dataset.taskId = task.id;
    taskItem.dataset.status = task.completed ? 'completed' : 'pending';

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
        updateStats();
    });

    const taskTextSpan = document.createElement('span');
    taskTextSpan.className = 'task-text';
    taskTextSpan.textContent = task.text;

    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'task-buttons';

    const editButton = document.createElement('button');
    editButton.className = 'task-edit';
    editButton.textContent = 'Editar';
    editButton.addEventListener('click', function() {
        showEditModal(task.id, task.text);
    });

    const deleteButton = document.createElement('button');
    deleteButton.className = 'task-delete';
    deleteButton.textContent = 'Eliminar';
    deleteButton.addEventListener('click', function() {
        deleteTask(task.id);
        taskItem.remove();
        updateStats();
        applyFilter(currentFilter);
    });

    buttonsContainer.appendChild(editButton);
    buttonsContainer.appendChild(deleteButton);

    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskTextSpan);
    taskItem.appendChild(buttonsContainer);

    taskList.appendChild(taskItem);
}

function displayTasks(tasks) {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');
        tasks.forEach(task => renderTask(task));
    }
}

function applyFilter(filterType) {
    currentFilter = filterType;
    const filteredTasks = getFilteredTasks();
    displayTasks(filteredTasks);

    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filterType) {
            btn.classList.add('active');
        }
    });
}

function loadTasks() {
    updateStats();
    applyFilter('all');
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

    updateStats();
    applyFilter(currentFilter);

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

function updateTaskText(taskId, newText) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.text = newText;
        saveTasks(tasks);
        const taskElement = document.querySelector(`[data-task-id="${taskId}"] .task-text`);
        if (taskElement) {
            taskElement.textContent = newText;
        }
    }
}

function deleteTask(taskId) {
    const tasks = getTasks();
    const filteredTasks = tasks.filter(t => t.id !== taskId);
    saveTasks(filteredTasks);
}

function showEditModal(taskId, currentText) {
    const modal = document.createElement('div');
    modal.className = 'edit-modal';

    const modalContent = document.createElement('div');
    modalContent.className = 'edit-modal-content';

    const title = document.createElement('h2');
    title.textContent = 'Editar Tarea';

    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    input.placeholder = 'Ingresa el nuevo texto de la tarea';

    const buttonsDiv = document.createElement('div');
    buttonsDiv.className = 'edit-modal-buttons';

    const saveButton = document.createElement('button');
    saveButton.className = 'edit-modal-save';
    saveButton.textContent = 'Guardar';
    saveButton.addEventListener('click', function() {
        const newText = input.value.trim();
        if (newText === '') {
            alert('Por favor ingresa un texto para la tarea.');
            return;
        }
        updateTaskText(taskId, newText);
        document.body.removeChild(modal);
    });

    const cancelButton = document.createElement('button');
    cancelButton.className = 'edit-modal-cancel';
    cancelButton.textContent = 'Cancelar';
    cancelButton.addEventListener('click', function() {
        document.body.removeChild(modal);
    });

    buttonsDiv.appendChild(saveButton);
    buttonsDiv.appendChild(cancelButton);

    modalContent.appendChild(title);
    modalContent.appendChild(input);
    modalContent.appendChild(buttonsDiv);

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    input.focus();
    input.select();

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });

    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            saveButton.click();
        }
    });

    input.addEventListener('keypress', function(e) {
        if (e.key === 'Escape') {
            cancelButton.click();
        }
    });
}

addButton.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        applyFilter(this.dataset.filter);
    });
});

loadTasks();
