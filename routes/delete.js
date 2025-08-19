const express = require('express')
const deleteRouter = express.Router()
const fs = require('fs').promises
const path = require('path')
const { readData } = require('../middlewares')

deleteRouter.delete('/delete/:id', readData, async (req, res) => {
    const { users } = res.locals
    const { id } = req.params
    const personInd = users.findIndex(u => u.id == id)
    users.splice(personInd, 1)
    await fs.unlink(path.join(__dirname, '..', 'db', 'users.json'))
    await fs.appendFile(path.join(__dirname, '..', 'db', 'users.json'), JSON.stringify(users, null, 2))
    res.json(users)
})

module.exports = { deleteRouter }