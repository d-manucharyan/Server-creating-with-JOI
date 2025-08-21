const { changeProdRouter } = require("./changeProdRouter");
const { deleteRouter } = require("./delete");
const { homeRouter } = require("./homepage");
const { productRouter } = require("./productRouter");
const { regRouter } = require("./register");
const { usersRouter } = require("./users");

module.exports = {
    changeProdRouter,
    deleteRouter,
    homeRouter,
    productRouter,
    regRouter,
    usersRouter
}
