const {model} = require("mongoose");

const {fundSchema} = require("../Schema/FundsSchema");
const fundsModel = new model("fund",fundSchema);

module.exports = {fundsModel};