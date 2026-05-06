const {model} = require("mongoose");

const {HoldingSchema}=require("../Schema/HoldingsSchema");

const HoldingModel = new model("holding",HoldingSchema);

module.exports= {HoldingModel};