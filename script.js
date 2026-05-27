let todos = JSON.parse(localStorage.getItem('todos')) || [];

function getImportanceClass(text) {
    if (text.includes("!!")) return "high";
    if (text.includes("!")) return "medium";
    return "low";
}

function renderTodos() {
    const list = document.querySelector('#todo-list');
    list.innerHTML = ""; 
    
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        const importanceClass = getImportanceClass(todo.text);
        
        li.className = importanceClass;
        li.innerHTML = `
            <span class="${todo.completed ? 'completed' : ''}">${todo.text}</span>
            <button onclick="toggleTodo(${index})">완료</button>
            <button onclick="editTodo(${index})">수정</button>
            <button onclick="deleteTodo(${index})">삭제</button>
        `;
        list.appendChild(li);
    });
}

document.querySelector('#add-btn').addEventListener('click', () => {
    const input = document.querySelector('#todo-input');
    if (input.value === "") return;
    todos.push({ text: input.value, completed: false });
    localStorage.setItem('todos', JSON.stringify(todos));
    input.value = "";
    renderTodos();
});

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

function editTodo(index) {
    const newText = prompt("할 일 수정:", todos[index].text);
    if (newText !== null && newText !== "") {
        todos[index].text = newText;
        localStorage.setItem('todos', JSON.stringify(todos));
        renderTodos();
    }
}

function deleteTodo(index) {
    todos.splice(index, 1);
    localStorage.setItem('todos', JSON.stringify(todos));
    renderTodos();
}

renderTodos();