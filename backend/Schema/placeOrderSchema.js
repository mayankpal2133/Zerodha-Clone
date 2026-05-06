const {Schema} = require("mongoose");

const placeOrderSchema = new Schema({
    name:String,
    qty:Number,
    price:Number,
    s_status:String
});

module.exports = {placeOrderSchema};