const {model} = require("mongoose");

const {loginSchema} = require("../Schema/LoginSchema");

const loginModel = new model("login",loginSchema);

module.exports = {loginModel};