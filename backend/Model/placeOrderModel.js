const {model} = require("mongoose");
const {placeOrderSchema} = require("../Schema/placeOrderSchema");

const placeOrderModel = new model("placeOrder",placeOrderSchema);

module.exports={placeOrderModel}