const fs = require('fs').promises
const path = require('path')

const readLoggedData = async (req, res, next) => {
    try {
        const loggedUsers = JSON.parse(await fs.readFile(path.join(__dirname, '..', 'db', 'logged.json'), 'utf-8'))
        res.locals.loggedUsers = loggedUsers
        next()
    } catch (err) {
        res.status(404).json({ error: 'Data Not Found' })
    }
}

module.exports = { readLoggedData }