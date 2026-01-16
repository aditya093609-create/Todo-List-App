let todos = JSON.parse(localStorage.getItem("todos")) || [];
let editIndex = null; // tracks which todo is being edited

const todoList = document.getElementById("todoList");
const todoInput = document.getElementById("todoInput");
const reminderInput = document.getElementById("reminderInput");
const addBtn = document.getElementById("addBtn");

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        const textBox = document.createElement("div");

        const span = document.createElement("span");
        span.textContent = todo.text;

        if (todo.completed) {
            span.classList.add("completed");
        }

        span.onclick = () => toggleComplete(index);
        textBox.appendChild(span);

        if (todo.reminder) {
            const timer = document.createElement("div");
            timer.className = "timer";
            timer.id = `timer-${index}`;
            textBox.appendChild(timer);
            updateTimer(todo, index);
        }

        const actions = document.createElement("div");
        actions.className = "actions";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => startEdit(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTodo(index);

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(textBox);
        li.appendChild(actions);

        todoList.appendChild(li);
    });
}

/* ADD & UPDATE HANDLER */
function handleTodo() {
    const text = todoInput.value.trim();
    const reminder = reminderInput.value;

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    if (editIndex === null) {
        // ADD
        todos.push({
            text,
            completed: false,
            reminder,
            reminded: false
        });
    } else {
        // UPDATE
        todos[editIndex].text = text;
        todos[editIndex].reminder = reminder;
        todos[editIndex].reminded = false;
        editIndex = null;
        addBtn.textContent = "Add";
    }

    todoInput.value = "";
    reminderInput.value = "";

    saveTodos();
    renderTodos();
}

/* START INLINE EDIT */
function startEdit(index) {
    todoInput.value = todos[index].text;
    reminderInput.value = todos[index].reminder || "";
    editIndex = index;
    addBtn.textContent = "Update";
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

/* TIMER */
function updateTimer(todo, index) {
    const timerElement = document.getElementById(`timer-${index}`);
    if (!timerElement) return;

    const interval = setInterval(() => {
        const now = Date.now();
        const reminderTime = new Date(todo.reminder).getTime();
        const diff = reminderTime - now;

        if (diff <= 0) {
            timerElement.textContent = "⏰ Time's up!";
            clearInterval(interval);

            if (!todo.reminded) {
                alert("Reminder: " + todo.text);
                todos[index].reminded = true;
                saveTodos();
            }
            return;
        }

        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        timerElement.textContent = `⏳ ${h}h ${m}m ${s}s left`;
    }, 1000);
}

renderTodos();
