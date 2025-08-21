const fs = require('fs').promises;
const path = require('path');

const express = require('express');
const { readProds, readLoggedData, checkAdmin } = require('../middlewares');
const changeProdRouter = express.Router()

//! POST
changeProdRouter.post('/add', readProds, readLoggedData, checkAdmin, async (req, res) => {
    const { products } = res.locals
    const newProduct = {
        id: products.at(-1).id + 1,
        ...req.body
    }
    products.push(newProduct)
    await fs.unlink(path.join(__dirname, '..', 'db', 'products.json'))
    await fs.appendFile(path.join(__dirname, '..', 'db', 'products.json'), JSON.stringify(products, null, 2))
    res.json(products)
})

//! PATCH   
changeProdRouter.patch('/change/:id', readProds, readLoggedData, checkAdmin, async (req, res) => {
    let { products } = res.locals
    let item = products.find(i => i.id == req.params.id)
    Object.assign(item, req.body)
    await fs.unlink(path.join(__dirname, '..', 'db', 'products.json'))
    await fs.appendFile(path.join(__dirname, '..', 'db', 'products.json'), JSON.stringify(products, null, 2))
    res.json(products)
})

//! DELETE
changeProdRouter.delete('/delete/:id', readProds, readLoggedData, checkAdmin, async (req, res) => {
    let { products } = res.locals
    products = products.filter(item => item.id != req.params.id)
    await fs.unlink(path.join(__dirname, '..', 'db', 'products.json'))
    await fs.appendFile(path.join(__dirname, '..', 'db', 'products.json'), JSON.stringify(products, null, 2))
    res.json(products)
})

module.exports = { changeProdRouter }