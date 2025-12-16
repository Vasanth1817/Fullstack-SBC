const express = require("express");
const router = express.Router();
const { createProduct, getByCategory,deleteProduct ,updateProduct} = require("../controllers/productController");
const multer = require("multer");

// Multer Storage for Image Upload
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// Routes
router.post("/create", upload.single("image"), createProduct);
router.get("/category/:id", getByCategory);
router.delete("/delete/:id", deleteProduct);
router.put("/update/:id", upload.single("image"), updateProduct);
// router.get("/category/:CATEGORY_ID", getByCategory);

module.exports = router;
