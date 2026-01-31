const tasks = [];
function task(id, title, completed, time) {
    this.id = id;
    this.title = title;
    this.completed = completed;
    this.time = time;
}
let taskId = 0;
let currentFilter = 'all';

const addButton = document.querySelector(".container__input--button");
addButton.addEventListener('click', () => {
    taskId++;
    const inputText = document.querySelector('.container__input--text').value;
    const newTask = new task(
        taskId,
        inputText,
        false,
        new Date().toISOString()
    );
    console.log(newTask);
    tasks.push(newTask);
    document.querySelector('.container__input--text').value = '';
    renderAllTasks();
});

const list = document.getElementById("taskList");

function renderAllTasks() {
    while (list.firstChild) {
        list.removeChild(list.firstChild);
    }

    let tasksToRender = tasks;
    if (currentFilter === 'completed') {
        tasksToRender = tasks.filter(task => task.completed);
    } else if (currentFilter === 'pending') {
        tasksToRender = tasks.filter(task => !task.completed);
    }

    tasksToRender.forEach(task => renderTask(task));
}

function renderTask(task) {
    const li = document.createElement("li");
    li.setAttribute('data-task-id', task.id);

    const title = document.createElement("span");
    title.textContent = task.title;
    if (task.completed) {
        li.style.opacity = '0.6';
        title.style.textDecoration = 'line-through';
    }

    const editbtn = document.createElement("button");
    editbtn.textContent = "Edit";
    const markbtn = document.createElement("button");
    markbtn.textContent = task.completed ? "Retry" : "Mark as Completed";
    const deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";

    li.append(title, editbtn, markbtn, deletebtn);
    list.appendChild(li);

    editbtn.addEventListener('click', () => {
        const modal = document.getElementById("editModal");
        modal.classList.add("show");
        const modalInput = document.querySelector("#modalInput");
        modalInput.value = task.title;

        const save = document.querySelector("#saveBtn");
        const handleSave = () => {
            task.title = modalInput.value;
            title.textContent = task.title;
            modal.classList.remove("show");
            save.removeEventListener('click', handleSave);
        };
        save.addEventListener('click', handleSave);

        const cancel = document.querySelector("#cancelBtn");
        cancel.addEventListener('click', () => {
            modal.classList.remove("show");
            modalInput.value = '';
        });
    });

    markbtn.addEventListener('click', () => {
        task.completed = !task.completed;
        console.log(task);
        renderAllTasks();
    });

    deletebtn.addEventListener('click', () => {
        const index = tasks.findIndex(t => t.id === task.id);
        if (index !== -1) tasks.splice(index, 1);
        renderAllTasks();
    });
}

const allTasksBtn = document.querySelector("#alltask");
const completedBtn = document.querySelector("#completed");
const pendingBtn = document.querySelector("#pending");

allTasksBtn.addEventListener('click', () => {
    currentFilter = 'all';
    renderAllTasks();
});

completedBtn.addEventListener('click', () => {
    currentFilter = 'completed';
    renderAllTasks();
});

pendingBtn.addEventListener('click', () => {
    currentFilter = 'pending';
    renderAllTasks();
});

