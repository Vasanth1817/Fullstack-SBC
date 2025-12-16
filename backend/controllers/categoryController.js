const Category = require("../models/Category");

// Create category
exports.createCategory = async (req, res) => {
  const { name } = req.body;
  const category = await Category.create({ name });
  res.json(category);
};

// Get all categories
exports.getCategories = async (req, res) => {
  const data = await Category.find();
  res.json(data);
};
