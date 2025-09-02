const todoInput = document.querySelector('.todo-input');
const todobutton = document.querySelector('.todo-button');
const todoList = document.querySelector('.todo-list');
const filterOption = document.querySelector(".filter-todo");

// ecouteur
todobutton.addEventListener("click", addTodo);
todoList.addEventListener("click", deleteCheck);
filterOption.addEventListener("change", filterTodo);

// les fonctions
function addTodo(event){
    event.preventDefault();
    // une todo div
    const todoDiv = document.createElement('div');
    todoDiv.classList.add('todo');
    const newTodo = document.createElement('li');
    newTodo.innerText = todoInput.value;
    newTodo.classList.add("todo-item");
    todoDiv.appendChild(newTodo);

    // bouton check
    const completeButton = document.createElement('button');
    completeButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><polyline points="352 176 217.6 336 160 272" style="fill:none;stroke:#000;stroke-linecap:round;stroke-linejoin:round;stroke-width:82px"/><rect x="84" y="84" width="0" height="0" rx="88" ry="88" style="fill:none;stroke:#000;stroke-linejoin:round;stroke-width:82px"/></svg>';
    completeButton.classList.add('complete-btn');
    todoDiv.appendChild(completeButton);

    // btn supprimer
    const trashButton = document.createElement('button');
    trashButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><path d="M296,64H216a7.91,7.91,0,0,0-8,8V96h96V72A7.91,7.91,0,0,0,296,64Z" style="fill:none"/><path d="M432,96H336V72a40,40,0,0,0-40-40H216a40,40,0,0,0-40,40V96H80a16,16,0,0,0,0,32H97L116,432.92c1.42,26.85,22,47.08,48,47.08H348c26.13,0,46.3-19.78,48-47L415,128h17a16,16,0,0,0,0-32ZM192.57,416H192a16,16,0,0,1-16-15.43l-8-224a16,16,0,1,1,32-1.14l8,224A16,16,0,0,1,192.57,416ZM272,400a16,16,0,0,1-32,0V176a16,16,0,0,1,32,0ZM304,96H208V72a7.91,7.91,0,0,1,8-8h80a7.91,7.91,0,0,1,8,8Zm32,304.57A16,16,0,0,1,320,416h-.58A16,16,0,0,1,304,399.43l8-224a16,16,0,1,1,32,1.14Z"/></svg>';
    trashButton.classList.add('trash-btn');
    todoDiv.appendChild(trashButton);

    // ajouter notre todo a la todolist
    todoList.appendChild(todoDiv);
    todoInput.value = '';
}

function deleteCheck(e) {
    // Cherche le bouton ou son parent le plus proche avec la classe .trash-btn
    const trashBtn = e.target.closest(".trash-btn");
    const completeBtn = e.target.closest(".complete-btn");

    if (trashBtn) {
        const todo = trashBtn.closest(".todo");
        todo.classList.add("fall");
        todo.addEventListener('transitionend', ()=>{
        if (todo) {
            // removeLocalTodos(todo); // si tu utilises LocalStorage
            todo.remove();
        }
        });
    }
    if (completeBtn) {
        const todo = completeBtn.closest(".todo");
        todo.classList.toggle("completed");
    }
}

// function filterTodo(e){
//     const todos = todoList.childNodes;
//     todos.forEach(function(todo){
//         switch(e.target.value){
//             case "all":
//             todo.style.display = "flex";
//             break;
//             case "completed":
//                 if(todo.classList.contains("completed")){
//                     todo.style.display = "flex";
//                 }else{
//                     todo.style.display = "none";
//                 }
//             break;
//             case "uncompleted":
//                 if(!todo.classList.contains("completed")){
//                     todo.style.display = "flex";
//                 }else{
//                     todo.style.display = "none";
//                 }
//             break;
//         }
//     });
// }

function filterTodo(e) {
    const todos = todoList.childNodes;

    todos.forEach(todo => {
        // S'assurer que l'élément est un noeud HTML (évite les textNodes)
        if (todo.nodeType === 1) {
            const isCompleted = todo.classList.contains("completed");

            switch (e.target.value) {
                case "all":
                    todo.style.display = "flex";
                    break;

                case "completed":
                    todo.style.display = isCompleted ? "flex" : "none";
                    break;

                case "uncompleted":
                    todo.style.display = !isCompleted ? "flex" : "none";
                    break;
            }
        }
    });
}
 