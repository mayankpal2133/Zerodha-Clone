const {model} = require("mongoose");

const {watchlistSchema} = require("../Schema/WatchlistSchema");

const watchlistModel = new model("watchlist",watchlistSchema);

module.exports = {watchlistModel};