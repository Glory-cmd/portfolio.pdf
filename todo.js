const todoInput = document.getElementById('todo-input');
const todoBtn = document.getElementById('todo-btn');
const todoList = document.getElementById('todo-list');

let listItems = JSON.parse(localStorage.getItem('my_todo_list')) || [];

function render() {
    localStorage.setItem('my_todo_list', JSON.stringify(listItems));
    todoList.innerHTML = '';
    
    listItems.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item}</span>
            <button onclick="deleteItem(${index})">Supprimer</button>
        `;
        todoList.appendChild(li);
    });
}

todoBtn.addEventListener('click', () => {
    const value = todoInput.value.trim();
    if (value !== '') {
        listItems.push(value);
        todoInput.value = '';
        render();
    }
});

window.deleteItem = function(index) {
    listItems.splice(index, 1);
    render();
};

render();