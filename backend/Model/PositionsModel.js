const {model} = require("mongoose");

const {PositionsSchema} = require("../Schema/PositionsSchema");

const positionsModel = new model("position",PositionsSchema);

module.exports = {positionsModel};