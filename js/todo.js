let todoList =  JSON.parse(localStorage.getItem('todoList'))
|| [
    {
        name:'wake up at 6 am',
        dueDate: '05-08-2025'
    }
]

renderTodo();

function addTodo(){
    const nameInput = document.querySelector('.js-name-input')
    const name = nameInput.value;
    const dueDateInput = document.querySelector('.js-due-date-input');
    const dueDate = dueDateInput.value;
    todoList.push({
        name,
        dueDate
    });
    localStorage.setItem('todoList',JSON.stringify(todoList));
    nameInput.value = ''
    renderTodo();
    
}

function renderTodo(){
    let todo = '';
    todoList.forEach(function(todoObj){
        const { name,dueDate } = todoObj;
        const todoHTML = 
        `
        <div>${name}</div>
        <div> ${dueDate} </div>
        <button 
        class="delete-todo-button"
        ">Delete</button>
        `;
        todo += todoHTML;
    });
    document.querySelector('.js-todo-list').innerHTML= todo; 
    
    document.querySelectorAll('.delete-todo-button').forEach((deleteButton,index)=>{
        deleteButton.addEventListener('click',()=>{
            todoList.splice(index,1);
        localStorage.setItem('todoList',JSON.stringify(todoList))
        renderTodo();
        })
    })
}

document.querySelector('.add-todo-button').addEventListener('click',()=>{
    addTodo()
    const addButton = document.querySelector('.add-todo-button');
  addButton.innerText = 'Added';
  setTimeout(() => {
    addButton.innerText = 'Add';
  }, 1000);
 })

document.querySelector('.js-name-input').addEventListener('keydown',(event)=>{
    if(event.key === 'Enter'){
        addTodo();
    }
})

document.querySelector('.js-due-date-input').addEventListener('keydown',(event)=>{
    if(event.key === 'Enter'){
        addTodo();
    }
})

