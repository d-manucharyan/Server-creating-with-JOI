const { checkAdmin } = require("./checkAdmin");
const { checkEmail } = require("./checkEmail");
const { checkLogin } = require("./checkLogin");
const { nameUpperCase } = require("./nameUpperCase");
const { readData } = require("./readData");
const { readLoggedData } = require("./readLoggedData");
const { readProds } = require("./readProds");

module.exports = {
    checkEmail,
    nameUpperCase,
    readData,
    checkLogin,
    checkAdmin,
    readProds,
    readLoggedData
}