let score = 0;
let tasks = [];
let filterMode = 'all'; // все задачи по умолчанию

// Загрузка данных при запуске
window.onload = () => {
    loadTasks();
    loadScore();
    renderTasks();
};

// Добавление задачи
function addTask() {
    const taskInput = document.getElementById('taskInput');
    const prioritySelect = document.getElementById('prioritySelect');

    const text = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (text === '') {
        alert('Пожалуйста, введите задачу');
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        priority: priority,
        completed: false,
        important: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    taskInput.value = '';
}

// Обновление отображения задач по текущему фильтру
function renderTasks() {
    const ul = document.getElementById('taskList');
    ul.innerHTML = '';

    let filteredTasks = [];
    if (filterMode === 'all') {
        filteredTasks = tasks;
    } else if (filterMode === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (filterMode === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.dataset.id = task.id;
        li.className = `${task.priority} ${task.completed ? 'completed' : ''} ${task.important ? 'important' : ''}`;

        // Стиль важной задачи
        if (task.important) {
            li.classList.add('important');
        }

        // Текст задачи
        const spanText = document.createElement('span');
        spanText.className = 'task-text';
        spanText.textContent = task.text;
        if (task.completed) {
            spanText.style.textDecoration = 'line-through';
        }

        li.appendChild(spanText);

        // Кнопки
        const btnContainer = document.createElement('div');
        btnContainer.className = 'task-buttons';

        // Кнопка выполнить/отменить выполнение
        const completeBtn = document.createElement('button');
        completeBtn.textContent = task.completed ? '↺' : '✓';
        completeBtn.title = task.completed ? 'Отметить как невыполненное' : 'Отметить как выполненное';
        completeBtn.onclick = () => toggleComplete(task.id);
        btnContainer.appendChild(completeBtn);

        // Кнопка редактировать
        const editBtn = document.createElement('button');
        editBtn.textContent = '✎';
        editBtn.title = 'Редактировать';
        editBtn.onclick = () => editTask(task.id);
        btnContainer.appendChild(editBtn);

        // Кнопка важности +/-
        const importantBtn = document.createElement('button');
        importantBtn.textContent = task.important ? '⭐' : '☆';
        importantBtn.title = task.important ? 'Убрать важность' : 'Отметить как важное';
        importantBtn.onclick = () => toggleImportant(task.id);
        btnContainer.appendChild(importantBtn);

        // Кнопка удаления
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '🗑';
        deleteBtn.title = 'Удалить';
        deleteBtn.onclick = () => deleteTask(task.id);
        btnContainer.appendChild(deleteBtn);

        li.appendChild(btnContainer);
        ul.appendChild(li);
    });
    updateScoreDisplay();
}

// Загрузка задач из localStorage
function loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        tasks = JSON.parse(saved);
    }
}

// Сохранение задач
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Обновление счёта
function loadScore() {
    const savedScore = localStorage.getItem('score');
    if (savedScore) {
        score = parseInt(savedScore, 10);
    }
}

function updateScoreDisplay() {
    document.getElementById('score').textContent = score;
    localStorage.setItem('score', score);
}

// Помечает задачу как выполненную или невыполненную
function toggleComplete(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        if (task.completed) {
            score++;
        } else {
            score--;
        }
        saveTasks();
        renderTasks();
        updateScoreDisplay();
    }
}

// Удаляет задачу
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

// Редактировать задачу
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        const newText = prompt('Редактировать задачу:', task.text);
        if (newText !== null && newText.trim() !== '') {
            task.text = newText.trim();
            saveTasks();
            renderTasks();
        }
    }
}

// Помечает задачу как важную
function toggleImportant(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.important = !task.important;
        saveTasks();
        renderTasks();
    }
}

// Удаляет выполненные задачи
function clearCompleted() {
    tasks = tasks.filter(t => !t.completed);
    saveTasks();
    renderTasks();
}

// Фильтры
function showAll() {
    filterMode = 'all';
    renderTasks();
}
function showActive() {
    filterMode = 'active';
    renderTasks();
}
function showCompleted() {
    filterMode = 'completed';
    renderTasks();
}