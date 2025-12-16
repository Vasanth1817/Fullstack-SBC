const Product = require("../models/Product");

// Create Product
exports.createProduct = async (req, res) => {
  const { categoryId, productName, price, description } = req.body;
  const image = req.body.image || "";
  const product = await Product.create({
    categoryId,
    productName,
    image,
    price,
    description,
  });

  res.json(product);
};

// Get products by category
exports.getByCategory = async (req, res) => {
  const { id } = req.params;
  const products = await Product.find({ categoryId: id });
  res.json(products);
};


// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = {
      productName: req.body.productName,
      price: req.body.price,
      description: req.body.description,
      image: req.body.image,
      categoryId: req.body.categoryId
    };

    const updated = await Product.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated", data: updated });
  } 
  catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};
