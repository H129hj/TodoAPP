const urlAPI = "http://localhost:3000"

const form = document.querySelector("#todo-form")
const input = document.querySelector("#todo-input")
const list = document.querySelector("#todo-list")

form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (input.value === '') return
    createTodo(input.value)
    input.value = ''
})

function getAllTodos() {
    fetch(urlAPI + "/todos")
    .then(res => {
        if (!res.ok) throw new Error('Erreur de recuperation')
        return res.json()
    })
    .then(data => afficherTodos(data.todos))
    .catch(err => {
        console.error('Error fetching todos : ', err)
        alert(err.message)
    })
}

function createTodo(title) {
    fetch(urlAPI + "/todos", {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({title: title})
    })
    .then(res => {
        if (!res.ok) throw new Error('Erreur de creation')
        return res.json()
    })
    .then(() => getAllTodos())
    .catch(err => {
        console.error('Error creating todo : ', err)
        alert(err.message)
    })
}

function updateTodo(id, body) {
    fetch(urlAPI + "/todos/" + id, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(body)
    })
    .then(res => {
        if (!res.ok) throw new Error('Erreur de modification')
        return res.json()
    })
    .then(() => getAllTodos())
    .catch(err => {
        console.error('Error updating todo : ', err)
        alert(err.message)
    })
}

function deleteTodo(id) {
    fetch(urlAPI + "/todos/" + id, {method: 'DELETE'})
    .then(res => {
        if (!res.ok) throw new Error('Erreur de suppression')
        return res.json()
    })
    .then(() => getAllTodos())
    .catch(err => {
        console.error('Error deleting todo : ', err)
        alert(err.message)
    })
}

function afficherTodos(todos) {
    list.innerHTML = ''

    todos.forEach(todo => {
        const li = document.createElement('li')
        if (todo.completed) li.classList.add('done')

        //checkbox pour marquer comme fait
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = todo.completed
        checkbox.addEventListener('change', () => {
            updateTodo(todo.id, {completed: checkbox.checked})
        })

        //titre de la tache
        const span = document.createElement('span')
        span.textContent = todo.title

        //bouton modifier
        const editBtn = document.createElement('button')
        editBtn.textContent = 'Modifier'
        editBtn.addEventListener('click', () => {
            const newTitle = prompt('Nouveau titre :', todo.title)
            if (newTitle) {
                updateTodo(todo.id, {title: newTitle})
            }
        })

        //bouton supprimer
        const delBtn = document.createElement('button')
        delBtn.textContent = 'X'
        delBtn.addEventListener('click', () => deleteTodo(todo.id))

        li.appendChild(checkbox)
        li.appendChild(span)
        li.appendChild(editBtn)
        li.appendChild(delBtn)
        list.appendChild(li)
    })
}

getAllTodos()
