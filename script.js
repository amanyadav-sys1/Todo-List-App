const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {
    list.innerHTML = "";
    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        if (todo.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${todo.text}</span>
            <div>
                <input type="checkbox" ${todo.completed ? "checked" : ""}>
                <span class="delete">❌</span>
            </div>
        `;

        // Toggle complete
        li.querySelector("input").addEventListener("change", () => {
            todo.completed = !todo.completed;
            saveTodos();
        });

        // Delete todo
        li.querySelector(".delete").addEventListener("click", () => {
            todos.splice(index, 1);
            saveTodos();
        });

        list.appendChild(li);
    });
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
}

addBtn.addEventListener("click", () => {
    if (input.value.trim() === "") return;

    todos.push({
        text: input.value,
        completed: false
    });

    input.value = "";
    saveTodos();
});

renderTodos();
