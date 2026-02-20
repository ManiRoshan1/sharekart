const mongoose = require("mongoose");

const ResourceSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
});

module.exports = mongoose.model("Resource", ResourceSchema);