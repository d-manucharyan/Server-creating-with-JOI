const { checkEmail } = require("./checkEmail");
const { checkLogin } = require("./checkLogin");
const { nameUpperCase } = require("./nameUpperCase");
const { readData } = require("./readData");
const { readLoggedData } = require("./readLoggedData");

module.exports = {
    checkEmail,
    nameUpperCase,
    readData,
    checkLogin,
    readLoggedData
}
