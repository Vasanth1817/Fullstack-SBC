const express = require("express");
const router = express.Router();
const { createCategory, getCategories } = require("../controllers/categoryController");

router.post("/create-name", createCategory);
router.get("/get", getCategories);

module.exports = router;



