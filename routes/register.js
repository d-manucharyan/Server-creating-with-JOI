const express = require('express')
const regRouter = express.Router()

const fs = require('fs').promises
const path = require('path')
const { schema } = require('../schema')
const { readData, checkEmail, nameUpperCase, readLoggedData, checkLogin } = require('../middlewares')

regRouter.post('/register', readData, nameUpperCase, checkEmail, async (req, res) => {
    try {
        const { users } = res.locals
        const validated = await schema.validateAsync(req.body)
        validated.id = users.at(-1).id + 1  
        users.push(validated)
        await fs.unlink(path.join(__dirname, '..', 'db', 'users.json'))
        await fs.appendFile(path.join(__dirname, '..', 'db', 'users.json'), JSON.stringify(users, null, 2))
        res.json(users)
    } catch (err) {
        res.json(err)
    }
})

regRouter.post('/login', readData, readLoggedData, checkLogin, async (req, res) => {
    const { loggedUsers } = res.locals
    const { users } = res.locals
    const user = users.find(u => u.email == req.body.email)
    if (!user) return res.status(401).json({ error: "User not found" });
    const loggedUser = {
        id: user.id,
        name: user.name,
        role: user.role,
        email: req.body.email
    }
    loggedUsers.push(loggedUser)
    await fs.unlink(path.join(__dirname, '..', 'db', 'logged.json'))
    await fs.appendFile(path.join(__dirname, '..', 'db', 'logged.json'), JSON.stringify(loggedUsers, null, 2))
    res.json(loggedUsers)
})

module.exports = { regRouter }