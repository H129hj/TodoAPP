const fs = require('fs')
const dataPath = __dirname + '/../data.json'

const getAllTodos = (req, res) => {
    const data = JSON.parse(fs.readFileSync(dataPath))
    res.status(200).json({
        message: 'Todos found',
        todos: data.todos
    })
}

const getTodoById = (req, res) => {
    const id = parseInt(req.params.id)
    const data = JSON.parse(fs.readFileSync(dataPath))
    const todo = data.todos.find(t => t.id === id)
    if (!todo) {
        res.status(404).json({
            message: 'Todo not found'
        })
    } else {
        res.status(200).json({
            message: 'Todo found',
            todo
        })
    }
}

const createTodo = (req, res) => {
    const title = req.body.title
    if (!title) {
        res.status(400).json({
            message: 'Title required'
        })
        return
    }
    const data = JSON.parse(fs.readFileSync(dataPath))
    //on genere un nouvel id a partir du dernier
    const lastId = data.todos.length > 0 ? data.todos[data.todos.length - 1].id : 0
    const newTodo = {
        id: lastId + 1,
        title: title,
        completed: false
    }
    data.todos.push(newTodo)
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
    res.status(201).json({
        message: 'Todo created',
        todo: newTodo
    })
}

const updateTodo = (req, res) => {
    const id = parseInt(req.params.id)
    const data = JSON.parse(fs.readFileSync(dataPath))
    const todo = data.todos.find(t => t.id === id)
    if (!todo) {
        res.status(404).json({
            message: 'Todo not found'
        })
        return
    }
    //on met a jour seulement les champs envoyes
    const { title, completed } = req.body
    if (title) todo.title = title
    if (typeof completed === 'boolean') todo.completed = completed
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
    res.status(200).json({
        message: 'Todo updated',
        todo
    })
}

const deleteTodo = (req, res) => {
    const id = parseInt(req.params.id)
    const data = JSON.parse(fs.readFileSync(dataPath))
    const index = data.todos.findIndex(t => t.id === id)
    if (index === -1) {
        res.status(404).json({
            message: 'Todo not found'
        })
        return
    }
    data.todos.splice(index, 1)
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
    res.status(200).json({
        message: 'Todo deleted'
    })
}

module.exports = {getAllTodos, getTodoById, createTodo, updateTodo, deleteTodo}
