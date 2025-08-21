const fs = require('fs').promises;
const path = require('path');

const express = require('express');
const { readProds } = require('../middlewares');
const productRouter = express.Router()


//GET request
productRouter.get('/products', readProds, (req, res) => {
    const { products } = res.locals
    res.json(products)
})

module.exports = { productRouter }

