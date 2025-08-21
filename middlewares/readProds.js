const fs = require('fs').promises
const path = require('path')

const readProds = async (req, res, next) => {
    try {
        const products = JSON.parse(await fs.readFile(path.join(__dirname, '..', 'db', 'products.json'), 'utf-8'))
        res.locals.products = products
        next()
    } catch (err) {
        res.status(404).json({ error: 'Data Not Found' })
    }
}

module.exports = { readProds }