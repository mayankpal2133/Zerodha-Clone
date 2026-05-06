const {Schema} = require("mongoose");

const loginSchema = new Schema({
    username:String,
    password:String
});

module.exports = {loginSchema};