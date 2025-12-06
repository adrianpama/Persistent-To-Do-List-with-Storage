const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function displayTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text;
        if (task.completed) li.classList.add('completed');

        // Toggle completion
        li.addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        });

        // Delete button
        const deleteBtn = document.createElement('span');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
}

// Add new task
addBtn.addEventListener('click', () => {
    const text = todoInput.value.trim();
    if (text === '') return;

    tasks.push({ text, completed: false });
    saveTasks();
    displayTasks();
    todoInput.value = '';
});

// Allow Enter key to add task
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
});

// Initial display
displayTasks();
