const express = require('express')
const app = express()
const port = 3000

const cors = require('cors')
app.use(cors({origin: '*'}))

app.use(express.json())

const todosRouter = require('./router/todos')
app.use(todosRouter)

app.listen(port, () => console.log(`Server listening on port ${port}!`))
