const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  productName: String,
  image: String,
  price: Number,
  description: String,
});

module.exports = mongoose.model("Product", productSchema);
