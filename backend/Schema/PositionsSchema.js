const {Schema} = require("mongoose");

const PositionsSchema = new Schema({
    product:String,
    name:String,
    aty:Number,
    avg:Number,
    pricr:Number,
    net:String,
    day:String,
    isLoss:Boolean
});

module.exports = {PositionsSchema};