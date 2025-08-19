const express = require('express')
const { readData } = require('../middlewares/readData')
const usersRouter = express.Router()

usersRouter.get('/users', readData, (req, res) => {
    const { users } = res.locals
    const { name, sort } = req.query
    if (name) {
        const filteredNames = users.filter(u => u.name.toLowerCase().indexOf(name.toLowerCase()) > -1)
        res.json(filteredNames)
    } else if (sort === 'minage') {
        const sorted = users.toSorted((a, b) => a.age - b.age)
        res.json(sorted)
    } else if (sort === 'maxage') {
        const sorted = users.toSorted((a, b) => b.age - a.age)
        res.json(sorted)
    } else {
        res.json(users)
    }
})

usersRouter.get('/users/:id', readData, (req, res) => {
    const { users } = res.locals
    const { id } = req.params
    const person = users.find(u => u.id == id)
    if(person) {
        res.json(person)
    } else {
        res.status(422).send('<h1>User Not Found</h1>')
    }
})

module.exports = { usersRouter }