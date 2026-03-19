const input = document.getElementById('task-input');
const addBtn = document.getElementById('agregar-btn');
const taskList = document.getElementById('task-list');

function addTask() {
    const taskValue = input.value.trim();

    if (taskValue === "") {
        alert("Por favor, escribe una tarea.");
        return;
    }

    const li = document.createElement('li');

    li.innerHTML = `
        <span>${taskValue}</span>
        <div class="buttons">
            <button class="complete-btn">V</button>
            <button class="delete-btn">X</button>
        </div>`;

    li.querySelector('.complete-btn').onclick = function() {
        li.classList.toggle('completed');
    };

    li.querySelector('.delete-btn').onclick = function() {
        li.remove();
    };

    taskList.appendChild(li);

    input.value = "";
    input.focus();
}

addBtn.addEventListener('click', addTask);