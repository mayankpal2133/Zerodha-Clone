const {Schema} = require("mongoose");

const fundSchema = new Schema({
    margin_available:Number,
    current_value:Number,
    investment:Number,
    p_and_l:Number
});

module.exports= {fundSchema};