const {Schema} = require("mongoose");

const OrdersSchema = new Schema({
    stockName:{
        type:String
    },
    qty:{
        type:Number
    },
    price:{
        type:Number
    },
    mode:{
        type:String
    }
                    
});

module.exports = {OrdersSchema};