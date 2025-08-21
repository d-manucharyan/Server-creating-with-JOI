require('dotenv').config()
const express = require('express')
const { homeRouter } = require('./routes/homepage')
const { usersRouter } = require('./routes/users')
const { regRouter } = require('./routes/register')
const { deleteRouter } = require('./routes/delete')
const { productRouter } = require('./routes/productRouter')
const { changeProdRouter } = require('./routes/changeProdRouter')
const app = express()

app.use(express.static('pages'))
app.use(express.json())

app.use('/', homeRouter)
app.use('/api', usersRouter)
app.use('/', regRouter)
app.use('/', deleteRouter)

app.use('/api', productRouter)
app.use('/products', changeProdRouter)



app.use((req, res) => {
    res.status(404).send('<h1>Page Not Found</h1>')
})
app.listen(process.env.port)
